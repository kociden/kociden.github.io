import { GameGallery } from '../GameGallery';
import { Repositories } from '../Repositories';
import { useState } from 'react';
import { PROFILE, SKILLS, VKAWAZ_URL } from '../../constants';
import { Link } from '../SiteContext';
import './home.css';

const features = [
  { href: '/games/houkago-riichi/', image: 'riichi-hero', caption: '開発中　放課後リーチ！ 〜麻雀部の夏〜' },
  { href: '/news/n3/', image: 'aigamejam-group', caption: '主催　AI Gamejam Sapporo @ 北大' },
  { href: '/lt/opus55-gamedev/', image: 'lt-opus55', caption: '登壇　Opus 5.5でゲーム制作が段違いに変わった話' },
];

function Showcase() {
  const [index, setIndex] = useState(0);
  const feature = features[index];
  const move = (step: number) => setIndex(i => (i + step + features.length) % features.length);
  return (
    <section className="showcase" aria-label="制作・活動ピックアップ">
      <Link href={feature.href}>
        <img key={feature.image} src={`/assets/${feature.image}.webp`} width="800" height="450" alt="" />
        <span aria-live="polite">{feature.caption}</span>
      </Link>
      <div className="pager">
        <button aria-label="前の写真" onClick={() => move(-1)}>←</button>
        <button aria-label="次の写真" onClick={() => move(1)}>→</button>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <div className="wrap home">
      <div className="spotlight">
        <section className="intro">
          <p lang="en">{PROFILE.role}</p>
          <h1 data-focus="" tabIndex={-1} translate="no">{PROFILE.handle}</h1>
          <p>{PROFILE.school}。札幌でゲームやVR空間を作っています。個人開発のツールもGitHubで公開しています。</p>
          <Link className="more" href="/works/">作品を見る <span aria-hidden="true">→</span></Link>
        </section>
        <Showcase />
      </div>
      <section className="recent">
        <h2>最近の活動</h2>
        <div>
          <p><time dateTime="2026-12-01">2026.12.01</time><span>札幌ゲーム製作者コミュニティ「<a href={VKAWAZ_URL}>v-kawaz ↗</a>」を設立しました。</span></p>
          <p><time dateTime="2026-11-29">2026.11.29</time><Link href="/news/n3/">AI Gamejam Sapporo @ 北大を主催しました。</Link></p>
        </div>
      </section>
      <GameGallery preview />
      <Repositories />
      <section id="profile">
        <h2 className="group-title">プロフィール・スキル</h2>
        <p>{PROFILE.bio}</p>
        <p>{PROFILE.now}。目標は{PROFILE.goal}こと。夢は{PROFILE.dream}ことです。</p>
        <Link href="/news/n2/">受賞　{PROFILE.award}</Link>
        <dl id="skills">
          {SKILLS.map(s => <div key={s.group}><dt>{s.group}</dt><dd>{s.items.join('、')}</dd></div>)}
        </dl>
      </section>
    </div>
  );
}
