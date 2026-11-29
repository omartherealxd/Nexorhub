import { ArrowRight, ArrowUpRight, Images } from 'lucide-react';
import { Reveal } from '@/components/Reveal';
import { SmartImage } from '@/components/SmartImage';
import { projects, projectStatuses, type Project } from '@/content';

export function StatusChip({ status }: { status: Project['status'] }) {
  const tone =
    status === 'Available'
      ? 'border-emerald-400/30 text-emerald-300 bg-emerald-400/5'
      : status === 'In Development'
        ? 'border-ember/40 text-ember bg-ember/5'
        : status === 'Prototype'
          ? 'border-sky-400/30 text-sky-300 bg-sky-400/5'
          : 'border-white/20 text-white/60 bg-white/5';

  return (
    <span className={`status-chip ${tone}`}>
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {status}
    </span>
  );
}

export default function Projects({ onOpen }: { onOpen: (project: Project) => void }) {
  return (
    <section id="projects" className="relative border-t border-line py-24 lg:py-36">
      <div className="container-nx">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div>
            <Reveal><p className="section-kicker"><span>02 — Selected work</span></p></Reveal>
            <Reveal delay={100}>
              <h2 className="mt-8 max-w-2xl font-display text-5xl font-black leading-[0.98] tracking-tight sm:text-6xl lg:text-[4.7rem]">
                Built to be
                <br />
                <span className="text-ember">remembered.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={200} className="max-w-sm">
            <p className="text-sm leading-[1.8] text-mute">
              A closer look at the digital projects shaping the NexoR visual system. Open a project for its complete case study and authentic captures.
            </p>
            <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.22em] text-white/30">
              {projects.length.toString().padStart(2, '0')} projects · {projectStatuses.length} tracked statuses
            </p>
          </Reveal>
        </div>

        <div className="mt-14 flex flex-col gap-5 lg:mt-16 lg:gap-7">
          {projects.map((project, index) => {
            const flipped = index % 2 === 1;
            const isLibrary = project.id === 'nexor-ui-library';
            return (
              <Reveal key={project.id}>
                <article className={`group grid overflow-hidden rounded-2xl border border-white/[0.09] bg-white/[0.025] shadow-[0_24px_80px_rgba(0,0,0,0.18)] transition-all duration-500 hover:border-ember/30 hover:bg-white/[0.04] lg:grid-cols-2 ${flipped ? 'lg:[&>*:first-child]:order-2' : ''}`}>
                  <button
                    type="button"
                    onClick={() => onOpen(project)}
                    className="image-sheen relative block min-h-[290px] w-full cursor-pointer overflow-hidden text-left sm:min-h-[380px] lg:min-h-[470px]"
                    aria-label={`Open ${project.name} case study`}
                  >
                    <SmartImage
                      src={project.image}
                      alt={`${project.name} — main visual`}
                      className="absolute inset-0 h-full w-full"
                      imgClassName={`${isLibrary ? '!object-contain bg-[#050505] p-8 sm:p-14' : ''} transition-transform duration-700 ease-out group-hover:scale-[1.035]`}
                      eager={index === 0}
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-950/85 via-transparent to-ink-950/10" />
                    <div className="pointer-events-none absolute left-5 right-5 top-5 flex items-center justify-between">
                      <span className="font-mono text-[10px] tracking-[0.25em] text-ember">PROJECT {project.index}</span>
                      {isLibrary && <span className="rounded-full border border-white/15 bg-ink-950/55 px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.18em] text-white/65 backdrop-blur">Official icon</span>}
                    </div>
                    {isLibrary && (
                      <div className="pointer-events-none absolute bottom-5 left-5 flex items-center gap-2">
                        {project.gallery.slice(0, 3).map((src) => (
                          <span key={src} className="h-11 w-16 overflow-hidden rounded-lg border border-white/20 bg-ink-950/80 shadow-lg backdrop-blur sm:h-14 sm:w-20">
                            <SmartImage src={src} alt="NexoR UI Library screenshot preview" className="h-full w-full" imgClassName="object-cover" />
                          </span>
                        ))}
                        <span className="grid h-11 w-11 place-items-center rounded-lg border border-white/15 bg-ink-950/75 text-white/70 backdrop-blur sm:h-14 sm:w-14">
                          <Images className="h-4 w-4" />
                        </span>
                      </div>
                    )}
                    <span className="absolute bottom-5 right-5 grid h-11 w-11 place-items-center rounded-full border border-white/20 bg-ink-950/65 text-white opacity-0 backdrop-blur transition-all duration-500 group-hover:opacity-100">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </button>

                  <div className="flex flex-col justify-between gap-10 p-7 sm:p-10 lg:p-12">
                    <div>
                      <div className="flex flex-wrap items-center gap-4">
                        <StatusChip status={project.status} />
                        <span className="font-mono text-[10px] uppercase tracking-[0.23em] text-white/35">{project.category}</span>
                      </div>
                      <h3 className="mt-6 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">{project.name}</h3>
                      <p className="mt-5 max-w-md text-sm leading-[1.85] text-mute">{project.description}</p>
                      <ul className="mt-7 flex flex-wrap gap-2">
                        {project.features.slice(0, 3).map((feature) => (
                          <li key={feature} className="rounded-full border border-line bg-white/[0.025] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-white/55 transition-colors hover:border-ember/35 hover:text-ember">
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
                      <span className="font-mono text-[10px] uppercase tracking-[0.23em] text-white/30">{project.technologies.join(' · ')}</span>
                      <button type="button" onClick={() => onOpen(project)} className="inline-flex items-center gap-2 font-display text-[13px] font-bold uppercase tracking-[0.14em] text-ember transition-colors hover:text-ember-glow">
                        View case study
                        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                      </button>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
