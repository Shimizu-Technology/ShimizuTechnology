import type { ReactNode } from 'react';

export default function PageIntro({
  label, title, children, actions,
}: { label: string; title: string; children: ReactNode; actions?: ReactNode }) {
  return (
    <section className="marketing-intro">
      <div className="site-container">
        <p className="marketing-label">{label}</p>
        <h1>{title}</h1>
        <p className="marketing-lede">{children}</p>
        {actions && <div className="marketing-actions">{actions}</div>}
      </div>
    </section>
  );
}
