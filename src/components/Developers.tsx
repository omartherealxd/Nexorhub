import { ArrowUpRight, FolderGit2 } from 'lucide-react';
import { Reveal } from '@/components/Reveal';
import { SmartImage } from '@/components/SmartImage';
import { developers } from '@/content';

export default function Developers() {
  return (
    <section id="developers" className="relative border-t border-line bg-ink-900/40 py-24 lg:py-36">
      <div className="container-nx">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div>
            <Reveal>
              <p className="section-kicker"><span>03 — Developers</span></p>
            </Reveal>
            <Reveal delay={100}>
              <h2 className="mt-8 font-display text-5xl font-black leading-[1.02] tracking-tight sm:text-6xl">
                The people
                <br />
                behind the <span className="text-ember">work.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={200} className="max-w-sm">
            <p className="text-sm leading-[1.8] text-mute">
              NexoR is built by its own developers. New members of the team will appear here as
              they join.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 flex flex-col gap-8">
          {developers.map((dev) => (
            <Reveal key={dev.id} direction="left">
              <article className="group grid overflow-hidden border border-line bg-ink-850 lg:grid-cols-[0.42fr_1fr]">
                {/* Portrait */}
                <div className="relative min-h-[340px] lg:min-h-[480px]">
                  <SmartImage
                    src={dev.image}
                    alt={`${dev.name} — profile`}
                    className="absolute inset-0 h-full w-full"
                    imgClassName="transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-950/80 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-ink-850/60" />
                  <span className="absolute left-5 top-5 font-mono text-[10px] uppercase tracking-[0.25em] text-ember">
                    Profile
                  </span>
                </div>

                {/* Details */}
                <div className="flex flex-col justify-between gap-10 p-7 sm:p-10 lg:p-14">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-ember">
                      {dev.position}
                    </p>
                    <h3 className="mt-4 font-display text-4xl font-black tracking-tight sm:text-5xl">
                      {dev.name}
                    </h3>
                    <p className="mt-6 max-w-lg text-[15px] leading-[1.8] text-mute">
                      {dev.description}
                    </p>

                    <div className="mt-9">
                      <p className="flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.25em] text-white/35">
                        <FolderGit2 className="h-3.5 w-3.5 text-ember" />
                        Selected projects
                      </p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {dev.selectedProjects.map((name) => (
                          <span
                            key={name}
                            className="border border-line px-4 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-white/65 transition-colors hover:border-ember/50 hover:text-ember"
                          >
                            {name}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 border-t border-line pt-7">
                    {dev.socials.map((s) => (
                      <a
                        key={s.label}
                        href={s.url}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-ghost !px-6 !py-2.5 text-xs"
                      >
                        {s.label}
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
