import { EVENTS, NEWS, TALKS, WORKS } from '../../constants';
import { realTalks } from '../../lib/routes';
import { EpCard, EventCard, LogItem, WorkCard } from '../Cards';
import { Emoji, PageHead } from '../Deco';
import { Link } from '../SiteContext';

export function Events() {
  return (
    <div className="wrap page">
      <PageHead title="主催イベント" sub="企画・主催しているイベントです。" count={<><b>{EVENTS.length}</b>件</>} />
      <div className="stack">
        {EVENTS.map((e) => <EventCard key={e.title} ev={e} h="h2" detail />)}
      </div>
    </div>
  );
}

export function Works() {
  return (
    <div className="wrap page">
      <PageHead title="ワークス" sub="これまでに手がけた制作物です。" count={<><b>{WORKS.length}</b>件</>} />
      <ul className="works">{WORKS.map((w) => <WorkCard key={w.id} w={w} h="h2" tech />)}</ul>
    </div>
  );
}

export function LtList() {
  const pending = TALKS.length - realTalks.length;
  return (
    <div className="wrap page">
      <PageHead
        title="LT アーカイブ" sub="登壇した LT のスライドです。"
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
      <PageHead title="ログ" sub="受賞やお知らせなど、これまでの記録です。" count={<><b>{list.length}</b>件</>} />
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
