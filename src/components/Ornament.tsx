import s from './Ornament.module.css';

/** Gold band of қошқар мүйіз (ram's horns), the Kazakh ornament on the lyceum network's logo. */
export function Ornament({ className }: { className?: string }) {
  return <div className={className ? `${s.band} ${className}` : s.band} aria-hidden="true" />;
}
