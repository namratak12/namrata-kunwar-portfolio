import Reveal from './Reveal.jsx';
import { skills } from '../data/portfolio.js';
import { Icon } from '../lib/icons.jsx';
import SectionHeading from './SectionHeading.jsx';

export default function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="section border-t border-line">
      <div className="container-x">
        <SectionHeading
          id="skills-title"
          eyebrow="Skills"
          title={
            <>
              My <span className="italic text-accent">toolkit.</span>
            </>
          }
        />
        <Reveal as="ul" className="flex flex-wrap gap-3">
          {skills.map((s) => (
            <li key={s.name} className="card group flex items-center gap-3 px-5 py-4 hover:border-accent/50">
              <Icon name={s.icon} size={18} className="text-muted transition-colors group-hover:text-accent" />
              <span className="text-base font-semibold sm:text-lg">{s.name}</span>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
