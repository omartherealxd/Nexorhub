import { ArrowUpRight, FolderGit2, Sparkles } from 'lucide-react';
import { Reveal } from '@/components/Reveal';
import { SmartImage } from '@/components/SmartImage';
import { developers } from '@/content';

export default function Developers() {
  return (
    <section id="developers" className="relative border-t border-line bg-ink-900/40 py-24 lg:py-36">
      <div className="container-nx">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div>
            <Reveal><p className="section-kicker"><span>03 — The creator</span></p></Reveal>
            <Reveal delay={100}>
              <h2 className="mt-8 max-w-2xl font-display text-5xl font-black leading-[0.98] tracking-tight sm:text-6xl lg:text-[4.7rem]">
                One mind.
                <br />
                Many <span className="text-ember">directions.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={200} className="max-w-sm">
            <p className="text-sm leading-[1.8] text-mute">NexoR stays intentionally focused. The work, the experiments and the visual language begin here.</p>
          </Reveal>
        </div>

        <div className="mt-14 flex flex-col gap-8 lg:mt-16">
          {developers.map((developer) => (
            <Reveal key={developer.id} direction="left">
              <article className="glass-panel group grid overflow-hidden rounded-2xl lg:grid-cols-[0.44fr_1fr]">
                <div className="image-sheen relative min-h-[340px] overflow-hidden bg-ink-850 lg:min-h-[500px]">
                  <SmartImage src={developer.image} alt={`${developer.name} — profile`} className="absolute inset-0 h-full w-full" imgClassName="transition-transform duration-700 group-hover:scale-[1.03]" />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-950/80 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-ink-850/60" />
                  <div className="absolute left-5 right-5 top-5 flex items-center justify-between">
                    <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-ember">Profile / 01</span>
                    <Sparkles className="h-4 w-4 text-ember" />
                  </div>
                </div>

                <div className="flex flex-col justify-between gap-10 p-7 sm:p-10 lg:p-14">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-ember">{developer.position}</p>
                    <h3 className="mt-4 font-display text-4xl font-black tracking-tight sm:text-6xl">{developer.name}</h3>
                    <p className="mt-6 max-w-lg text-[15px] leading-[1.85] text-mute">{developer.description}</p>

                    <div className="mt-10 border-t border-line pt-7">
                      <p className="flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.25em] text-white/35">
                        <FolderGit2 className="h-3.5 w-3.5 text-ember" />
                        Selected projects
                      </p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {developer.selectedProjects.map((project) => (
                          <span key={project} className="rounded-full border border-line bg-white/[0.025] px-4 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-white/65 transition-colors hover:border-ember/50 hover:text-ember">{project}</span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 border-t border-line pt-7">
                    {developer.socials.map((social) => (
                      <a key={social.label} href={social.url} target="_blank" rel="noreferrer" className="btn-ghost !px-6 !py-2.5 text-xs">
                        {social.label}
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    ))}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
