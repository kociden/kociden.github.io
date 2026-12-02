import { PROFILE } from '../constants';
import type { TabId } from '../lib/routes';
import { Emoji } from './Deco';
import { Link } from './SiteContext';

export interface TabDef {
  id: TabId;
  label: string;
  href: string;
}

export const TABS: TabDef[] = [
  { id: 'home', label: 'ホーム', href: '/' },
  { id: 'events', label: 'イベント', href: '/events/' },
  { id: 'works', label: 'ワークス', href: '/works/' },
  { id: 'lt', label: 'LT', href: '/lt/' },
  { id: 'news', label: 'ログ', href: '/news/' },
];

export function Header({ active }: { active: TabId | null }) {
  return (
    <header className="nav">
      <div className="wrap nav-in">
        <Link className="logo" href="/" aria-label={`${PROFILE.handle} ホームへ`}>
          <Emoji code="1f63c" />{PROFILE.handle}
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
      </div>
    </header>
  );
}

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="foot">
      <p>© {year} {PROFILE.handle} / {PROFILE.brand}</p>
      <p className="credit">
        絵文字: <a href="https://github.com/jdecked/twemoji" target="_blank" rel="noopener noreferrer">Twemoji</a>
        {' '}(<a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">CC-BY 4.0</a>)
      </p>
    </footer>
  );
}
