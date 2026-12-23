// First screen: photo, name, headline, top skills and the Contact Me button.
import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, MapPin } from 'lucide-react';
import { personal, skills } from '../data/portfolio.js';
import SocialLinks from '../components/SocialLinks.jsx';

// Words from the headline (data/portfolio.js) shown in the accent italic.
const ACCENT_WORDS = ['Code', 'Possibilities.'];
// A short, static list of skills shown under the headline.
const TOP_SKILLS = skills.slice(0, 5).map((s) => s.name);

/** One calm fade for the whole hero — no sliding or cycling text. */
const fade = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: 'easeOut' },
};

function Avatar() {
  const [photoOk, setPhotoOk] = useState(!!personal.photo);
  if (!photoOk) return null;
  return (
    <img
      src={personal.photo}
      alt={`Portrait of ${personal.name}`}
      width="96"
      height="96"
      fetchPriority="high"
      onError={() => setPhotoOk(false)}
      className="mb-7 size-20 rounded-full border-2 border-surface object-cover shadow-lg shadow-black/10 ring-1 ring-line sm:size-24"
    />
  );
}

export default function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-name"
      className="relative flex items-center overflow-hidden pt-28 pb-20 sm:pt-32 lg:min-h-[100svh]"
    >
      {/* still background: faint dot pattern and soft colour */}
      <div
        aria-hidden="true"
        className="dot-bg absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]"
      />
      <div
        aria-hidden="true"
        className="absolute -top-40 right-[-10%] size-[36rem] rounded-full bg-accent/10 blur-[120px]"
      />

      <motion.div {...fade} className="container-x relative flex flex-col items-center text-center">
        <Avatar />

        <div className="mb-6 flex flex-wrap items-center justify-center gap-3">
          {personal.availability && (
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/70 px-3.5 py-1.5 text-xs font-medium">
              <span className="size-2 rounded-full bg-accent" aria-hidden="true" />
              {personal.availability}
            </span>
          )}
          <span className="inline-flex items-center gap-1.5 text-xs text-muted">
            <MapPin size={13} aria-hidden="true" /> {personal.location}
          </span>
        </div>

        <h1 id="hero-name" className="mb-5 text-base font-semibold sm:text-lg">
          {personal.name}
          <span className="mx-2 hidden text-line sm:inline">/</span>
          <span className="block font-normal text-muted sm:inline">{personal.title}</span>
        </h1>

        <h2 className="max-w-4xl font-display text-[2.6rem] leading-[1.05] tracking-tight [text-wrap:balance] sm:text-6xl lg:text-[4.6rem]">
          {personal.headline.split(' ').map((w, i) => (
            <span key={i} className={ACCENT_WORDS.includes(w) ? 'italic text-accent' : ''}>
              {w}{' '}
            </span>
          ))}
        </h2>

        <p className="mt-7 font-mono text-sm text-muted">{TOP_SKILLS.join('  ·  ')}</p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <a href="#contact" className="btn-accent group !px-6 !py-3">
            Contact Me
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </a>
          <span className="mx-1 hidden h-6 w-px bg-line sm:block" aria-hidden="true" />
          <SocialLinks />
        </div>
      </motion.div>
    </section>
  );
}
