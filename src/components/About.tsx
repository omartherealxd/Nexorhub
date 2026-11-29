import { Sparkles, Layers, Compass } from 'lucide-react';
import { Reveal } from '@/components/Reveal';
import { site } from '@/content';

const pillars = [
  {
    icon: Sparkles,
    title: 'Creativity',
    text: 'Every project starts as an experiment — an idea pushed until it becomes something worth showing.',
  },
  {
    icon: Layers,
    title: 'Design & development',
    text: 'Interfaces, scripts and visual systems built with the same obsession for detail and consistency.',
  },
  {
    icon: Compass,
    title: 'Purpose',
    text: 'NexoR exists to turn curiosity into original digital experiences under one recognizable identity.',
  },
];

export default function About() {
  return (
    <section id="about" className="relative py-24 lg:py-36">
      <div className="container-nx">
        <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          {/* Editorial left column */}
          <div>
            <Reveal>
              <p className="section-kicker"><span>01 — About</span></p>
            </Reveal>
            <Reveal delay={100}>
              <h2 className="mt-8 font-display text-5xl font-black leading-[1.02] tracking-tight sm:text-6xl">
                More than
                <br />
                a <span className="text-ember">name.</span>
              </h2>
            </Reveal>
            <Reveal delay={200}>
              <p className="mt-8 max-w-md text-[15px] leading-[1.8] text-mute">
                NexoR is an independent creative brand focused on building original digital
                experiences, developing interfaces and transforming ideas into projects.
              </p>
            </Reveal>
            <Reveal delay={280}>
              <p className="mt-5 max-w-md text-[15px] leading-[1.8] text-mute">
                The brand brings together creativity, experimentation, design and development —
                a single place where concepts grow into polished work carrying the NexoR identity.
              </p>
            </Reveal>
            <Reveal delay={360}>
              {/* Oversized decorative wordmark */}
              <p className="text-outline mt-12 hidden select-none font-display text-[7rem] font-black leading-none tracking-tight lg:block" aria-hidden="true">
                NEX<span className="text-ember" style={{ WebkitTextStroke: '0' }}>O</span>R
              </p>
            </Reveal>
          </div>

          {/* Pillars — stacked editorial rows, not a card grid */}
          <div className="flex flex-col justify-center">
            {pillars.map((p, i) => (
              <Reveal key={p.title} delay={i * 120}>
                <article className="group flex gap-6 border-t border-line py-10 transition-colors duration-500 last:border-b hover:bg-white/[0.015] sm:gap-8">
                  <span className="font-mono text-[11px] tracking-[0.2em] text-ember/80">
                    0{i + 1}
                  </span>
                  <div>
                    <p className="flex items-center gap-3 font-display text-xl font-bold tracking-tight sm:text-2xl">
                      {p.title}
                      <p.icon
                        className="h-4 w-4 text-ember opacity-0 transition-all duration-500 group-hover:translate-x-1 group-hover:opacity-100"
                      />
                    </p>
                    <p className="mt-3 max-w-lg text-sm leading-[1.8] text-mute">{p.text}</p>
                  </div>
                </article>
              </Reveal>
            ))}

            <Reveal delay={400}>
              <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.25em] text-white/30">
                Founded by <span className="text-ember">{site.founder}</span> · {site.year}
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
