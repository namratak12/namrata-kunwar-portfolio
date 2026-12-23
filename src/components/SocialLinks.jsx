// Helper: the GitHub / email / LinkedIn icon buttons.
import { Mail } from 'lucide-react';
import { personal } from '../data/portfolio.js';
import { GithubIcon, LinkedinIcon } from '../lib/icons.jsx';

// Opens Gmail's compose window in a new tab (instead of the default mail app, e.g. Outlook).
export const emailHref = personal.email
  ? `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(personal.email)}`
  : '';

export const socials = [
  { label: 'GitHub', href: personal.github, Icon: GithubIcon, external: true },
  { label: 'LinkedIn', href: personal.linkedin, Icon: LinkedinIcon, external: true },
  { label: 'Email', href: emailHref, Icon: Mail, external: true },
].filter((s) => s.href);

export default function SocialLinks({ size = 18, className = '' }) {
  return (
    <ul className={`flex items-center gap-2 ${className}`}>
      {socials.map(({ label, href, Icon, external }) => (
        <li key={label}>
          <a
            href={href}
            aria-label={label}
            title={label}
            {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            className="grid size-10 place-items-center rounded-full border border-line text-muted transition-all duration-300 hover:border-accent hover:text-accent"
          >
            <Icon size={size} />
          </a>
        </li>
      ))}
    </ul>
  );
}
