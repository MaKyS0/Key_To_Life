import { type Result, resultLabel } from '@/lib/achievements';
import s from './MedalBadge.module.css';

/** A medal: a coloured disc and its name in words, so the colour is never the only sign. */
export function MedalBadge({ result }: { result: Result }) {
  return (
    <span className={`${s.badge} ${s[result]}`}>
      <i aria-hidden="true" />
      {resultLabel(result)}
    </span>
  );
}
