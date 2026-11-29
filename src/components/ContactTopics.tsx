import { useLayoutEffect, useRef, useState } from 'react';
import { Check, ChevronLeft, ChevronRight } from 'lucide-react';
import { CONTACT_TOPICS, type ContactTopic } from '../lib/contactTopic';

const labels = {
  'Websites & Online Presence': 'Websites',
  'Business Software': 'Custom software',
  'Integrations & Automation': 'Automation',
  'Mobile Applications': 'Mobile apps',
  'Practical AI': 'Practical AI',
  'Ongoing Support': 'Care plans',
  'Payroll': 'Payroll',
  'Events': 'Events',
  'Not sure yet': 'Not sure yet',
} satisfies Record<ContactTopic, string>;

function revealChip(rail: HTMLDivElement, chip: HTMLButtonElement, center = false) {
  const visible = rail.getBoundingClientRect();
  const bounds = chip.getBoundingClientRect();
  const margin = 29;
  if (center) {
    rail.scrollLeft += bounds.left - visible.left - (visible.width - bounds.width) / 2;
  } else if (bounds.left < visible.left + margin) {
    rail.scrollLeft += bounds.left - visible.left - margin;
  } else if (bounds.right > visible.right - margin) {
    rail.scrollLeft += bounds.right - visible.right + margin;
  }
}

export default function ContactTopics({ value, onChange }: {
  value: ContactTopic | '';
  onChange: (topic: ContactTopic | '') => void;
}) {
  const rail = useRef<HTMLDivElement>(null);
  const group = useRef<HTMLDivElement>(null);
  const [{ previous, next }, setEdges] = useState({ previous: false, next: false });

  function updateEdges(element: HTMLDivElement) {
    setEdges({
      previous: element.scrollLeft > 2,
      next: element.scrollLeft < element.scrollWidth - element.clientWidth - 2,
    });
  }

  useLayoutEffect(() => {
    const element = rail.current;
    const content = group.current;
    if (!element || !content) return;
    const selected = content.querySelector<HTMLButtonElement>('button[aria-pressed="true"]');
    if (selected) revealChip(element, selected, true);
    updateEdges(element);

    const observer = new ResizeObserver(() => updateEdges(element));
    observer.observe(element);
    observer.observe(content);
    return () => observer.disconnect();
  }, []);

  function scrollTopics(direction: -1 | 1) {
    const element = rail.current;
    if (!element || (direction < 0 ? !previous : !next)) return;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    element.scrollBy({ left: direction * element.clientWidth * .7, behavior: reducedMotion ? 'instant' : 'smooth' });
  }

  return (
    <div className="contact-topics">
      <div className="contact-topics-header">
        <p className="text-sm font-bold" id="contact-topic-label">
          Topic <span className="contact-form-muted font-normal">(optional)</span>
        </p>
        <div className="contact-topics-controls" hidden={!previous && !next}>
          <button type="button" aria-label="Scroll to previous topics" aria-controls="contact-topic-options"
            aria-disabled={!previous} onClick={() => scrollTopics(-1)}><ChevronLeft size={20} aria-hidden="true" /></button>
          <button type="button" aria-label="Scroll to more topics" aria-controls="contact-topic-options"
            aria-disabled={!next} onClick={() => scrollTopics(1)}><ChevronRight size={20} aria-hidden="true" /></button>
        </div>
      </div>
      <div className="contact-topics-window" data-previous={previous} data-next={next}>
        <div className="contact-topics-rail" ref={rail} onScroll={(event) => updateEdges(event.currentTarget)}>
          <div id="contact-topic-options" className="contact-topic-options" role="group"
            aria-labelledby="contact-topic-label" ref={group}>
            {CONTACT_TOPICS.map((topic) => {
              const active = value === topic;
              return (
                <button
                  key={topic} type="button" className="topic-chip" aria-pressed={active}
                  onClick={({ currentTarget }) => {
                    onChange(active ? '' : topic);
                    requestAnimationFrame(() => {
                      if (rail.current && currentTarget.isConnected) revealChip(rail.current, currentTarget);
                    });
                  }}
                  onFocus={({ currentTarget }) => {
                    if (rail.current && currentTarget.matches(':focus-visible')) revealChip(rail.current, currentTarget);
                  }}
                >
                  {active && <Check size={15} aria-hidden="true" />}{labels[topic]}
                </button>
              );
            })}
          </div>
        </div>
      </div>
      {value && <p className="contact-topic-selection contact-form-muted">Selected: {labels[value]}</p>}
    </div>
  );
}
