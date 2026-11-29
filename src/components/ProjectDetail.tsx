import { useEffect } from 'react';
import { X, ArrowLeft, CheckCircle2, Cpu, UserSquare, Info } from 'lucide-react';
import { SmartImage } from '@/components/SmartImage';
import { StatusChip } from '@/components/Projects';
import { roleConcepts, type Project } from '@/content';

export default function ProjectDetail({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  // Lock scroll + close on Escape while open
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  const showRoles = project.id === 'nexor-ui';
  const isLibrary = project.id === 'nexor-ui-library';

  return (
    <div
      className="fixed inset-0 z-[70] bg-ink-950/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={`${project.name} case study`}
      onClick={onClose}
    >
      <div
        className="absolute inset-x-0 bottom-0 top-[52px] overflow-y-auto rounded-t-2xl border-t border-line bg-ink-900 sm:inset-x-6 lg:inset-x-auto lg:left-1/2 lg:w-[min(1080px,100%-3rem)] lg:-translate-x-1/2 lg:rounded-t-none"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-line bg-ink-900/95 px-5 py-4 backdrop-blur sm:px-8">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-mute transition-colors hover:text-ember"
          >
            <ArrowLeft className="h-4 w-4" />
            All projects
          </button>
          <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-white/30">
            Case study — {project.index}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="grid h-9 w-9 place-items-center rounded-full border border-line text-white transition-colors hover:border-ember hover:text-ember"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="px-5 pb-20 sm:px-8 lg:px-12">
          {/* Hero visual */}
          <div className="image-sheen relative mt-8 aspect-[16/8] w-full overflow-hidden rounded-2xl border border-white/[0.09]">
            <SmartImage
              src={project.image}
              alt={`${project.name} — main visual`}
              className="absolute inset-0"
              imgClassName={isLibrary ? '!object-contain bg-[#050505] p-10 sm:p-16' : ''}
              eager
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink-950/85 via-ink-950/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-10">
              <div className="flex flex-wrap items-center gap-4">
                <StatusChip status={project.status} />
                <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-white/50">
                  {project.category}
                </span>
              </div>
              <h2 className="mt-4 font-display text-4xl font-black tracking-tight sm:text-6xl">
                {project.name}
              </h2>
            </div>
          </div>

          {/* Intro */}
          <p className="mt-10 max-w-2xl text-lg leading-[1.8] text-white/85 sm:text-xl">
            {project.description}
          </p>

          {/* Features + meta split */}
          <div className="mt-12 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="glass-panel rounded-2xl p-7 sm:p-9">
              <p className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.25em] text-ember">
                <CheckCircle2 className="h-4 w-4" />
                Features & design direction
              </p>
              <ul className="mt-6 flex flex-col gap-4">
                {project.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm leading-relaxed text-white/80">
                    <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rotate-45 bg-ember" />
                    {f}
                  </li>
                ))}
              </ul>

              {showRoles && (
                <div className="mt-9 border-t border-line pt-7">
                  <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-white/40">
                    Role concepts
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {roleConcepts.map((r) => (
                      <span
                        key={r.name}
                        className="border border-line px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-white/60 transition-colors hover:border-ember/50 hover:text-ember"
                      >
                        {r.name}
                      </span>
                    ))}
                  </div>
                  <p className="mt-4 text-xs leading-relaxed text-white/35">
                    Some features are still under development — the visual concepts above are
                    design direction, not finished functionality.
                  </p>
                </div>
              )}
            </div>

            <div className="flex flex-col gap-6">
              <div className="glass-panel rounded-2xl p-7">
                <p className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.25em] text-ember">
                  <Info className="h-4 w-4" />
                  Highlights
                </p>
                {project.highlights.map((h) => (
                  <p key={h} className="mt-4 text-sm leading-[1.8] text-mute">
                    {h}
                  </p>
                ))}
              </div>
              <div className="glass-panel rounded-2xl p-7">
                <p className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.25em] text-ember">
                  <Cpu className="h-4 w-4" />
                  Technologies
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.technologies.map((t) => (
                    <span key={t} className="bg-white/5 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-white/70">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              <div className="glass-panel rounded-2xl p-7">
                <p className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.25em] text-ember">
                  <UserSquare className="h-4 w-4" />
                  Credits
                </p>
                <p className="mt-4 text-sm leading-relaxed text-white/80">{project.credits}</p>
              </div>
            </div>
          </div>

          {/* Screenshot gallery */}
          <div className="mt-14">
            <p className="section-kicker"><span>Screenshots</span></p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {project.gallery.map((src, i) => (
                <div
                  key={src}
                  className={`image-sheen relative overflow-hidden rounded-xl border border-white/[0.09] ${
                    i === 0 ? 'sm:col-span-2 lg:col-span-2 aspect-[16/8]' : 'aspect-[4/3]'
                  }`}
                >
                  <SmartImage src={src} alt={`${project.name} screenshot ${i + 1}`} className="absolute inset-0" />
                </div>
              ))}
            </div>
            <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.2em] text-white/25">
              {isLibrary ? 'Authentic interface captures from the current prototype.' : 'Additional captures can be added as this project develops.'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
