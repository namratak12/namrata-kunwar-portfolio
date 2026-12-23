// Goals: areas you want to work in, your strengths and certifications.
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Award } from 'lucide-react';
import { certifications, goals } from '../data/portfolio.js';
import { Icon } from '../lib/icons.jsx';
import Reveal from '../components/Reveal.jsx';
import SectionHeading from '../components/SectionHeading.jsx';

export default function Goals() {
  return (
    <section id="goals" aria-labelledby="goals-title" className="section border-t border-line">
      <div className="container-x">
        <SectionHeading
          id="goals-title"
          eyebrow="Goals"
          title={
            <>
              Ready to <span className="italic text-accent">contribute.</span>
            </>
          }
        />

        <Reveal className="mb-12 flex flex-wrap items-center gap-3">
          <span className="mr-1 text-sm text-muted">Looking for</span>
          {goals.roles.map((r) => (
            <span
              key={r}
              className="rounded-full border border-accent/40 bg-accent-soft px-4 py-2 text-sm font-semibold text-accent"
            >
              {r}
            </span>
          ))}
        </Reveal>

        <ul className="grid gap-4 md:grid-cols-3">
          {goals.strengths.map((s, i) => (
            <motion.li
              key={s.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: i * 0.06, ease: 'easeOut' }}
              className="card group relative overflow-hidden p-7 hover:border-accent/40"
            >
              <span className="relative grid size-12 place-items-center rounded-2xl bg-accent-soft text-accent ">
                <Icon name={s.icon} size={22} />
              </span>
              <h3 className="relative mt-6 text-lg font-semibold">{s.title}</h3>
              <p className="relative mt-1.5 text-sm leading-relaxed text-muted">{s.text}</p>
            </motion.li>
          ))}
        </ul>

        {certifications.length > 0 && (
          <Reveal className="mt-12">
            <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold text-muted">
              <Award size={16} aria-hidden="true" /> Certifications
            </h3>
            <ul className="flex flex-wrap gap-3">
              {certifications.map((c) => (
                <li key={c.title}>
                  <a
                    href={c.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="card group inline-flex items-center gap-3 px-5 py-3 hover:border-accent/50"
                  >
                    <span>
                      <span className="block font-semibold group-hover:text-accent">{c.title}</span>
                      <span className="text-xs text-muted">
                        {c.issuer}
                        {c.date && ` · ${c.date}`}
                      </span>
                    </span>
                    <ArrowUpRight size={16} className="text-muted group-hover:text-accent" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        )}

        <Reveal className="mt-12">
          <a href="#contact" className="btn-primary group !px-6 !py-3">
            Let’s work together
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
