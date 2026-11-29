import { ArrowDownRight, Compass, MessageCircle, MoveUpRight } from 'lucide-react';
import { heroStats, marqueeWords, site } from '@/content';
import { SmartImage } from '@/components/SmartImage';

const libraryIcon = '/assets/projects/nexor-ui-library/icon/icon.jpg';
const libraryPreview = '/assets/projects/nexor-ui-library/screenshots/shot-01.jpg';

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden border-b border-line pt-[72px]">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute inset-0 bg-grid mask-fade-y" />
        <div className="absolute -left-24 top-[-14rem] h-[38rem] w-[38rem] rounded-full bg-ember/10 blur-[140px]" />
        <div className="absolute right-[-14rem] top-1/4 h-[34rem] w-[34rem] rounded-full bg-ember/10 blur-[150px] animate-drift" />
        <div className="absolute inset-x-0 top-24 h-px bg-gradient-to-r from-transparent via-ember/30 to-transparent" />
        <span className="absolute left-[8%] top-1/3 h-1.5 w-1.5 rounded-full bg-ember animate-pulse-slow" />
        <span className="absolute right-[14%] top-1/4 h-1 w-1 rounded-full bg-ember/70 animate-pulse-slow" style={{ animationDelay: '2s' }} />
      </div>

      <div className="container-nx relative">
        <div className="grid gap-14 pb-16 pt-16 sm:pt-24 lg:grid-cols-[1.02fr_0.98fr] lg:items-center lg:gap-12 lg:pb-24 lg:pt-28">
          <div>
            <p className="entrance inline-flex items-center gap-3 rounded-full border border-ember/25 bg-ember/[0.06] px-4 py-2 font-mono text-[10px] font-medium uppercase tracking-[0.25em] text-ember" style={{ animationDelay: '0.1s', opacity: 0 }}>
              <span className="h-1.5 w-1.5 rounded-full bg-ember shadow-[0_0_12px_rgba(255,106,0,0.8)]" />
              Independent creative brand
            </p>

            <h1 className="entrance mt-8 max-w-3xl font-display text-[18vw] font-black leading-[0.84] tracking-[-0.075em] sm:text-8xl lg:text-[8.7rem]" style={{ animationDelay: '0.24s', opacity: 0 }}>
              Nexo<span className="text-ember">R</span>
            </h1>

            <p className="entrance mt-8 max-w-2xl font-display text-3xl font-bold leading-[1.08] tracking-tight sm:text-4xl lg:text-[3.2rem]" style={{ animationDelay: '0.4s', opacity: 0 }}>
              Beyond the <span className="text-outline">ordinary.</span>
            </p>

            <p className="entrance mt-6 max-w-lg text-[15px] leading-[1.8] text-mute" style={{ animationDelay: '0.54s', opacity: 0 }}>
              {site.description} Explore original interfaces, tools and experiments built with a distinct NexoR point of view.
            </p>

            <div className="entrance mt-9 flex flex-wrap items-center gap-3" style={{ animationDelay: '0.68s', opacity: 0 }}>
              <a href="#projects" className="btn-primary">
                <Compass className="h-4 w-4" />
                Explore projects
              </a>
              <a href={site.discord} target="_blank" rel="noreferrer" className="btn-ghost">
                <MessageCircle className="h-4 w-4" />
                Join Discord
              </a>
            </div>

            <dl className="entrance mt-12 grid max-w-xl grid-cols-3 border-y border-line" style={{ animationDelay: '0.82s', opacity: 0 }}>
              {heroStats.map((stat) => (
                <div key={stat.label} className="border-r border-line px-4 py-4 first:pl-0 last:border-r-0 sm:px-6">
                  <dd className="font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl">{stat.value}</dd>
                  <dt className="mt-1 font-mono text-[9px] uppercase tracking-[0.18em] text-white/35 sm:text-[10px]">{stat.label}</dt>
                </div>
              ))}
            </dl>
          </div>

          <div className="entrance relative mx-auto w-full max-w-[530px]" style={{ animationDelay: '0.48s', opacity: 0 }}>
            <div className="absolute -inset-8 rounded-full bg-ember/10 blur-[90px]" aria-hidden="true" />
            <div className="glass-panel relative overflow-hidden rounded-[2rem] p-3 sm:p-4">
              <div className="relative aspect-[0.9] overflow-hidden rounded-[1.45rem] border border-white/10 bg-ink-950">
                <SmartImage src={libraryPreview} alt="NexoR UI Library interface preview" className="absolute inset-0 h-full w-full" imgClassName="opacity-80 transition-transform duration-700 hover:scale-105" eager />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/10 to-ink-950/10" />
                <div className="absolute inset-0 soft-grid opacity-20" />
                <div className="absolute left-5 right-5 top-5 flex items-center justify-between">
                  <span className="rounded-full border border-white/15 bg-ink-950/65 px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.2em] text-white/60 backdrop-blur">Featured project</span>
                  <span className="font-mono text-[10px] tracking-[0.2em] text-ember">02 / 02</span>
                </div>
                <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-ember">Roblox UI development</p>
                    <p className="mt-2 font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl">NexoR UI Library</p>
                  </div>
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/20 bg-ink-950/70 text-white backdrop-blur">
                    <MoveUpRight className="h-4 w-4" />
                  </span>
                </div>
              </div>
              <div className="flex items-center justify-between px-2 pb-1 pt-4 sm:px-3">
                <div className="flex items-center gap-3">
                  <div className="h-9 w-9 overflow-hidden rounded-lg border border-ember/30 bg-ink-950">
                    <img src={libraryIcon} alt="NexoR UI Library official icon" className="h-full w-full object-cover" />
                  </div>
                  <div>
                    <p className="font-display text-sm font-bold">NexoR / 2026</p>
                    <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-white/35">Visual system in progress</p>
                  </div>
                </div>
                <ArrowDownRight className="h-4 w-4 text-ember" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="relative border-t border-line bg-ink-900/50 py-5" aria-hidden="true">
        <div className="marquee-paused flex overflow-hidden">
          <div className="animate-marquee flex shrink-0 items-center gap-10 pr-10">
            {[...marqueeWords, ...marqueeWords].map((word, index) => (
              <span key={index} className="flex items-center gap-10 whitespace-nowrap">
                <span className="font-display text-sm font-bold uppercase tracking-[0.3em] text-white/40">{word}</span>
                <span className="h-1.5 w-1.5 rotate-45 bg-ember/70" />
              </span>
            ))}
          </div>
          <div className="animate-marquee flex shrink-0 items-center gap-10 pr-10" aria-hidden="true">
            {[...marqueeWords, ...marqueeWords].map((word, index) => (
              <span key={index} className="flex items-center gap-10 whitespace-nowrap">
                <span className="font-display text-sm font-bold uppercase tracking-[0.3em] text-white/40">{word}</span>
                <span className="h-1.5 w-1.5 rotate-45 bg-ember/70" />
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
