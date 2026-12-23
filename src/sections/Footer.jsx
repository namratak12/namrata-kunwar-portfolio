// Footer: name, tagline, links and copyright at the very bottom.
import { navLinks, personal, site } from '../data/portfolio.js';
import SocialLinks from '../components/SocialLinks.jsx';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-line">
      <div className="container-x py-14">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div>
            <a href="#home" className="font-display text-4xl italic">
              {personal.name}
            </a>
            <p className="mt-2 max-w-xs text-muted">{site.tagline}</p>
          </div>
          <nav aria-label="Footer">
            <ul className="grid grid-cols-2 gap-x-12 gap-y-3 text-sm sm:grid-cols-3">
              {[{ id: 'home', label: 'Home' }, ...navLinks].map((l) => (
                <li key={l.id}>
                  <a href={`#${l.id}`} className="text-muted transition-colors hover:text-accent">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <SocialLinks />
        </div>
        <div className="mt-12 flex flex-col gap-2 border-t border-line pt-6 text-xs text-muted sm:flex-row sm:justify-between">
          <p>
            © {year} {personal.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
