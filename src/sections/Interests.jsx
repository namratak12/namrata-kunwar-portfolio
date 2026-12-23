// Interests: the "What keeps me curious" tiles.
import { interests } from '../data/portfolio.js';
import { Icon } from '../lib/icons.jsx';
import Reveal from '../components/Reveal.jsx';

export default function Interests() {
  return (
    <section id="interests" aria-labelledby="interests-title" className="section border-t border-line bg-surface-2/40">
      <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-4">
          <p className="eyebrow mb-4">Interests</p>
          <h2 id="interests-title" className="font-display text-4xl leading-[1.05] tracking-tight sm:text-5xl">
            What keeps me <span className="italic text-accent">curious.</span>
          </h2>
          <p className="mt-5 max-w-sm leading-relaxed text-muted">
            The areas I keep reading about, building in, and want to grow into.
          </p>
        </Reveal>

        <Reveal delay={0.1} as="ul" className="grid gap-3 sm:grid-cols-2 lg:col-span-8">
          {interests.map((it) => (
            <li key={it.title} className="card group flex items-center gap-4 p-5 hover:border-accent/40">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-accent-soft text-accent">
                <Icon name={it.icon} size={20} />
              </span>
              <span className="font-semibold">{it.title}</span>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
