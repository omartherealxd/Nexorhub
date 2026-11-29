import { ArrowUp, MessageCircle } from 'lucide-react';
import { site, socialLinks, developers } from '@/content';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Developers', href: '#developers' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'FAQ', href: '#faq' },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-line bg-ink-900/60">
      <div className="container-nx py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr_0.8fr_1fr]">
          {/* Brand */}
          <div>
            <a href="#home" className="flex items-center gap-3">
              <span className="grid h-9 w-9 place-items-center rounded-lg border border-line bg-ink-800">
                <svg width="16" height="16" viewBox="0 0 32 32" aria-hidden="true">
                  <path
                    d="M9 23V9l14 14V9"
                    fill="none"
                    stroke="#FF6A00"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <span className="font-display text-xl font-extrabold tracking-tight">
                Nexo<span className="text-ember">R</span>
              </span>
            </a>
            <p className="mt-5 max-w-xs text-sm leading-[1.8] text-mute">
              An independent creative brand building original digital experiences, interfaces and
              projects. {site.domain} is its home.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-white/35">Navigate</p>
            <ul className="mt-5 flex flex-col gap-3">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-sm text-mute transition-colors duration-300 hover:text-ember"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Community */}
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-white/35">Community</p>
            <ul className="mt-5 flex flex-col gap-3">
              <li>
                <a
                  href={site.discord}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-mute transition-colors duration-300 hover:text-ember"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  Join Discord
                </a>
              </li>
              {socialLinks
                .filter((s) => s.label !== 'Discord')
                .map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.url}
                      target="_blank"
                      rel="noreferrer"
                      className="text-sm text-mute transition-colors duration-300 hover:text-ember"
                    >
                      {s.label}
                    </a>
                  </li>
                ))}
              <li>
                <a
                  href="#developers"
                  className="text-sm text-mute transition-colors duration-300 hover:text-ember"
                >
                  {developers.map((d) => d.name).join(', ')} — Founder
                </a>
              </li>
            </ul>
          </div>

          {/* Back to top */}
          <div className="flex flex-col items-start justify-between gap-8 lg:items-end">
            <a
              href="#home"
              className="group inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.25em] text-white/40 transition-colors hover:text-ember"
            >
              Back to top
              <span className="grid h-10 w-10 place-items-center rounded-full border border-line transition-all duration-300 group-hover:-translate-y-1 group-hover:border-ember/50">
                <ArrowUp className="h-4 w-4" />
              </span>
            </a>
            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-white/25">
              Founded by {site.founder}
            </p>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-line pt-8 sm:flex-row">
          <p className="font-mono text-[11px] tracking-[0.15em] text-white/35">{site.copyright}</p>
          <p className="font-mono text-[11px] tracking-[0.15em] text-white/25">
            {site.domain}
          </p>
        </div>
      </div>
    </footer>
  );
}
