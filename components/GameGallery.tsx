import { useRef } from 'react';
import { GAME_SITE, PLAYABLE, UNITYROOM } from '../constants';
import { Link } from './SiteContext';
import './gallery.css';

function Thumbnail({ image }: { image: string }) {
  const poster = useRef<HTMLCanvasElement>(null);
  // GIF は最初のフレームを重ね、操作したときだけ元の画像を見せる。
  return (
    <span className="game-cover">
      <img src={`/assets/games/${image}`} width="512" height="512" alt="" loading="lazy"
        onLoad={({ currentTarget }) => {
          const canvas = poster.current;
          if (!canvas) return;
          canvas.width = currentTarget.naturalWidth;
          canvas.height = currentTarget.naturalHeight;
          canvas.getContext('2d')?.drawImage(currentTarget, 0, 0);
        }}
      />
      {image.endsWith('.gif') && <canvas ref={poster} aria-hidden="true" />}
    </span>
  );
}

export function GameGallery({ preview = false }: { preview?: boolean }) {
  const games = preview ? PLAYABLE.slice(0, 4) : PLAYABLE;
  return (
    <section className="gallery">
      <div className="gallery-head">
        <h2 id="play" tabIndex={-1}>ブラウザで遊べるゲーム</h2>
        <div>
          <a href={UNITYROOM} target="_blank" rel="noopener noreferrer">unityroom ↗</a>
          <a href={GAME_SITE} target="_blank" rel="noopener noreferrer">kociden.dev ↗</a>
        </div>
      </div>
      <ul>
        {games.map(game => (
          <li key={game.url}>
            <a href={game.url} target="_blank" rel="noopener noreferrer">
              <Thumbnail image={game.image} />
              <strong>{game.title}</strong>
              <small>{game.url.startsWith(GAME_SITE) ? 'kociden.dev' : 'unityroom'} で遊ぶ ↗</small>
            </a>
            {!preview && game.description && (
              <details><summary>制作について</summary>{game.description}</details>
            )}
          </li>
        ))}
      </ul>
      {preview && <Link className="gallery-all" href="/works/#play">ゲーム全{PLAYABLE.length}本を見る →</Link>}
    </section>
  );
}
