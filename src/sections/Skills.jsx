// Skills: the Languages / Web / Tools columns.
import Reveal from '../components/Reveal.jsx';
import { skills } from '../data/portfolio.js';
import { Icon } from '../lib/icons.jsx';
import SectionHeading from '../components/SectionHeading.jsx';

// Skills sorted into columns by their group (data/portfolio.js), in the order groups first appear.
const GROUPS = [...new Set(skills.map((s) => s.group ?? 'Other'))].map((g) => ({
  name: g,
  items: skills.filter((s) => (s.group ?? 'Other') === g),
}));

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
        <div className="grid gap-4 md:grid-cols-3">
          {GROUPS.map((g, i) => (
            <Reveal key={g.name} delay={i * 0.06} className="card p-7 hover:border-accent/40">
              <div className="mb-5 flex items-baseline justify-between">
                <h3 className="font-display text-2xl">{g.name}</h3>
                <span className="text-xs text-muted">{g.items.length}</span>
              </div>
              <ul className="grid grid-cols-2 gap-x-6 border-t border-line md:grid-cols-1">
                {g.items.map((s) => (
                  <li key={s.name} className="group flex items-center gap-3 border-b border-line py-3 last:border-b-0">
                    <Icon name={s.icon} size={16} className="text-muted transition-colors group-hover:text-accent" />
                    <span className="font-semibold">{s.name}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
