import { ArrowRight, Hammer, LifeBuoy, MessagesSquare, PanelsTopLeft } from 'lucide-react';
import { contactLink } from '../lib/contactTopic';

const steps = [
  {
    title: 'We talk it through',
    description: 'On a free 20-minute call, tell Leon what’s slowing your team down and what would make the work easier.',
    icon: MessagesSquare,
  },
  {
    title: 'Try a free working concept',
    description: 'Test a small, clickable version of the main idea with your team before paying for a build.',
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
            <h3 id="free-concept-title">See your idea working before you pay for a build.</h3>
            <p>After a 20-minute call, if your project has a clear starting point, we build a small working concept at no charge. You get real screens you can click through on your phone or laptop.</p>
            <a href={contactLink()} className="button-primary">Ask about a free concept <ArrowRight size={17} aria-hidden="true" /></a>
          </div>
          <dl>
            <div>
              <dt>Free working concept</dt>
              <dd>Best for a website with a clear first step, like a public site and intake form, or a tool that handles one staff workflow.</dd>
            </div>
            <div>
              <dt>When we start with paid planning</dt>
              <dd>Larger platforms, multiple user roles, or ideas that still need definition start with paid planning. You keep the written scope.</dd>
            </div>
          </dl>
        </section>
      </div>
    </section>
  );
}
