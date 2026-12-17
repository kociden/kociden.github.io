import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type MouseEvent } from 'react';
import { flushSync } from 'react-dom';
import { parsePath, pathOf, routeMeta, tabOf, type Route } from './lib/routes';
import { reduced } from './lib/util';
import { Footer, Header } from './components/Chrome';
import Home from './components/home/Home';
import LtDetail from './components/pages/LtDetail';
import { Events, LtList, News, NotFound, Works } from './components/pages/Lists';
import NewsDetail from './components/pages/NewsDetail';
import GameDetail from './components/pages/GameDetail';
import { SiteContext, type KeyTargets, type SiteApi } from './components/SiteContext';

function Page({ route }: { route: Route }) {
  switch (route.name) {
    case 'home': return <Home />;
    case 'works': return <Works />;
    case 'lt': return <LtList />;
    case 'talk': return <LtDetail slug={route.slug} />;
    case 'events': return <Events />;
    case 'game': return <GameDetail slug={route.slug} />;
    case 'news': return <News />;
    case 'newsDetail': return <NewsDetail id={route.id} />;
    default: return <NotFound />;
  }
}

const currentRoute = () => parsePath(window.location.pathname);

export default function App() {
  const [route, setRoute] = useState<Route>(currentRoute);
  const viewRef = useRef<HTMLElement>(null);
  const keys = useRef<KeyTargets>({ viewer: null }).current;

  const focusView = useCallback(() => {
    const f = document.querySelector<HTMLElement>('#view [data-focus]');
    (f || viewRef.current)?.focus({ preventScroll: true });
  }, []);

  /** 今の URL のページへ切り替える（pushState のあと / popstate で呼ぶ）。切り替えは短いフェードだけ */
  const show = useCallback(() => {
    const r = currentRoute();
    keys.viewer = null;
    flushSync(() => setRoute(r));

    if (!reduced()) viewRef.current?.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 180, easing: 'ease-out' });
  }, [keys]);

  // 目次や外部からの直リンクは、遷移先の描画後に該当箇所へ移動する。
  useLayoutEffect(() => {
    const target = window.location.hash && document.getElementById(window.location.hash.slice(1));
    if (target) {
      target.focus({ preventScroll: true });
      target.scrollIntoView({ behavior: 'instant' });
    } else {
      window.scrollTo({ top: window.history.state?.scrollY ?? 0, behavior: 'instant' });
      focusView();
    }
  }, [route, focusView]);

  const navigate = useCallback((href: string) => {
    const url = new URL(href, window.location.href);
    if (url.origin !== window.location.origin) { window.location.assign(url.href); return; }
    if (url.pathname === window.location.pathname && url.search === window.location.search && !url.hash && !window.location.hash) {
      // 同じページのリンク（ロゴなど）は先頭へ戻るだけ
      window.scrollTo({ top: 0, behavior: reduced() ? 'auto' : 'smooth' });
      focusView();
      return;
    }
    window.history.replaceState({ ...window.history.state, scrollY: window.scrollY }, '');
    window.history.pushState(null, '', url.pathname + url.search + url.hash);
    show();
  }, [show, focusView]);

  const api = useMemo<SiteApi>(() => ({ navigate, keys }), [navigate, keys]);

  // 正規の URL（末尾スラッシュ付き）にそろえる
  useEffect(() => {
    const canonical = pathOf(route);
    if (route.name !== 'notFound' && canonical !== window.location.pathname) {
      window.history.replaceState(null, '', canonical + window.location.search + window.location.hash);
    }
    const title = routeMeta(route).title;
    document.title = title;
    const live = document.getElementById('announce');
    if (live) live.textContent = title;
  }, [route]);

  useEffect(() => {
    if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual';
    const onPop = () => show();
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, [show]);

  // キーボード: LT のスライドは ← → で送り、Esc で一覧へ
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.altKey || e.ctrlKey || e.metaKey || !e.key || !keys.viewer) return;
      const tgt = e.target as HTMLElement | null;
      if (tgt && (/^(INPUT|TEXTAREA|SELECT)$/.test(tgt.tagName) || tgt.isContentEditable)) return;
      if (e.key === 'ArrowRight') { e.preventDefault(); keys.viewer.go(1); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); keys.viewer.go(-1); }
      else if (e.key === 'Escape') { keys.viewer.back(); }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [keys]);

  const onSkip = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    focusView();
  };

  return (
    <SiteContext.Provider value={api}>
      <a className="skip" href="#view" onClick={onSkip}>本文へ移動</a>
      <p className="vh" id="announce" aria-live="polite" />
      <Header active={tabOf(route)} />
      <main id="view" className="view" tabIndex={-1} ref={viewRef}>
        <Page key={pathOf(route) + (route.name === 'notFound' ? window.location.pathname : '')} route={route} />
      </main>
      <Footer />
    </SiteContext.Provider>
  );
}
