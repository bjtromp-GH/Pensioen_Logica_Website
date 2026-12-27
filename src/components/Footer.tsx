import { ArrowUpRight, PlayCircle } from 'lucide-react';
import { Logo } from './Logo';
import { CHANNEL_STATS } from '../data/videos';

export function Footer() {
  return (
    <footer className="bg-[#001635] text-slate-300">
      {/* Big CTA card above footer links */}
      <div className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-[#012B5B] via-[#01245A] to-[#01326D] border border-white/12 p-8 sm:p-12 lg:p-14 shadow-2xl">
          <div
            className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-[#F8CE31]/22 blur-3xl"
            aria-hidden="true"
          />
          <div className="relative grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <p className="text-xs font-bold uppercase tracking-wider text-[#F8CE31]">
                Blijf scherp op jouw pensioenroute
              </p>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                Geld is de brandstof. <span className="text-[#F8CE31]">Vitale tijd</span> is de
                bestemming.
              </h2>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-200/90 sm:text-base font-body">
                Abonneer je op {CHANNEL_STATS.handle} voor nieuwe berekeningen over eerder
                stoppen, deeltijdpensioen, RVU-regelingen en het nieuwe pensioenstelsel.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:flex-col lg:items-end">
              <a
                href={CHANNEL_STATS.subscribeUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex w-full sm:w-auto lg:w-full items-center justify-center gap-2 rounded-lg bg-[#F8CE31] px-7 py-3.5 text-sm font-extrabold text-[#001635] transition-colors hover:bg-[#FCDE5D]"
              >
                <PlayCircle className="h-4 w-4" aria-hidden="true" />
                Abonneer op YouTube
              </a>
              <a
                href="#rekenmodel"
                className="inline-flex w-full sm:w-auto lg:w-full items-center justify-center rounded-lg border border-white/25 bg-white/8 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/14"
              >
                Terug naar het rekenmodel
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Footer columns */}
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-6">
            <Logo variant="dark" size="md" />
            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-300/80 font-body">
              Nuchtere analyses en scenario’s waarin euro’s worden afgewogen tegen gezonde, vitale
              tijd. Alle inhoud is educatief van aard en vormt geen persoonlijk financieel of
              fiscaal advies.
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">Navigatie</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a href="#rekenmodel" className="text-slate-300/80 hover:text-[#F8CE31]">
                  Scenario-rekenmodel
                </a>
              </li>
              <li>
                <a href="#themas" className="text-slate-300/80 hover:text-[#F8CE31]">
                  Pijlers &amp; thema’s
                </a>
              </li>
              <li>
                <a href="#videos" className="text-slate-300/80 hover:text-[#F8CE31]">
                  Alle video’s ({CHANNEL_STATS.totalVideos})
                </a>
              </li>
              <li>
                <a href="#faq" className="text-slate-300/80 hover:text-[#F8CE31]">
                  Veelgestelde vragen
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">Kanaal</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href={CHANNEL_STATS.channelUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-slate-300/80 hover:text-[#F8CE31]"
                >
                  YouTube {CHANNEL_STATS.handle}
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={CHANNEL_STATS.subscribeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-slate-300/80 hover:text-[#F8CE31]"
                >
                  Abonneren
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a href="#meest-bekeken" className="text-slate-300/80 hover:text-[#F8CE31]">
                  Meest bekeken
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/12 pt-8 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Pensioen Logica. Alle rechten voorbehouden.</p>
          <p>
            YouTube:{' '}
            <a
              href={CHANNEL_STATS.channelUrl}
              target="_blank"
              rel="noreferrer"
              className="text-slate-200 underline decoration-white/30 underline-offset-4 hover:text-[#F8CE31]"
            >
              youtube.com/@PensioenLogica
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
