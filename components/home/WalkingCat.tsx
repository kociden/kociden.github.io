import { useEffect, useRef } from 'react';
import { reduced } from '../../lib/util';

const TW = '/assets/twemoji/';
const WALK_MS = 9000; // styles.css の .cat.walk（cross）と同じ長さ

/**
 * ヒーローの下の点線の地面を、猫がとことこ横切る。
 * まん中で止まって 😼「にゃ」と鳴き、歩いたあとに 🐾 が残って消える。クリックすると鳴いてもう一回歩く。
 * 「視差効果を減らす」設定ではまん中に座っているだけ（CSS 側）。
 */
export default function WalkingCat() {
  const laneRef = useRef<HTMLDivElement>(null);
  const catRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const lane = laneRef.current!;
    const cat = catRef.current!;
    let pawTimer = 0;
    let rest1 = 0;
    let rest2 = 0;
    const timers = new Set<number>();
    const later = (fn: () => void, ms: number) => {
      const id = window.setTimeout(() => { timers.delete(id); fn(); }, ms);
      timers.add(id);
      return id;
    };

    const walk = () => {
      cat.classList.remove('walk');
      void cat.offsetWidth;
      cat.classList.add('walk');
      if (reduced()) return;
      window.clearInterval(pawTimer);
      let flip = false;
      let lastX = -999;
      // 歩いたあとに肉球をのこす
      pawTimer = window.setInterval(() => {
        const x = cat.getBoundingClientRect().left - lane.getBoundingClientRect().left + 40;
        if (x > lane.clientWidth) { window.clearInterval(pawTimer); return; }
        if (Math.abs(x - lastX) < 4) return;
        lastX = x;
        const p = document.createElement('img');
        p.src = TW + '1f43e.svg';
        p.alt = '';
        p.className = 'paw';
        p.setAttribute('aria-hidden', 'true');
        p.style.left = x + 'px';
        p.style.bottom = (flip ? 2 : 10) + 'px';
        p.style.transform = 'rotate(90deg)';
        flip = !flip;
        lane.appendChild(p);
        later(() => p.remove(), 3500);
      }, 380);
    };

    const nya = () => {
      const b = document.createElement('span');
      b.className = 'nya';
      b.setAttribute('aria-hidden', 'true');
      const im = document.createElement('img');
      im.src = TW + '1f63c.svg';
      im.alt = '';
      b.append(im, 'にゃ');
      b.style.left = (cat.getBoundingClientRect().left - lane.getBoundingClientRect().left + 70) + 'px';
      lane.appendChild(b);
      later(() => b.remove(), 1450);
    };

    // まん中で止まったら、こっちを見て鳴く
    const onStart = (e: AnimationEvent) => {
      if (e.animationName !== 'cross') return;
      window.clearTimeout(rest1);
      window.clearTimeout(rest2);
      cat.classList.remove('rest');
      rest1 = later(() => { cat.classList.add('rest'); nya(); }, WALK_MS * 0.42);
      rest2 = later(() => cat.classList.remove('rest'), WALK_MS * 0.58);
    };
    const onClick = () => { nya(); later(walk, 250); };

    cat.addEventListener('animationstart', onStart);
    cat.addEventListener('click', onClick);
    later(walk, 600); // 入ったら横切る

    return () => {
      cat.removeEventListener('animationstart', onStart);
      cat.removeEventListener('click', onClick);
      window.clearInterval(pawTimer);
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  return (
    <div className="cat-lane" ref={laneRef}>
      <button className="cat" ref={catRef} type="button" aria-label="猫をなでる（もう一回歩きます）">
        <img className="cat-img" src={TW + '1f408.svg'} alt="" width="120" height="120" />
      </button>
    </div>
  );
}
