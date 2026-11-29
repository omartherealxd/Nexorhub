import { Compass, Layers, Sparkles, ArrowUpRight } from 'lucide-react';
import { Reveal } from '@/components/Reveal';
import { site } from '@/content';

const pillars = [
  { icon: Sparkles, number: '01', title: 'Creative direction', text: 'Ideas become experiments, then sharper ideas — always with a point of view.' },
  { icon: Layers, number: '02', title: 'Interfaces & systems', text: 'Digital products, Roblox interfaces and visual systems built to feel considered.' },
  { icon: Compass, number: '03', title: 'Independent by design', text: 'A focused creative space where curiosity can turn into something real.' },
];

export default function About() {
  return (
    <section id="about" className="relative py-24 lg:py-36">
      <div className="container-nx">
        <div className="grid gap-14 lg:grid-cols-[0.82fr_1.18fr] lg:gap-20">
          <div>
            <Reveal><p className="section-kicker"><span>01 — About NexoR</span></p></Reveal>
            <Reveal delay={100}>
              <h2 className="mt-8 max-w-xl font-display text-5xl font-black leading-[0.98] tracking-tight sm:text-6xl lg:text-[4.7rem]">
                More than
                <br />
                a <span className="text-ember">name.</span>
              </h2>
            </Reveal>
            <Reveal delay={200}>
              <p className="mt-8 max-w-md text-[15px] leading-[1.85] text-mute">
                NexoR is an independent creative brand focused on building original digital experiences, developing interfaces and transforming ideas into projects.
              </p>
            </Reveal>
            <Reveal delay={280}>
              <div className="mt-10 flex items-center gap-4 border-t border-line pt-5">
                <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-ember">Founded by {site.founder}</span>
                <ArrowUpRight className="h-4 w-4 text-ember" />
              </div>
            </Reveal>
            <Reveal delay={360}>
              <p className="text-outline mt-12 hidden select-none font-display text-[7rem] font-black leading-none tracking-[-0.07em] lg:block" aria-hidden="true">
                NEX<span className="text-ember" style={{ WebkitTextStroke: '0' }}>O</span>R
              </p>
            </Reveal>
          </div>

          <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
            {pillars.map((pillar, index) => (
              <Reveal key={pillar.title} delay={index * 100}>
                <article className="glass-panel group relative overflow-hidden rounded-2xl p-6 transition-all duration-500 hover:-translate-y-1 hover:border-ember/35 hover:bg-white/[0.055] sm:p-7 lg:p-8">
                  <div className="absolute right-0 top-0 h-24 w-24 rounded-full bg-ember/10 blur-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  <div className="relative flex items-start justify-between gap-5">
                    <span className="grid h-11 w-11 place-items-center rounded-xl border border-ember/25 bg-ember/[0.08] text-ember">
                      <pillar.icon className="h-5 w-5" />
                    </span>
                    <span className="font-mono text-[10px] tracking-[0.25em] text-white/25">{pillar.number}</span>
                  </div>
                  <h3 className="relative mt-8 font-display text-xl font-bold tracking-tight sm:text-2xl">{pillar.title}</h3>
                  <p className="relative mt-3 max-w-lg text-sm leading-[1.8] text-mute">{pillar.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
