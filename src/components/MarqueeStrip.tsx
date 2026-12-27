import { useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { MARQUEE_ROW_ONE, MARQUEE_ROW_TWO } from '../data/siteContent';

export function MarqueeStrip() {
  const [paused, setPaused] = useState(false);

  return (
    <section
      aria-label="Kernonderwerpen van Pensioen Logica"
      className={`marquee-wrapper bg-[#F1F5FB] py-10 border-y border-[#DCE5F2] ${
        paused ? 'marquee-paused' : ''
      }`}
    >
      {/* Content-width container: exact even breed als de rest van de website */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-5 flex items-center justify-between gap-4">
          <p className="text-xs font-bold uppercase tracking-wider text-[#01245A]/75">
            Wat we nuchter doorrekenen
          </p>
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#01245A]/20 bg-white px-3 py-1 text-xs font-semibold text-[#01245A] transition-colors hover:border-[#01245A]"
          >
            {paused ? (
              <>
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
                Hervat ticker
              </>
            ) : (
              <>
                <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                Pauzeer ticker
              </>
            )}
          </button>
        </div>

        <div className="space-y-3 overflow-hidden rounded-lg marquee-edge-fade py-1">
          {/* Row 1 */}
          <div className="overflow-hidden">
            <div className="marquee-track marquee-left">
              {[...MARQUEE_ROW_ONE, ...MARQUEE_ROW_ONE].map((item, idx) => (
                <span
                  key={`r1-${idx}`}
                  className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-[#DCE5F2] bg-white px-5 py-2.5 text-sm font-semibold text-[#01245A] shadow-xs"
                >
                  <span className="h-2.5 w-2.5 rounded-full bg-[#F8CE31] ring-1 ring-[#01245A]/15" aria-hidden="true" />
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* Row 2 */}
          <div className="overflow-hidden">
            <div className="marquee-track marquee-right">
              {[...MARQUEE_ROW_TWO, ...MARQUEE_ROW_TWO].map((item, idx) => (
                <span
                  key={`r2-${idx}`}
                  className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-[#01326D] bg-[#01245A] px-5 py-2.5 text-sm font-semibold text-white shadow-xs"
                >
                  <span className="h-2.5 w-2.5 rounded-full bg-[#6CA456]" aria-hidden="true" />
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
