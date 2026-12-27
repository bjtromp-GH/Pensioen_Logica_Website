import { Clock, SlidersHorizontal, Calculator, Landmark, ArrowUpRight } from 'lucide-react';
import { PILLARS } from '../data/siteContent';
import type { VideoCategory } from '../data/videos';

const ICONS = {
  'eerder-stoppen': Clock,
  deeltijdpensioen: SlidersHorizontal,
  rvu: Landmark,
  'jeroen-rekent': Calculator,
};

const PILLAR_TO_CATEGORY: Record<string, VideoCategory> = {
  'eerder-stoppen': 'Eerder stoppen',
  deeltijdpensioen: 'Eerder stoppen',
  rvu: 'Belasting & Box 3',
  'jeroen-rekent': 'Jeroen Rekent',
};

const ACCENT_STYLES = {
  navy: 'bg-[#F1F5FB] text-[#01245A]',
  vital: 'bg-[#F1F7EE] text-[#3A6829]',
  gold: 'bg-[#FEF3C0] text-[#001635]',
  signal: 'bg-[#FDEEEE] text-[#A52E29]',
};

interface PillarsSectionProps {
  onSelectVideoCategory: (category: VideoCategory) => void;
}

export function PillarsSection({ onSelectVideoCategory }: PillarsSectionProps) {
  return (
    <section
      id="themas"
      className="scroll-mt-28 relative overflow-hidden bg-gradient-to-br from-[#001635] via-[#01245A] to-[#01326D] py-20 sm:py-24 text-white"
    >
      <div
        className="pointer-events-none absolute -top-32 right-0 h-96 w-96 rounded-full bg-[#F8CE31]/14 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 left-0 h-80 w-80 rounded-full bg-[#6CA456]/12 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="inline-flex items-center rounded-lg bg-[#F8CE31] px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider text-[#001635]">
            Vier vaste pijlers
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Nuchtere scenario’s. Geen clichés.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-200/90 sm:text-lg font-body">
            Elke video en berekening draait om één praktische vraag: wat betekent een keuze in je
            portemonnee én in de jaren dat je nog vol energie zit?
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {PILLARS.map((pillar) => {
            const Icon = ICONS[pillar.id as keyof typeof ICONS] ?? Calculator;
            const targetCategory = PILLAR_TO_CATEGORY[pillar.id] ?? 'Alles';
            return (
              <article
                key={pillar.id}
                className="group flex flex-col justify-between rounded-xl bg-white p-8 text-[#001635] shadow-xl transition-transform duration-200 hover:-translate-y-1"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <span
                      className={`inline-flex h-12 w-12 items-center justify-center rounded-lg ${ACCENT_STYLES[pillar.accent]}`}
                      aria-hidden="true"
                    >
                      <Icon className="h-6 w-6" />
                    </span>
                    <span className="rounded-lg bg-[#F1F5FB] px-3 py-1 text-xs font-semibold text-[#01245A]">
                      {pillar.metric}
                    </span>
                  </div>

                  <p className="mt-6 text-xs font-bold uppercase tracking-wider text-[#8A6800]">
                    {pillar.eyebrow}
                  </p>
                  <h3 className="mt-1 text-2xl font-extrabold tracking-tight text-[#01245A]">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base font-body">
                    {pillar.description}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectVideoCategory(targetCategory)}
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-[#01245A] group-hover:text-[#074489] transition-colors w-fit cursor-pointer"
                >
                  Bekijk bijbehorende video’s
                  <ArrowUpRight className="h-4 w-4 text-[#DE4A45]" aria-hidden="true" />
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
