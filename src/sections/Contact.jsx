// Contact: the "Let’s talk" section with email (click to copy) and links.
import { Copy, MapPin, Phone } from 'lucide-react';
import { personal } from '../data/portfolio.js';
import Reveal from '../components/Reveal.jsx';
import SocialLinks, { emailHref } from '../components/SocialLinks.jsx';
import { useToast } from '../components/Toast.jsx';

export default function Contact() {
  const toast = useToast();
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personal.email);
      toast('Email copied to clipboard.');
    } catch {
      toast(`Email: ${personal.email}`);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="section relative overflow-hidden border-t border-line"
    >
      <div
        aria-hidden="true"
        className="absolute -bottom-56 left-1/2 size-[42rem] -translate-x-1/2 rounded-full bg-accent/15 blur-[140px]"
      />
      <Reveal className="container-x relative flex flex-col items-center text-center">
        <p className="eyebrow mb-5">Contact</p>
        <h2 id="contact-title" className="font-display text-7xl leading-[0.95] tracking-tight sm:text-9xl">
          Let’s <span className="italic text-accent">talk.</span>
        </h2>

        <div className="mt-10 flex items-center gap-1">
          <a
            href={emailHref}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-block break-all text-lg font-semibold sm:text-2xl"
          >
            {personal.email}
            <span
              aria-hidden="true"
              className="absolute -bottom-1 left-0 h-0.5 w-full origin-right scale-x-0 bg-accent transition-transform duration-500 group-hover:origin-left group-hover:scale-x-100"
            />
          </a>
          <button
            type="button"
            onClick={copyEmail}
            aria-label="Copy email address"
            title="Copy email"
            className="grid size-10 shrink-0 cursor-pointer place-items-center rounded-full text-muted transition hover:bg-surface-2 hover:text-ink"
          >
            <Copy size={16} aria-hidden="true" />
          </button>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-muted">
          <span className="inline-flex items-center gap-2">
            <MapPin size={15} aria-hidden="true" /> {personal.location}
          </span>
          {personal.phone && (
            <a
              href={`tel:${personal.phone.replace(/\s/g, '')}`}
              className="inline-flex items-center gap-2 hover:text-accent"
            >
              <Phone size={15} aria-hidden="true" /> {personal.phone}
            </a>
          )}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <SocialLinks />
        </div>
      </Reveal>
    </section>
  );
}
