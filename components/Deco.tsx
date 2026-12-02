import type { ReactNode } from 'react';

/** Twemoji の絵文字（public/assets/twemoji/<code>.svg。CC-BY 4.0）。飾りなので読み上げない */
export function Emoji({ code, className = 'em' }: { code: string; className?: string }) {
  return <img className={className} src={`/assets/twemoji/${code}.svg`} alt="" aria-hidden="true" width="36" height="36" decoding="async" />;
}

export function Chips({ list, label, hot = [] }: { list?: string[]; label: string; hot?: string[] }) {
  if (!list || !list.length) return null;
  return (
    <ul className="chips" aria-label={label}>
      {list.map((x) => <li key={x} className={hot.includes(x) ? 'hot' : undefined}>{x}</li>)}
    </ul>
  );
}

/** セクション見出し（😼 + 文字） */
export function SectionHead({ text, id, focusable, small }: { text: string; id: string; focusable?: boolean; small?: ReactNode }) {
  return (
    <h2 className="sh" id={id} tabIndex={focusable ? -1 : undefined}>
      <Emoji code="1f63c" />
      <span>{text}{small ? <small>{small}</small> : null}</span>
    </h2>
  );
}

/** 下層ページの見出し */
export function PageHead({ title, sub, count }: { title: string; sub: string; count: ReactNode }) {
  return (
    <header className="ph">
      <h1 className="sh ph-title" tabIndex={-1} data-focus=""><Emoji code="1f63c" /><span>{title}</span></h1>
      <p className="ph-sub">{sub}<span className="ph-count">{count}</span></p>
    </header>
  );
}
