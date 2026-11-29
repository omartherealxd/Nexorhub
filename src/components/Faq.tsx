import { useState } from 'react';
import { Plus } from 'lucide-react';
import { Reveal } from '@/components/Reveal';
import { faqs } from '@/content';

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative border-t border-line bg-ink-900/40 py-24 lg:py-36">
      <div className="container-nx">
        <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          <div>
            <Reveal>
              <p className="section-kicker"><span>06 — FAQ</span></p>
            </Reveal>
            <Reveal delay={100}>
              <h2 className="mt-8 font-display text-5xl font-black leading-[1.02] tracking-tight sm:text-6xl">
                Questions,
                <br />
                <span className="text-ember">answered.</span>
              </h2>
            </Reveal>
            <Reveal delay={200}>
              <p className="mt-7 max-w-sm text-sm leading-[1.8] text-mute">
                The essentials about NexoR and how the brand works. For anything else, the Discord
                community is the place to ask.
              </p>
            </Reveal>
          </div>

          <div>
            {faqs.map((f, i) => {
              const isOpen = open === i;
              return (
                <Reveal key={f.question} delay={i * 80}>
                  <div className="border-t border-line last:border-b">
                    <button
                      type="button"
                      onClick={() => setOpen(isOpen ? null : i)}
                      aria-expanded={isOpen}
                      className="group flex w-full items-center justify-between gap-6 py-7 text-left"
                    >
                      <span className="flex items-baseline gap-5">
                        <span className="font-mono text-[11px] tracking-[0.2em] text-ember/80">
                          0{i + 1}
                        </span>
                        <span
                          className={`font-display text-lg font-bold tracking-tight transition-colors duration-300 group-hover:text-ember sm:text-xl ${
                            isOpen ? 'text-ember' : 'text-white'
                          }`}
                        >
                          {f.question}
                        </span>
                      </span>
                      <Plus
                        className={`h-5 w-5 shrink-0 transition-transform duration-500 ${
                          isOpen ? 'rotate-45 text-ember' : 'text-white/40'
                        }`}
                      />
                    </button>
                    <div className="faq-panel" data-open={isOpen}>
                      <div>
                        <p className="max-w-xl pb-7 pl-10 text-sm leading-[1.8] text-mute sm:pl-12">
                          {f.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
