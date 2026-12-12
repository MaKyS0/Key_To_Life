import Link from 'next/link';
import s from './ArrowLink.module.css';

function Arrow() {
  return (
    <svg viewBox="0 0 20 14" width="20" height="14" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M0 7h18M12 1l6 6-6 6" />
    </svg>
  );
}

/** A link with a gold round arrow. On hover the arrow leaves to the right and a new one comes in from the left. */
export function ArrowLink({ href, children }: { href: string; children: React.ReactNode }) {
  const inner = (
    <>
      <span className={s.text}>{children}</span>
      <span className={s.circle} aria-hidden="true">
        <Arrow />
        <Arrow />
      </span>
    </>
  );
  return href.startsWith('/') ? (
    <Link href={href} className={s.link}>
      {inner}
    </Link>
  ) : (
    <a href={href} className={s.link}>
      {inner}
    </a>
  );
}
