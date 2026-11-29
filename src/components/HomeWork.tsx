import { ArrowRight } from 'lucide-react';

import { selectedWork } from '../data/work';
import WorkCard from './WorkCard';

const clientLogos = [
  ['marianas', 'Marianas Open', 'marianas-open', 386, 536],
  ['aire', 'AIRE Services', 'aire', 312, 142],
  ['cornerstone', 'Cornerstone Accounting', 'cornerstone', 213, 81],
  ['make-a-wish', 'Make-A-Wish Guam and CNMI', 'make-a-wish', 208, 58],
] as const;

export function ClientProof() {
  return (
    <section className="client-proof" aria-label="Guam client proof">
      <div className="site-container">
        <div>
          <p className="marketing-label">Built with Guam teams</p>
          <ul className="client-proof-logos" role="list">
            {clientLogos.map(([id, name, image, width, height]) => (
              <li key={id} className={`client-proof-logo-${id}`}>
                <img src={`/images/clients/${image}-white.webp`} alt={name} width={width} height={height} loading="lazy" />
              </li>
            ))}
          </ul>
        </div>
        <figure>
          <blockquote>“The online ordering option is a valuable perk and adds to the VIP experience.”</blockquote>
          <figcaption>Hafaloha · June 2026 concert</figcaption>
        </figure>
      </div>
    </section>
  );
}

export default function HomeWork() {
  return (
    <section id="projects" className="site-section marketing-work" aria-labelledby="selected-work-title">
      <div className="site-container">
        <div className="marketing-section-top">
          <h2 id="selected-work-title" className="marketing-heading">Selected work</h2>
          <a className="marketing-link" href="/work/">Explore all work <ArrowRight size={17} aria-hidden="true" /></a>
        </div>
        <div className="story-grid">
          {selectedWork.map((project) => <WorkCard key={project.id} project={project} home />)}
        </div>
        <a className="marketing-link home-work-bottom" href="/work/">Explore all work <ArrowRight size={17} aria-hidden="true" /></a>
      </div>
    </section>
  );
}
