import { about } from '../data/portfolio.js';
import Reveal from './Reveal.jsx';

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="section border-t border-line">
      <Reveal className="container-x">
        <p id="about-title" className="eyebrow mb-8">
          About me
        </p>
        <p className="max-w-4xl font-display text-3xl leading-[1.2] tracking-tight sm:text-5xl sm:leading-[1.15]">
          {about.statement}
        </p>
        <ul className="mt-12 flex flex-wrap gap-2.5">
          {about.facts.map((f) => (
            <li
              key={f}
              className="rounded-full border border-line bg-surface px-4 py-2 text-sm font-medium transition-colors hover:border-accent hover:text-accent"
            >
              {f}
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
