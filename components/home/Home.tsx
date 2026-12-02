import { EVENTS, GAMES, HOT_SKILLS, NEWS, PROFILE, SKILLS, WORKS } from '../../constants';
import { realTalks } from '../../lib/routes';
import type { EventItem } from '../../types';
import { EventCard, LogItem, WorkCard } from '../Cards';
import { Chips, SectionHead } from '../Deco';
import { Link } from '../SiteContext';
import WalkingCat from './WalkingCat';

const EV: EventItem | undefined = EVENTS[0];
// ヒーローに出す道具（強調する HOT_SKILLS を先頭に）
const HERO_TOOLS = [...HOT_SKILLS, 'Unity', 'Godot', 'C#', 'React'];
const FACE = '/events/aigamejam-2026/img/kociden_face.jpg';
// '札幌すごいAIハッカソン 2026夏　HP賞' → 賞の名前と大会名
const awardParts = PROFILE.award.split('　');
const awardName = awardParts.length > 1 ? awardParts[awardParts.length - 1] : PROFILE.award;
const awardWhere = awardParts.length > 1 ? awardParts.slice(0, -1).join(' ') : '';

function Hero() {
  return (
    <header className="hero">
      <div className="wrap hero-grid">
        <div>
          <p className="hello">{PROFILE.role} ・ <span style={{ display: 'inline-block' }}>北海道大学 工学部</span></p>
          <h1 className="name" tabIndex={-1} data-focus="">{PROFILE.handle}</h1>
          <p className="tagline">{PROFILE.tagline}</p>
          <p className="intro">{PROFILE.bio} いまは{PROFILE.now}。</p>
          <Chips list={HERO_TOOLS} label="よく使う道具" hot={HOT_SKILLS} />
        </div>
        <figure className="window">
          <div className="frame"><img src={FACE} alt={`${PROFILE.handle} の写真`} width="320" height="320" /></div>
          <figcaption className="badge"><b>{awardName}</b>{awardWhere}</figcaption>
        </figure>
      </div>
      <WalkingCat />
    </header>
  );
}

export default function Home() {
  const t = realTalks[0];
  const g = GAMES[0];
  const news = [...NEWS].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3);
  return (
    <>
      <Hero />

      {EV ? (
        <section className="sec" id="event" aria-labelledby="h-event">
          <div className="wrap">
            <SectionHead text="主催イベント" id="h-event" />
            <EventCard ev={EV} />
          </div>
        </section>
      ) : null}

      {g ? (
        <section className="sec" id="game" aria-labelledby="h-game">
          <div className="wrap">
            <SectionHead text="開発中のゲーム" id="h-game" />
            <article className="sticker game">
              <img src={g.card} alt={`${g.title} のキービジュアル`} loading="lazy" width="1280" height="720" />
              <div className="tx">
                <span className="st">{g.status}　{g.release}</span>
                <h3>{g.title}</h3>
                <p className="en">{g.subtitle}</p>
                <p>{g.catch}{g.genre}。</p>
                <Link className="btn" href={`/games/${encodeURIComponent(g.slug)}/`}>ゲームを見る</Link>
              </div>
            </article>
          </div>
        </section>
      ) : null}

      <section className="sec" id="works" aria-labelledby="h-works">
        <div className="wrap">
          <SectionHead text="作ったもの" id="h-works" />
          <ul className="works">{WORKS.filter((w) => !w.page).slice(0, 6).map((w) => <WorkCard key={w.id} w={w} />)}</ul>
          <p className="sec-foot"><Link className="btn sub" href="/works/">ぜんぶ見る（{WORKS.length}件）</Link></p>
        </div>
      </section>

      {t ? (
        <section className="sec" id="lt" aria-labelledby="h-lt">
          <div className="wrap">
            <SectionHead text="最新の LT" id="h-lt" />
            <article className="sticker game">
              <img src={t.cover} alt="" loading="lazy" width="1280" height="720" />
              <div className="tx">
                <span className="st">{t.date}　{t.minutes}分</span>
                <h3>{t.title}</h3>
                <p>{t.subtitle}。登壇したスライドは、すべてこのサイトで読めます。</p>
                <div className="btns">
                  <Link className="btn" href={`/lt/${encodeURIComponent(t.slug)}/`}>スライドを読む</Link>
                  <Link className="btn sub" href="/lt/">LT の一覧</Link>
                </div>
              </div>
            </article>
          </div>
        </section>
      ) : null}

      <section className="sec" id="profile" aria-labelledby="h-profile">
        <div className="wrap">
          <SectionHead text="プロフィール" id="h-profile" />
          <div className="sticker prof">
            <div className="prof-main">
              <p className="prof-name">{PROFILE.handle}<small>{PROFILE.brand}</small></p>
              <p className="prof-school">{PROFILE.school}</p>
              <dl className="dl">
                <div><dt>いま</dt><dd>{PROFILE.now}</dd></div>
                <div><dt>受賞</dt><dd><Link href="/news/n2/">{PROFILE.award}</Link></dd></div>
              </dl>
            </div>
            <figure className="prof-others">
              <figcaption>他己紹介</figcaption>
              <p>{PROFILE.others}</p>
            </figure>
          </div>
        </div>
      </section>

      <section className="sec" id="skills" aria-labelledby="h-skills">
        <div className="wrap">
          <SectionHead text="使える道具" id="h-skills" />
          <div className="skills">
            {SKILLS.map((s) => (
              <div key={s.group} className="sticker skill">
                <h3>{s.group}</h3>
                <Chips list={s.items} label={`${s.group} のスキル`} hot={HOT_SKILLS} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec" id="log" aria-labelledby="h-log">
        <div className="wrap">
          <SectionHead text="ログ" id="h-log" />
          <ul className="log">{news.map((n) => <LogItem key={n.id} n={n} h="h3" />)}</ul>
          <p className="sec-foot"><Link className="btn sub" href="/news/">ログの一覧</Link></p>
        </div>
      </section>

      <section className="sec" id="goals" aria-labelledby="h-goals">
        <div className="wrap">
          <SectionHead text="これからのこと" id="h-goals" />
          <div className="goals">
            <article className="sticker goal"><span className="st">目標</span><h3>{PROFILE.goal}</h3><p>進行中です。</p></article>
            <article className="sticker goal"><span className="st dream">夢</span><h3>{PROFILE.dream}</h3><p>いつか必ず。</p></article>
          </div>
        </div>
      </section>

      <section className="sec" id="contact" aria-labelledby="h-contact">
        <div className="wrap">
          <div className="sticker contact">
            <SectionHead text="お仕事・ご相談" id="h-contact" />
            <p>制作の相談、ゲームジャムのお誘い、なんでも気軽にどうぞ。</p>
            <div className="btns">
              <a className="btn" href={`mailto:${PROFILE.email}`}>メールを送る</a>
              <a className="btn sub" href={PROFILE.github} target="_blank" rel="noopener">GitHub<span className="vh">（新しいタブで開きます）</span></a>
              {g ? <Link className="btn sub" href={`/games/${encodeURIComponent(g.slug)}/`}>新作の情報（X・YouTube）</Link> : null}
            </div>
            <p className="mail">{PROFILE.email}</p>
          </div>
        </div>
      </section>
    </>
  );
}
