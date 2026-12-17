import { findGame } from '../../lib/routes';
import { Chips, Emoji } from '../Deco';
import { Link } from '../SiteContext';
import { Missing } from './Lists';

export default function GameDetail({ slug }: { slug: string }) {
  const g = findGame(slug);
  if (!g) {
    return <Missing back="/works/" backLabel="作品一覧に戻る" title="このゲームのページは見つかりません" text="アドレスが間違っているようです。" cta="制作物を見る" />;
  }
  return (
    <article className="wrap page gm">
      <Link className="back" href="/works/">作品一覧に戻る</Link>

      <div className="sticker gm-hero">
        <img src={g.hero} alt={`${g.title} ${g.subtitle} のキービジュアル`} width="1920" height="620" />
      </div>

      <div className="gm-head">
        <div>
          <span className="st">{g.status}　{g.release}</span>
          <h1 className="gm-title" tabIndex={-1} data-focus="">{g.title}</h1>
          <p className="gm-sub">{g.subtitle}<br /><span lang="en">{g.en}</span></p>
          <p className="gm-catch">{g.catch}</p>
          <Chips list={g.tags} label="使用技術" />
        </div>
        <section className="sticker gm-story" aria-labelledby="h-story">
          <h2 id="h-story">あらすじ</h2>
          <p>{g.story}</p>
        </section>
      </div>

      <dl className="sticker dl gm-dl">
        <div><dt>ジャンル</dt><dd>{g.genre}</dd></div>
        <div><dt>発売</dt><dd>{g.release}</dd></div>
        <div><dt>対応</dt><dd>{g.platform}</dd></div>
        <div><dt>開発</dt><dd>{g.circle}</dd></div>
        <div><dt>担当</dt><dd>{g.role}</dd></div>
      </dl>

      <section className="sec" aria-labelledby="h-feat">
        <h2 className="sh" id="h-feat"><Emoji code="1f63c" /><span>特長</span></h2>
        <div className="gm-feats">
          {g.features.map((f) => (
            <article key={f.t} className="sticker gm-feat">
              <h3>{f.t}</h3>
              <p>{f.d}</p>
            </article>
          ))}
        </div>
      </section>

      {g.shots.map((s) => (
        <figure key={s.src} className="sticker shot">
          <img src={s.src} alt={s.alt} width="1280" height="720" loading="lazy" />
          <figcaption>{s.caption}</figcaption>
        </figure>
      ))}

      <section className="sec" id="follow" aria-labelledby="h-follow">
        <div className="sticker contact">
          <h2 className="sh" id="h-follow"><Emoji code="1f63c" /><span>開発の様子を発信中</span></h2>
          <p>新しい画面、PV、体験版のお知らせは X と YouTube で。体験版は準備中です。</p>
          <ul className="follow">
            {g.links.map((l) => (
              <li key={l.href}>
                <a className="sticker follow-link" href={l.href} target="_blank" rel="noopener">
                  <small>{l.kind === 'x' && <img src="/assets/x.svg" alt="" width="15" height="15" />}{l.label}</small>
                  <b>{l.text}</b>
                  <span className="vh">（新しいタブで開きます）</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </article>
  );
}
