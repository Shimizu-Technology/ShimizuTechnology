import { ArrowRight, Hammer, LifeBuoy, MessagesSquare, PanelsTopLeft } from 'lucide-react';
import { contactLink } from '../lib/contactTopic';

const steps = [
  {
    title: 'We talk it through',
    description: 'On a free 20-minute call, tell our team what’s slowing you down and what you want to improve.',
    icon: MessagesSquare,
  },
  {
    title: 'Try your working demo',
    description: 'If there’s a clear starting point, we’ll build a free demo around the main thing you want to make. Your team can try it before deciding on the full build.',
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
        <section id="free-concept" className="free-concept" aria-labelledby="free-concept-title">
          <div>
            <h3 id="free-concept-title">See it working before you commit.</h3>
            <p>After a free 20-minute call, we can build a working demo around the main part of your project. For projects with a clear starting point, we build the demo at no charge so your team can try it on a phone or laptop.</p>
            <a href={contactLink()} className="button-primary">Ask our team about a free demo <ArrowRight size={17} aria-hidden="true" /></a>
          </div>
          <dl>
            <div>
              <dt>Free working demo</dt>
              <dd>A good fit for a focused idea, like a website with a working intake form or a tool for one staff workflow.</dd>
            </div>
            <div>
              <dt>Paid planning</dt>
              <dd>Larger platforms, projects with several user roles, and ideas that still need definition start with paid planning. You keep the written scope.</dd>
            </div>
          </dl>
        </section>
      </div>
    </section>
  );
}
