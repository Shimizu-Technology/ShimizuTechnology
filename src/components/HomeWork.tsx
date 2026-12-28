import { ArrowRight } from 'lucide-react';

import { work } from '../data/work';
import { hafalohaQuote } from '../data/projectPages';
import LogoMarquees from './LogoMarquees';
import WorkCard from './WorkCard';

const selectedWork = ['marianas-open', 'cornerstone-payroll', 'hafaloha-orders', 'aire-services', 'hafagolf', 'hafa-code']
  .map((id) => work.find((project) => project.id === id)!);

export function ClientProof() {
  return (
    <section className="client-proof" aria-label="Guam client proof">
      <div className="site-container">
        <LogoMarquees />
        <figure>
          <blockquote>“{hafalohaQuote.words}”</blockquote>
          <figcaption>{hafalohaQuote.attribution}</figcaption>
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
        </div>
        <div className="story-grid">
          {selectedWork.map((project) => <WorkCard key={project.id} project={project} home />)}
        </div>
        <a className="marketing-link home-work-bottom" href="/work/">Explore all work <ArrowRight size={17} aria-hidden="true" /></a>
      </div>
    </section>
  );
}
