import { Compass, MessageCircle, ArrowUpRight } from 'lucide-react';
import { heroStats, marqueeWords, site } from '@/content';

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-[72px]">
      {/* Background: grid + orange light */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute inset-0 bg-grid mask-fade-y" />
        <div className="absolute -top-40 left-1/2 h-[560px] w-[820px] -translate-x-1/2 rounded-full bg-ember/12 blur-[140px]" />
        <div className="absolute bottom-0 right-[-10%] h-[320px] w-[420px] rounded-full bg-ember/8 blur-[120px] animate-drift" />
        <div className="absolute left-[8%] top-1/3 h-1.5 w-1.5 rounded-full bg-ember animate-pulse-slow" />
        <div className="absolute right-[14%] top-1/4 h-1 w-1 rounded-full bg-ember/70 animate-pulse-slow" style={{ animationDelay: '2s' }} />
      </div>

      <div className="container-nx relative">
        <div className="grid gap-12 pb-16 pt-16 sm:pt-24 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-8 lg:pb-24 lg:pt-28">
          {/* Copy */}
          <div>
            <p className="entrance section-kicker" style={{ animationDelay: '0.1s', opacity: 0 }}>
              <span>NexoR — {site.domain}</span>
            </p>

            <h1
              className="entrance mt-8 font-display text-[17vw] font-black leading-[0.92] tracking-[-0.03em] sm:text-7xl lg:text-[6.5rem]"
              style={{ animationDelay: '0.25s', opacity: 0 }}
            >
              Nexo<span className="text-ember">R</span>
            </h1>

            <p
              className="entrance mt-6 max-w-xl font-display text-3xl font-bold leading-[1.1] tracking-tight sm:text-4xl lg:text-5xl"
              style={{ animationDelay: '0.4s', opacity: 0 }}
            >
              Beyond the <span className="text-outline">ordinary.</span>
            </p>

            <p
              className="entrance mt-6 max-w-md text-[15px] leading-relaxed text-mute"
              style={{ animationDelay: '0.55s', opacity: 0 }}
            >
              {site.description}
            </p>

            <div
              className="entrance mt-10 flex flex-wrap items-center gap-4"
              style={{ animationDelay: '0.7s', opacity: 0 }}
            >
              <a href="#projects" className="btn-primary">
                <Compass className="h-4 w-4" />
                Explore projects
              </a>
              <a href={site.discord} target="_blank" rel="noreferrer" className="btn-ghost">
                <MessageCircle className="h-4 w-4" />
                Join Discord
              </a>
            </div>

            {/* Stats strip */}
            <dl
              className="entrance mt-14 flex max-w-md divide-x divide-line border-y border-line"
              style={{ animationDelay: '0.85s', opacity: 0 }}
            >
              {heroStats.map((s) => (
                <div key={s.label} className="flex-1 px-5 py-4 first:pl-0">
                  <dt className="order-2 font-mono text-[10px] uppercase tracking-[0.2em] text-white/35">
                    {s.label}
                  </dt>
                  <dd className="order-1 font-display text-2xl font-extrabold text-white">{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Visual centerpiece: layered N mark */}
          <div className="relative hidden lg:block" aria-hidden="true">
            <div className="entrance relative mx-auto aspect-square max-w-[440px]" style={{ animationDelay: '0.5s', opacity: 0 }}>
              <div className="absolute inset-0 rounded-full bg-ember/15 blur-[90px]" />
              <div className="absolute inset-6 rounded-3xl border border-line bg-ink-850/60 backdrop-blur-sm" />
              <div className="absolute inset-6 overflow-hidden rounded-3xl">
                <div className="absolute inset-0 bg-grid opacity-70" />
                <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-ember/25 blur-[70px]" />
                <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between border-t border-line pt-4">
                  <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-white/40">Creative brand</span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-ember">EST. 2026</span>
                </div>
              </div>
              {/* Orbiting frame */}
              <div className="absolute -inset-4 animate-[spin_28s_linear_infinite] rounded-full border border-dashed border-white/10" />
              <div className="absolute -inset-4 rounded-full border-t-2 border-ember/50 animate-[spin_28s_linear_infinite_reverse]" />
              {/* Center mark */}
              <div className="absolute inset-0 grid place-items-center">
                <svg width="150" height="150" viewBox="0 0 32 32" className="drop-shadow-[0_0_30px_rgba(255,106,0,0.45)]">
                  <path
                    d="M9 23V9l14 14V9"
                    fill="none"
                    stroke="#FF6A00"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Marquee divider */}
      <div className="relative border-y border-line bg-ink-900/60 py-5" aria-hidden="true">
        <div className="marquee-paused flex overflow-hidden">
          <div className="animate-marquee flex shrink-0 items-center gap-10 pr-10">
            {[...marqueeWords, ...marqueeWords].map((w, i) => (
              <span key={i} className="flex items-center gap-10 whitespace-nowrap">
                <span className="font-display text-sm font-bold uppercase tracking-[0.3em] text-white/45">{w}</span>
                <span className="h-1.5 w-1.5 rotate-45 bg-ember/70" />
              </span>
            ))}
          </div>
          <div className="animate-marquee flex shrink-0 items-center gap-10 pr-10" aria-hidden="true">
            {[...marqueeWords, ...marqueeWords].map((w, i) => (
              <span key={i} className="flex items-center gap-10 whitespace-nowrap">
                <span className="font-display text-sm font-bold uppercase tracking-[0.3em] text-white/45">{w}</span>
                <span className="h-1.5 w-1.5 rotate-45 bg-ember/70" />
              </span>
            ))}
          </div>
        </div>
      </div>

      <a
        href="#about"
        className="absolute bottom-24 right-6 hidden items-center gap-2 font-mono text-[10px] uppercase tracking-[0.25em] text-white/30 transition-colors hover:text-ember lg:flex"
        aria-label="Scroll to about section"
      >
        Scroll
        <ArrowUpRight className="h-3.5 w-3.5 rotate-90" />
      </a>
    </section>
  );
}
