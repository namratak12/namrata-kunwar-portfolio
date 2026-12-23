// Helper: the small label + big heading used at the top of sections.
import Reveal from './Reveal.jsx';

export default function SectionHeading({ eyebrow, title, intro, id }) {
  return (
    <Reveal className="mb-14 max-w-2xl">
      <p className="eyebrow mb-4">{eyebrow}</p>
      <h2 id={id} className="font-display text-4xl leading-[1.05] tracking-tight sm:text-5xl">
        {title}
      </h2>
      {intro && <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">{intro}</p>}
    </Reveal>
  );
}
