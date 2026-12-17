import { Fragment } from 'react';
import type { EventItem, NewsItem, Talk, WorkItem } from '../types';
import { countdown, useNow } from '../lib/time';
import { pad } from '../lib/util';
import { realTalks } from '../lib/routes';
import { Chips } from './Deco';
import { Link } from './SiteContext';

type H = 'h2' | 'h3';
const sub = (h: H): 'h3' | 'h4' => (h === 'h2' ? 'h3' : 'h4');

/** '2026.11.29' → '2026年11月29日' */
const jpDate = (d: string) => {
  const [y, m, dd] = d.split('.').map((x) => Number(x));
  return dd ? `${y}年${m}月${dd}日` : d;
};

export function WorkCard({ w, h: Tag = 'h3', tech = false }: { w: WorkItem; h?: H; tech?: boolean }) {
  return (
    <li className="sticker work">
      <div className="work-img">
        <img src={w.image} alt="" loading="lazy" width="800" height="500" />
        {w.badge ? <span className="st">{w.badge}</span> : null}
      </div>
      <div className="tx">
        <span className="cat-l">{w.category}　{w.year}</span>
        <Tag className="work-title">
          {w.page ? <Link href={w.page}>{w.title}</Link> : w.url ? <a href={w.url} target="_blank" rel="noopener">{w.title}<span className="vh">（新しいタブで開きます）</span></a> : w.title}
        </Tag>
        <p>{w.desc}</p>
        {tech ? <Chips list={w.tech} label="使用技術" /> : null}
      </div>
    </li>
  );
}

/** LT の通し番号（古いものから #01） */
export const epNo = (t: Talk) => realTalks.length - realTalks.indexOf(t);

export function EpCard({ t }: { t: Talk }) {
  if (t.placeholder) {
    return (
      <li className="sticker ep is-lock">
        <div className="ep-cover"><span className="lock">{t.subtitle || '準備中'}</span></div>
        <div className="tx">
          <h2 className="ep-title">{t.title}</h2>
          <p className="ep-sub">ただいま準備中です。公開までお待ちください。</p>
          <p className="ep-meta">{t.minutes}分の予定</p>
        </div>
      </li>
    );
  }
  return (
    <li className="sticker ep">
      <Link className="ep-link" href={`/lt/${encodeURIComponent(t.slug)}/`}>
        <div className="ep-cover">
          <img src={t.cover} alt="" loading="lazy" width="1280" height="720" />
          <span className="ep-no">#{pad(epNo(t))}</span>
        </div>
        <div className="tx">
          <h2 className="ep-title">{t.title}</h2>
          <p className="ep-sub">{t.subtitle}</p>
          <p className="abstract">{t.summary}</p>
          <p className="ep-meta"><time>{t.date}</time>{t.event ? `　${t.event}で登壇` : ''}　{t.minutes}分</p>
          <Chips list={t.tags} label="タグ" />
        </div>
      </Link>
    </li>
  );
}

const TAGS: Record<string, [string, string]> = { Award: ['受賞', 'award'], Info: ['お知らせ', 'info'] };
export const newsTag = (tag?: string): [string, string] => (tag ? TAGS[tag] || [tag, 'other'] : ['', 'other']);

export function LogMeta({ n }: { n: NewsItem }) {
  const [label, cls] = newsTag(n.tag);
  return (
    <p className="log-meta"><time>{n.date}</time>{label ? <span className={`tag ${cls}`}>{label}</span> : null}</p>
  );
}

export function LogItem({ n, h: Tag = 'h2' }: { n: NewsItem; h?: H }) {
  const [label, cls] = newsTag(n.tag);
  return (
    <li>
      <Link className="sticker log-card" href={`/news/${encodeURIComponent(n.id)}/`}>
        <time>{n.date}</time>
        {label ? <span className={`tag ${cls}`}>{label}</span> : <span />}
        <Tag className="log-title">{n.title}</Tag>
          {n.image && <img src={n.image} alt="" width="320" height="180" loading="lazy" />}
      </Link>
    </li>
  );
}

