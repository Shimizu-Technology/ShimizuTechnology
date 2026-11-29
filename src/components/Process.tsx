import { Hammer, LifeBuoy, MessagesSquare, PanelsTopLeft } from 'lucide-react';

const steps = [
  {
    title: 'We talk it through',
    description: 'On a free 20-minute call, tell Leon what’s slowing your team down and what would make the work easier.',
    icon: MessagesSquare,
  },
  {
    title: 'You try a free working concept',
    description: 'Try a small version of the part that matters most. For larger projects or work that’s hard to define, we start with paid planning and you keep the written scope.',
    icon: PanelsTopLeft,
  },
  {
    title: 'We build in phases',
    description: 'You get a written proposal with a line-by-line breakdown. Your team tests each phase on a preview site. At launch, we train your team and include 30 days of bug fixes.',
    icon: Hammer,
  },
  {
    title: 'We stay on for monthly care',
    description: 'Choose a care plan for hosting, backups, security updates, monitoring, and small changes as your business grows.',
    icon: LifeBuoy,
  },
];

export default function Process() {
  return (
    <section id="process" className="site-section process-section" aria-labelledby="process-title">
      <div className="site-container">
        <p className="marketing-label">How we work</p>
        <h2 id="process-title" className="marketing-heading">From the first call to launch and beyond.</h2>
        <ol className="process-steps">
          {steps.map(({ title, description, icon: Icon }, index) => (
            <li key={title}>
              <div className="process-step-top">
                <Icon size={24} strokeWidth={1.7} aria-hidden="true" />
                <span className="marketing-label" aria-hidden="true">0{index + 1}</span>
              </div>
              <h3>{title}</h3>
              <p>{description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
