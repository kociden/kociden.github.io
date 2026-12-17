import { PROFILE } from '../constants';
import type { TabId } from '../lib/routes';
import { Link } from './SiteContext';

export interface TabDef {
  id: TabId;
  label: string;
  href: string;
}

export const TABS: TabDef[] = [
  { id: 'works', label: '作品', href: '/works/' },
  { id: 'events', label: 'イベント', href: '/events/' },
  { id: 'lt', label: '登壇', href: '/lt/' },
  { id: 'news', label: '活動記録', href: '/news/' },
];

export function Header({ active }: { active: TabId | null }) {
  return (
    <header className="nav">
      <div className="wrap nav-in">
        <Link className="logo" href="/" aria-label={`${PROFILE.handle} ホームへ`}>
          <img src="/assets/mlab-icon.svg" alt="" width="42" height="42" />{PROFILE.handle}
        </Link>
        <nav aria-label="メインナビゲーション">
          <ul>
            {TABS.map((t) => (
              <li key={t.id}>
                <Link href={t.href} aria-current={t.id === active ? 'page' : undefined}>{t.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="social">
          <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub kociden"><img src="/assets/github.svg" width="21" height="21" alt="" /><span>GitHub</span></a>
          <a href="https://x.com/k0ciden" target="_blank" rel="noopener noreferrer" aria-label="X @k0ciden"><img src="/assets/x.svg" width="18" height="18" alt="" /><span>@k0ciden</span></a>
        </div>
        <a className="mail-link" href={`mailto:${PROFILE.email}`}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <rect x="2" y="5" width="20" height="14" rx="2" />
            <path d="m3 6 9 7 9-7" />
          </svg>
          お問い合わせ
        </a>
      </div>
    </header>
  );
}

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="foot wrap">
      <p>© {year} {PROFILE.handle} / {PROFILE.brand}</p>
      <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
      <p className="credit">
        絵文字: <a href="https://github.com/jdecked/twemoji" target="_blank" rel="noopener noreferrer">Twemoji</a>
        {' '}(<a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">CC-BY 4.0</a>)
      </p>
    </footer>
  );
}
