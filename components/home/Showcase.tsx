import { Fragment, useEffect, useState } from 'react';
import { HERO_SLIDES } from '../../constants';
import { reduced } from '../../lib/util';
import { Link } from '../SiteContext';

const INTERVAL = 6000;
const COUNT = HERO_SLIDES.length;

/** 動く GIF の最初のコマ。自動の切り替えを止めている間は、これを上に重ねて絵の動きも止める */
function drawStill(img: HTMLImageElement) {
  const still = img.nextElementSibling;
  if (!(still instanceof HTMLCanvasElement)) return;
  still.width = img.naturalWidth;
  still.height = img.naturalHeight;
  still.getContext('2d')?.drawImage(img, 0, 0);
}

/** トップの画像を順に流す。中身は constants.ts の HERO_SLIDES */
export function Showcase() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(() => COUNT > 1 && !reduced());
  const [held, setHeld] = useState(false); // 画像にマウスやフォーカスがある間は送らない
  const [loaded, setLoaded] = useState<ReadonlySet<number>>(new Set());
  const next = (index + 1) % COUNT;
  const slide = HERO_SLIDES[index];
  const external = slide.href.startsWith('http');

  // 次の画像を読み終えるまでは送らない
  const nextReady = loaded.has(next);
  useEffect(() => {
    if (!playing || held || !nextReady) return;
    const timer = window.setTimeout(() => setIndex(next), INTERVAL);
    return () => window.clearTimeout(timer);
  }, [playing, held, nextReady, next]);

  // 自分で送ったら、自動では動かさない
  const move = (step: number) => {
    setPlaying(false);
    setIndex((index + step + COUNT) % COUNT);
  };

  return (
    <section className="showcase" aria-label="制作・活動ピックアップ">
      <Link
        href={slide.href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        onPointerEnter={e => { if (e.pointerType === 'mouse') setHeld(true); }}
        onPointerLeave={() => setHeld(false)}
        onFocus={() => setHeld(true)}
        onBlur={() => setHeld(false)}
      >
        <div className="slides">
          {HERO_SLIDES.map((s, i) => {
            // 最初は先頭の1枚だけ読み、表示できてから次の1枚を先読みする
            const wanted = i === index || loaded.has(i) || (i === next && loaded.has(index));
            return wanted && (
              <Fragment key={s.image}>
                <img
                  className={i === index ? 'current' : undefined}
                  src={s.image}
                  style={{ objectPosition: s.position }}
                  width="800"
                  height="450"
                  alt=""
                  onLoad={e => {
                    drawStill(e.currentTarget);
                    setLoaded(done => new Set(done).add(i));
                  }}
                />
                {s.image.endsWith('.gif') && (
                  <canvas className={i === index && !playing ? 'current' : undefined} style={{ objectPosition: s.position }} aria-hidden="true" />
                )}
              </Fragment>
            );
          })}
        </div>
        <span aria-live={playing ? 'off' : 'polite'}>{slide.caption}{external && ' ↗'}</span>
      </Link>
      {COUNT > 1 && (
        <div className="pager">
          <button type="button" aria-label={playing ? '自動の切り替えを止める' : '自動で切り替える'} onClick={() => setPlaying(!playing)}>
            <svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor" aria-hidden="true">
              <path d={playing ? 'M3 2h3.5v12H3zM9.5 2H13v12H9.5z' : 'M4 2l10 6-10 6z'} />
            </svg>
          </button>
          <button type="button" aria-label="前の画像" onClick={() => move(-1)}>←</button>
          <button type="button" aria-label="次の画像" onClick={() => move(1)}>→</button>
        </div>
      )}
    </section>
  );
}
