import { HOW_IT_WORKS } from '../data/siteContent';
import { FEATURED_SPOTLIGHT, getThumbnailUrl } from '../data/videos';
import { Eye, ExternalLink } from 'lucide-react';

export function FocusStatement() {
  return (
    <>
      {/* How it works — 3 steps */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center rounded-lg bg-[#F1F5FB] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#01245A]">
              Zo gebruik je Pensioen Logica
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#01245A] sm:text-4xl">
              In drie stappen van twijfel naar overzicht
            </h2>
          </div>

          <div className="relative mt-14 grid gap-8 md:grid-cols-3">
            <div
              className="pointer-events-none hidden md:block absolute top-8 left-[16%] right-[16%] h-0.5 bg-gradient-to-r from-[#01245A] via-[#F8CE31] to-[#6CA456]"
              aria-hidden="true"
            />

            {HOW_IT_WORKS.map((item) => (
              <div
                key={item.step}
                className="relative flex flex-col items-start rounded-xl border border-[#DCE5F2] bg-[#F6F8FC] p-7 shadow-xs"
              >
                <span className="relative z-10 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-[#01245A] font-mono text-sm font-extrabold text-[#F8CE31] shadow-md">
                  {item.step}
                </span>
                <h3 className="mt-5 text-xl font-bold text-[#01245A]">{item.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600 font-body">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dark statement section */}
      <section className="relative overflow-hidden bg-[#001635] py-20 sm:py-24 text-white">
        <div
          className="pointer-events-none absolute inset-0 opacity-22"
          style={{
            backgroundImage:
              'radial-gradient(circle at 20% 50%, #F8CE31 0%, transparent 38%), radial-gradient(circle at 80% 40%, #01326D 0%, transparent 45%)',
          }}
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#F8CE31]">
            Onze filosofie
          </p>
          <blockquote className="mt-5 text-2xl font-extrabold leading-snug tracking-tight sm:text-4xl lg:text-[2.65rem]">
            “Tijd is het enige middel dat je niet kunt bijverdienen. Wiskunde vertelt je wat iets
            kost in euro’s — logica vertelt je wat het oplevert in{' '}
            <span className="text-[#F8CE31]">gezonde, vitale jaren</span>.”
          </blockquote>
          <p className="mt-6 text-sm font-medium text-slate-300">
            Nuchter doorgerekend voor Nederland
          </p>
        </div>
      </section>

      {/* Real channel highlights */}
      <section id="meest-bekeken" className="scroll-mt-28 bg-white py-20 sm:py-24 border-b border-[#DCE5F2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center rounded-lg bg-[#F8CE31] px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider text-[#001635]">
              Meest bekeken op @PensioenLogica
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#01245A] sm:text-4xl">
              Waar kijkers het vaakst op afstemmen
            </h2>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURED_SPOTLIGHT.map((video) => (
              <a
                key={video.id}
                href={video.url}
                target="_blank"
                rel="noreferrer"
                className="group flex flex-col overflow-hidden rounded-lg border border-[#DCE5F2] bg-[#F6F8FC] transition-all hover:-translate-y-1 hover:border-[#01245A]/50 hover:shadow-lg"
              >
                <div className="relative aspect-video overflow-hidden bg-[#01245A]">
                  <img
                    src={getThumbnailUrl(video.id)}
                    alt={`Thumbnail: ${video.title}`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  {video.highlight && (
                    <span className="absolute top-2.5 left-2.5 rounded-lg bg-[#F8CE31] px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wide text-[#001635]">
                      {video.highlight}
                    </span>
                  )}
                </div>
                <div className="flex flex-1 flex-col justify-between p-4">
                  <h3 className="text-sm font-bold leading-snug text-[#01245A] line-clamp-2 group-hover:text-[#074489]">
                    {video.title}
                  </h3>
                  <div className="mt-3 flex items-center justify-between text-xs text-slate-500">
                    <span className="inline-flex items-center gap-1 tabular-nums">
                      <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                      {video.views}
                    </span>
                    <ExternalLink className="h-3.5 w-3.5 text-[#01245A]/60" aria-hidden="true" />
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
