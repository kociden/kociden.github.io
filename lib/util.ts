export const pad = (n: number) => String(n).padStart(2, '0');

const RM_QUERY = '(prefers-reduced-motion: reduce)';
/** 呼んだ時点での「視差効果を減らす」設定 */
export const reduced = () => typeof window !== 'undefined' && window.matchMedia(RM_QUERY).matches;
