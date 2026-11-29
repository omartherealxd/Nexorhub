import { useEffect, useState } from 'react';
import { Menu, X, MessageCircle } from 'lucide-react';
import { site } from '@/content';

const links = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Developers', href: '#developers' },
  { label: 'Gallery', href: '#gallery' },
];

function Wordmark() {
  return (
    <a href="#home" className="group flex items-center gap-3" aria-label="NexoR — home">
      <span className="grid h-9 w-9 place-items-center rounded-lg border border-line bg-ink-800 transition-colors duration-300 group-hover:border-ember/50">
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
      <span className="font-display text-lg font-extrabold tracking-tight">
        Nexo<span className="text-ember">R</span>
        <span className="ml-2 hidden font-mono text-[10px] font-medium uppercase tracking-[0.28em] text-white/35 sm:inline">
          {site.domain}
        </span>
      </span>
    </a>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('#home');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Track the section currently in view for the active indicator
  useEffect(() => {
    const sections = links
      .map((l) => document.querySelector<HTMLElement>(l.href))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!sections.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        }
      },
      { rootMargin: '-40% 0px -55% 0px' }
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  // Lock scroll while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || open
          ? 'border-b border-line bg-ink-950/85 backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <nav className="container-nx flex h-[72px] items-center justify-between" aria-label="Primary">
        <Wordmark />

        <div className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={`relative px-4 py-2 text-[13px] font-medium tracking-wide transition-colors duration-300 ${
                active === l.href ? 'text-white' : 'text-mute hover:text-white'
              }`}
            >
              {l.label}
              <span
                className={`absolute inset-x-4 -bottom-0.5 h-px bg-ember transition-transform duration-300 ${
                  active === l.href ? 'scale-x-100' : 'scale-x-0'
                }`}
              />
            </a>
          ))}
          <a
            href={site.discord}
            target="_blank"
            rel="noreferrer"
            className="ml-4 inline-flex items-center gap-2 rounded-full border border-ember/40 bg-ember/10 px-5 py-2 text-[13px] font-semibold text-ember transition-all duration-300 hover:bg-ember hover:text-ink-950"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            Discord
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'}
          className="grid h-10 w-10 place-items-center rounded-lg border border-line text-white lg:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        className={`overflow-hidden border-t border-line bg-ink-950/95 backdrop-blur-xl transition-[max-height,opacity] duration-500 ease-out lg:hidden ${
          open ? 'max-h-[420px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="container-nx flex flex-col gap-1 py-6">
          {links.map((l, i) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              style={{ transitionDelay: open ? `${80 + i * 60}ms` : '0ms' }}
              className={`flex items-center justify-between border-b border-line py-4 font-display text-2xl font-bold tracking-tight transition-all duration-500 ${
                open ? 'translate-x-0 opacity-100' : 'translate-x-6 opacity-0'
              } ${active === l.href ? 'text-ember' : 'text-white'}`}
            >
              {l.label}
              <span className="font-mono text-[10px] text-white/25">0{i + 1}</span>
            </a>
          ))}
          <a
            href={site.discord}
            target="_blank"
            rel="noreferrer"
            onClick={() => setOpen(false)}
            className="btn-primary mt-5 w-full"
          >
            <MessageCircle className="h-4 w-4" />
            Join Discord
          </a>
        </div>
      </div>
    </header>
  );
}
