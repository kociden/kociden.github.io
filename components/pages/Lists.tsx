import { Projects } from '../Projects';
import { GameGallery } from '../GameGallery';
import { Repositories } from '../Repositories';
import { EVENTS, PLAYABLE, GITHUB_PROJECTS, WORK_COUNT, NEWS, VKAWAZ_URL, TALKS, WORKS } from '../../constants';
import { realTalks } from '../../lib/routes';
import { EpCard, EventCard, LogItem } from '../Cards';
import { Emoji, PageHead } from '../Deco';
import { Link } from '../SiteContext';

export function Events() {
  return (
    <div className="wrap page">
      <PageHead title="イベント" sub="開催レポート" count={<><b>{EVENTS.length}</b>件</>} />
      <section className="community">
        <h2>札幌ゲーム製作者コミュニティ　v-kawaz</h2>
        <p>2026年12月1日に設立。札幌で毎月ゲームジャムや試遊会を開いています。ゲームを遊ぶだけの参加も歓迎です。</p>
        <a href={VKAWAZ_URL} target="_blank" rel="noopener noreferrer">v-kawazで次のイベントを見る ↗</a>
      </section>
      <h2 className="group-title">これまでの開催</h2>
      <div className="stack">
        {EVENTS.map((e) => <EventCard key={e.title} ev={e} h="h2" detail />)}
      </div>
    </div>
  );
}

export function Works() {
  return (
    <div className="wrap page">
      <PageHead title="作品" sub="ゲーム・XR・ソフトウェア" count={<><b>{WORK_COUNT}</b>件</>} />
      <nav className="work-index" aria-label="作品の分類">
        <Link href="/works/#projects">制作実績 <span>{WORKS.length}件</span></Link>
        <Link href="/works/#play">ブラウザゲーム <span>{PLAYABLE.length}本</span></Link>
        <Link href="/works/#github">GitHub <span>{GITHUB_PROJECTS.length}件</span></Link>
      </nav>
      <Projects />
      <GameGallery />
      <Repositories />
    </div>
  );
}

export function LtList() {
  const pending = TALKS.length - realTalks.length;
  return (
    <div className="wrap page">
      <PageHead
        title="登壇資料" sub="登壇した LT のスライドです。"
        count={<><b>{realTalks.length}</b>本{pending ? `（準備中 ${pending}）` : ''}</>}
      />
      <ul className="ep-grid">{TALKS.map((t) => <EpCard key={t.slug} t={t} />)}</ul>
    </div>
  );
}

export function News() {
  const list = [...NEWS].sort((a, b) => b.date.localeCompare(a.date));
  return (
    <div className="wrap page">
      <PageHead title="活動記録" sub="受賞やお知らせなど、これまでの記録です。" count={<><b>{list.length}</b>件</>} />
      <ol className="log">{list.map((n) => <LogItem key={n.id} n={n} />)}</ol>
    </div>
  );
}

/** 見つからないページ / 公開前の LT など */
export function Missing({ back, backLabel, title, text, cta }: { back: string; backLabel: string; title: string; text: string; cta: string }) {
  return (
    <div className="wrap page">
      <Link className="back" href={back}>{backLabel}</Link>
      <div className="sticker missing">
        <h1 className="sh" tabIndex={-1} data-focus=""><Emoji code="1f63c" /><span>{title}</span></h1>
        <p>{text}</p>
        <Link className="btn" href={back}>{cta}</Link>
      </div>
    </div>
  );
}

export function NotFound() {
  return <Missing back="/" backLabel="ホームに戻る" title="ページが見つかりません" text="アドレスが間違っているか、ページが移動したようです。" cta="ホームへ" />;
}
