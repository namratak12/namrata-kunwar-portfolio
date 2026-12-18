import { interests } from '../data/portfolio.js';
import { Icon } from '../lib/icons.jsx';
import Reveal from './Reveal.jsx';

export default function Interests() {
  return (
    <section id="interests" aria-labelledby="interests-title" className="section border-t border-line bg-surface-2/40">
      <Reveal className="container-x">
        <p className="eyebrow mb-4">Interests</p>
        <h2 id="interests-title" className="mb-12 font-display text-4xl leading-[1.05] tracking-tight sm:text-5xl">
          What keeps me <span className="italic text-accent">curious.</span>
        </h2>
        <ul className="flex flex-wrap gap-3">
          {interests.map((it) => (
            <li
              key={it.title}
              className="group flex items-center gap-3 rounded-full border border-line bg-surface px-5 py-3 transition-colors hover:border-accent/60"
            >
              <Icon name={it.icon} size={18} className="text-accent" />
              <span className="font-medium">{it.title}</span>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
