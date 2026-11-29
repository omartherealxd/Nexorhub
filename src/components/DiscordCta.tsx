import { MessageCircle, ArrowRight } from 'lucide-react';
import { Reveal } from '@/components/Reveal';
import { site } from '@/content';

export default function DiscordCta() {
  return (
    <section id="discord" className="relative overflow-hidden border-t border-line py-24 lg:py-36">
      {/* Orange atmosphere, kept subtle */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute left-1/2 top-1/2 h-[420px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-ember/10 blur-[130px]" />
        <div className="absolute inset-0 bg-grid mask-fade-y opacity-60" />
      </div>

      <div className="container-nx relative">
        <div className="glass-panel mx-auto max-w-5xl rounded-[2rem] px-6 py-16 text-center sm:px-12 lg:px-20 lg:py-24">
        <Reveal>
          <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-ember">
            05 — Community
          </p>
        </Reveal>
        <Reveal delay={120}>
          <h2 className="mx-auto mt-8 max-w-3xl font-display text-5xl font-black leading-[1.02] tracking-tight sm:text-7xl">
            Be part of <span className="text-ember">NexoR.</span>
          </h2>
        </Reveal>
        <Reveal delay={240}>
          <p className="mx-auto mt-7 max-w-md text-[15px] leading-[1.8] text-mute">
            Discover projects, follow development and connect with the NexoR community.
          </p>
        </Reveal>
        <Reveal delay={360}>
          <div className="mt-11 flex justify-center">
            <a href={site.discord} target="_blank" rel="noreferrer" className="btn-primary !px-10 !py-4 text-base">
              <MessageCircle className="h-5 w-5" />
              Join Discord
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </Reveal>
        <Reveal delay={440}>
            <p className="mt-8 font-mono text-[10px] uppercase tracking-[0.25em] text-white/30">
              discord.gg/wEwvf45DXH
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