/**
 * イベントのカード。終わって実績（report）があれば実績の見せ方（写真・数字・できたゲーム）、
 * まだなら告知（開催までの日数・参加登録）。detail を付けると下に開催の詳しい情報も出す（/events/ 用）
 */
export function EventCard({ ev, h: Tag = 'h3', detail = false }: { ev: EventItem; h?: H; detail?: boolean }) {
  const now = useNow();
  const c = countdown(ev, now);
  const r = c.state === 'done' ? ev.report : undefined;
  const Sub = sub(Tag);
  const words = ev.title.split(' ');
  return (
    <article className="sticker event">
      <div className="top">
        <figure className="ph">
          <img
            src={r ? r.image : ev.image} alt={r ? `${ev.title} の集合写真` : `${ev.title} の告知画像`}
            width="1200" height="676" loading="lazy"
          />
          {r?.imageCaption ? <figcaption>{r.imageCaption}</figcaption> : null}
        </figure>
        <div className="tx">
          <p className="when">{jpDate(ev.date)} {ev.place.split(' ')[0]}</p>
          <Tag className="ev-title">{words.map((w, i) => <Fragment key={i}>{i > 0 ? ' ' : null}<span>{w}</span></Fragment>)}</Tag>
          {r ? (
            <>
              <p className="lead">{(r.subtitle ?? ev.subtitle).replace(/。?$/, '。')}</p>
              <p className="result">
                <b>{r.participants}</b>人が集まり、{r.theme ? <>お題「{r.theme}」で</> : null}<b>{r.works}</b>本のゲームができました。
              </p>
            </>
          ) : (
            <>
              <p className="lead">{ev.subtitle}</p>
              {c.state === 'soon' ? (
                <p className="result">開催まで、あと<b>{c.d}</b>日と<b>{c.h}</b>時間。</p>
              ) : (
                <p className="result">{c.state === 'live' ? 'ただいま開催中です。' : '開催は終わりました。'}</p>
              )}
            </>
          )}
          <div className="btns">
            {c.state === 'done' && ev.page ? (
              <>
                {/* イベントのページは静的ページなので、ふつうのリンクで開く */}
                <a className="btn" href={ev.page}>作品を遊ぶ</a>
                {r?.news ? <Link className="btn sub" href={r.news}>開催報告を読む</Link> : null}
              </>
            ) : (
              <a className="btn" href={ev.url} target="_blank" rel="noopener">
                connpass で参加登録<span className="vh">（新しいタブで開きます）</span>
              </a>
            )}
          </div>
        </div>
      </div>
      {r?.games?.length ? (
        <div className="games">
          <Sub className="games-h">できたゲーム</Sub>
          <ul>
            {r.games.map((g) => (
              <li key={g.title}><img src={g.image} alt="" loading="lazy" width="320" height="200" /><span>{g.title}</span></li>
            ))}
          </ul>
        </div>
      ) : null}
      {detail ? (
        <div className="ev-detail">
          <p className="ev-sum">{r ? r.summary : ev.summary}</p>
          <dl className="dl">
            <div><dt>日時</dt><dd>{jpDate(ev.date)} {ev.time}</dd></div>
            <div><dt>会場</dt><dd>{ev.place}</dd></div>
            <div><dt>{ev.role}</dt><dd>{ev.org}</dd></div>
            {r ? (
              <div><dt>参加</dt><dd>{r.participants}人。できたゲームは{r.works}本{r.theme ? `（お題「${r.theme}」）` : ''}</dd></div>
            ) : (
              <div><dt>定員</dt><dd>{ev.capacity}名。参加費は{ev.fee}</dd></div>
            )}
            {ev.sponsors.length ? (
              <div><dt>協賛</dt><dd><ul>{ev.sponsors.map((s) => <li key={s}>{s}</li>)}</ul></dd></div>
            ) : null}
          </dl>
          {r?.photos.length ? (
            <ul className="photos">
              {r.photos.map((ph) => <li key={ph.src}><img src={ph.src} alt={ph.alt} loading="lazy" width="320" height="240" /></li>)}
            </ul>
          ) : null}
          <p className="hash">{ev.hashtag}</p>
        </div>
      ) : null}
    </article>
  );
}
