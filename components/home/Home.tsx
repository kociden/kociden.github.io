import { Projects } from '../Projects';
import { GameGallery } from '../GameGallery';
import { Repositories } from '../Repositories';
import { PROFILE, SKILLS, VKAWAZ_URL } from '../../constants';
import { Link } from '../SiteContext';
import { Showcase } from './Showcase';
import './home.css';

export default function Home() {
  return (
    <div className="wrap home">
      <div className="spotlight">
        <section className="intro">
          <p lang="en">{PROFILE.role}</p>
          <h1 data-focus="" tabIndex={-1} translate="no">{PROFILE.handle}</h1>
          <p>{PROFILE.school}。札幌を拠点に、UnityでゲームやVR空間、重機の訓練シミュレータを作っています。</p>
          <Link className="more" href="/works/">作品を見る <span aria-hidden="true">→</span></Link>
        </section>
        <Showcase />
      </div>
      <Projects preview />
      <GameGallery preview />
      <Repositories />
      <section className="recent">
        <div>
          <h2>最近の活動</h2>
          <p><time dateTime="2026-12-01">2026.12.01</time><span>札幌ゲーム製作者コミュニティ「<a href={VKAWAZ_URL} target="_blank" rel="noopener noreferrer">v-kawaz ↗</a>」を設立しました。</span></p>
          <p><time dateTime="2026-11-29">2026.11.29</time><Link href="/news/n3/">AI Gamejam Sapporo @ 北大を主催しました。</Link></p>
        </div>
        <Link className="jam-scenes" href="/news/n3/">
          <figure>
            <img src="/events/aigamejam-2026/img/photos/dev3.jpg" alt="向かい合ってゲームを制作する参加者" width="640" height="480" loading="lazy" />
            <img src="/events/aigamejam-2026/img/photos/play2.jpg" alt="完成したゲームを囲んで試遊する参加者" width="640" height="480" loading="lazy" />
            <figcaption>AI Gamejam Sapporo @ 北大　制作から試遊会まで →</figcaption>
          </figure>
        </Link>
      </section>
      <section id="profile">
        <div>
          <h2 className="group-title">プロフィール・スキル</h2>
          <p>{PROFILE.bio}</p>
          <dl id="skills">
            {SKILLS.map(s => <div key={s.group}><dt>{s.group}</dt><dd>{s.items.join('、')}</dd></div>)}
          </dl>
        </div>
        <Link className="award-photo" href="/news/n2/">
          <figure>
            <img src="/assets/hp-award.webp" alt="HP賞の受賞パネルの前に立つkociden" width="640" height="480" loading="lazy" />
            <figcaption>{PROFILE.award} 受賞 →</figcaption>
          </figure>
        </Link>
      </section>
    </div>
  );
}
