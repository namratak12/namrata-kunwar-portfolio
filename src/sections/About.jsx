import { about, personal } from '../data/portfolio.js';
import Reveal from '../components/Reveal.jsx';

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="section border-t border-line">
      <div className="container-x grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
        <Reveal className="lg:col-span-7">
          <p id="about-title" className="eyebrow mb-8">
            About me
          </p>
          <p className="font-display text-3xl leading-[1.2] tracking-tight sm:text-5xl sm:leading-[1.15]">
            {about.statement}
          </p>
          {about.text?.map((t) => (
            <p key={t} className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
              {t}
            </p>
          ))}
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-5">
          <div className="card p-7 sm:p-8">
            <p className="font-display text-2xl">{personal.name}</p>
            <p className="mt-1 text-sm text-muted">{personal.title}</p>
            <dl className="mt-6 divide-y divide-line border-t border-line">
              {about.profile.map((row) => (
                <div key={row.label} className="flex items-baseline justify-between gap-6 py-3.5">
                  <dt className="text-sm text-muted">{row.label}</dt>
                  <dd className="text-right text-sm font-semibold">{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
