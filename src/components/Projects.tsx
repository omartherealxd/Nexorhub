import { ArrowUpRight, ArrowRight } from 'lucide-react';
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

export default function Projects({ onOpen }: { onOpen: (p: Project) => void }) {
  return (
    <section id="projects" className="relative py-24 lg:py-36">
      <div className="container-nx">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div>
            <Reveal>
              <p className="section-kicker"><span>02 — Projects</span></p>
            </Reveal>
            <Reveal delay={100}>
              <h2 className="mt-8 max-w-xl font-display text-5xl font-black leading-[1.02] tracking-tight sm:text-6xl">
                Work in
                <br />
                <span className="text-ember">progress.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={200} className="max-w-sm">
            <p className="text-sm leading-[1.8] text-mute">
              Each project is a case study of its own — presented with its status, features and
              visual direction. Select a project to see the full presentation.
            </p>
            <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.25em] text-white/30">
              Statuses: {projectStatuses.join(' · ')}
            </p>
          </Reveal>
        </div>

        <div className="mt-16 flex flex-col gap-6 lg:gap-8">
          {projects.map((p, i) => {
            const flipped = i % 2 === 1;
            return (
              <Reveal key={p.id}>
                <article
                  className={`group grid overflow-hidden border border-line bg-ink-850 transition-colors duration-500 hover:border-ember/30 lg:grid-cols-2 ${
                    flipped ? 'lg:[&>*:first-child]:order-2' : ''
                  }`}
                >
                  {/* Visual */}
                  <button
                    type="button"
                    onClick={() => onOpen(p)}
                    className="relative block min-h-[260px] w-full cursor-pointer text-left sm:min-h-[340px] lg:min-h-[420px]"
                    aria-label={`Open ${p.name} case study`}
                  >
                    <SmartImage
                      src={p.image}
                      alt={`${p.name} — main visual`}
                      className="absolute inset-0 h-full w-full"
                      imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      eager={i === 0}
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-950/70 via-transparent to-transparent" />
                    <span className="absolute left-5 top-5 font-mono text-[11px] tracking-[0.25em] text-ember">
                      PROJECT {p.index}
                    </span>
                    <span className="absolute bottom-5 right-5 grid h-11 w-11 place-items-center rounded-full border border-white/20 bg-ink-950/60 text-white opacity-0 backdrop-blur transition-all duration-500 group-hover:opacity-100">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </button>

                  {/* Copy */}
                  <div className="flex flex-col justify-between gap-10 p-7 sm:p-10 lg:p-12">
                    <div>
                      <div className="flex flex-wrap items-center gap-4">
                        <StatusChip status={p.status} />
                        <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-white/35">
                          {p.category}
                        </span>
                      </div>
                      <h3 className="mt-6 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
                        {p.name}
                      </h3>
                      <p className="mt-5 max-w-md text-sm leading-[1.8] text-mute">{p.description}</p>

                      <ul className="mt-7 flex flex-wrap gap-2">
                        {p.features.slice(0, 3).map((f) => (
                          <li
                            key={f}
                            className="border border-line px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.15em] text-white/50"
                          >
                            {f}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex items-center justify-between border-t border-line pt-6">
                      <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-white/30">
                        {p.technologies.join(' · ')}
                      </span>
                      <button
                        type="button"
                        onClick={() => onOpen(p)}
                        className="inline-flex items-center gap-2 font-display text-[13px] font-bold uppercase tracking-[0.15em] text-ember transition-colors hover:text-ember-glow"
                      >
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
