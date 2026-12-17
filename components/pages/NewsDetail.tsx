import { findNews } from '../../lib/routes';
import { NEWS } from '../../constants';
import { LogMeta } from '../Cards';
import { Link } from '../SiteContext';
import { Missing } from './Lists';

export default function NewsDetail({ id }: { id: string }) {
  const n = findNews(id);
  if (!n) {
    return <Missing back="/news/" backLabel="活動記録に戻る" title="お知らせが見つかりません" text="アドレスが間違っているようです。" cta="一覧から選ぶ" />;
  }
  return (
    <div className="wrap page narrow">
      <Link className="back" href="/news/">活動記録に戻る</Link>
      <article className="sticker nd">
        <header className="nd-head">
          <LogMeta n={n} />
          <h1 className="nd-title" tabIndex={-1} data-focus="">{n.title}</h1>
        </header>
        {n.image ? <figure className="nd-photo"><img src={n.image} alt={n.imageAlt ?? ''} /></figure> : null}
        {/* content は constants.ts に自分で書いた HTML のみ（外部入力は入らない） */}
        {n.content ? <div className="nd-body" dangerouslySetInnerHTML={{ __html: n.content }} /> : null}
        {n.url ? (
          <p className="nd-foot">
            <a className="btn" href={n.url} target="_blank" rel="noopener noreferrer">関連ページを開く<span className="vh">（新しいタブで開きます）</span></a>
          </p>
        ) : null}
      </article>
      <aside className="related">
        <h2>ほかの活動記録</h2>
        {NEWS.filter(item => item.id !== id).map(item => (
          <Link key={item.id} href={`/news/${item.id}/`}>{item.title}</Link>
        ))}
      </aside>
    </div>
  );
}
