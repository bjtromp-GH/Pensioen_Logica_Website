import { useEffect, useState } from 'react';
import {
  ArrowRight,
  PlayCircle,
  ShieldCheck,
  Scale,
  Clock,
  ArrowUpRight,
  Pause,
  Play,
} from 'lucide-react';
import { CHANNEL_STATS, type VideoCategory } from '../data/videos';

const ROTATING_PHRASES = ['vitale tijd', 'eerder stoppen', 'deeltijdpensioen', 'heldere keuzes'];

const HERO_SLIDES = [
  {
    src: '/slides/slide-1.jpg',
    alt: 'Een stel bekijkt samen glimlachend hun pensioenoverzicht aan de keukentafel met een laptop en koffie',
  },
  {
    src: '/slides/slide-2.jpg',
    alt: 'Man werkt op zijn laptop aan de houten tafel terwijl zijn partner ontspannen een boek leest op de bank',
  },
  {
    src: '/slides/slide-3.jpg',
    alt: 'Vrouw geniet in een lichtgroen vest van een kop koffie of thee en de ochtendkrant aan tafel',
  },
  {
    src: '/slides/slide-4.jpg',
    alt: 'Man kijkt geconcentreerd naar zijn pensioenoverzichten en laptop aan een lichte keukentafel',
  },
];

interface HeroProps {
  onSelectVideoCategory: (category: VideoCategory) => void;
}

export function Hero({ onSelectVideoCategory }: HeroProps) {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [displayText, setDisplayText] = useState(ROTATING_PHRASES[0]);
  const [isDeleting, setIsDeleting] = useState(false);

  const [slideIndex, setSlideIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  // Rotating typewriter phrase
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setDisplayText(ROTATING_PHRASES[0]);
      return;
    }

    const current = ROTATING_PHRASES[phraseIndex];
    let pauseTimer: number | undefined;
    const stepTimer = window.setTimeout(
      () => {
        if (!isDeleting) {
          if (displayText.length < current.length) {
            setDisplayText(current.slice(0, displayText.length + 1));
          } else {
            pauseTimer = window.setTimeout(() => setIsDeleting(true), 1700);
          }
        } else {
          if (displayText.length > 0) {
            setDisplayText(current.slice(0, displayText.length - 1));
          } else {
            setIsDeleting(false);
            setPhraseIndex((prev) => (prev + 1) % ROTATING_PHRASES.length);
          }
        }
      },
      isDeleting ? 48 : 88
    );

    return () => {
      window.clearTimeout(stepTimer);
      if (pauseTimer !== undefined) window.clearTimeout(pauseTimer);
    };
  }, [displayText, isDeleting, phraseIndex]);

  // Photo slideshow fade rotation
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || isPaused || isHovered) return;

    const timer = window.setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 3200);

    return () => window.clearInterval(timer);
  }, [isPaused, isHovered]);

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#F6F8FC] pt-32 pb-16 sm:pt-36 sm:pb-24 lg:pt-44 lg:pb-28"
    >
      {/* Ambient soft background blobs in official Pensioen Logica brand hues */}
      <div
        className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-[#F8CE31]/22 blur-3xl pl-blob-a"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-1/3 -right-24 h-96 w-96 rounded-full bg-[#01326D]/14 blur-3xl pl-blob-b"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-[#6CA456]/12 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left column on desktop (second on mobile): copy & CTA */}
          <div className="order-2 lg:order-1 lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-lg border border-[#01245A]/15 bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#01245A] shadow-xs">
              <span
                className="inline-block h-2.5 w-2.5 rounded-full bg-[#F8CE31] ring-1 ring-[#01245A]/20"
                aria-hidden="true"
              />
              Eerder stoppen • Deeltijdpensioen • RVU
            </div>

            <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-[#01245A] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
              Euro’s afwegen tegen{' '}
              <span className="block text-[#01245A]">
                <span className="inline-block rounded-lg bg-[#F8CE31] px-2.5 py-0.5 text-[#001635] -skew-x-3 shadow-xs mt-1">
                  <span className="inline-block skew-x-3">{displayText}</span>
                </span>
                <span className="pl-cursor" aria-hidden="true" />
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg font-body">
              Doorwerken tot je AOW voor het maximale pensioenbedrag lijkt financieel de slimste
              keuze, maar wiskunde houdt geen rekening met je gezondheid of energie. Bij{' '}
              <strong className="font-semibold text-[#01245A]">Pensioen Logica</strong> rekenen we
              nuchter door wat je écht wint en inlevert.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#rekenmodel"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#01245A] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#01245A]/25 transition-all hover:bg-[#01326D] hover:-translate-y-0.5"
              >
                Open het rekenmodel
                <ArrowRight className="h-4 w-4 text-[#F8CE31]" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={() => onSelectVideoCategory('Alles')}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#DCE5F2] bg-white px-7 py-3.5 text-sm font-semibold text-[#01245A] transition-colors hover:border-[#01245A] hover:bg-[#F1F5FB] cursor-pointer"
              >
                <PlayCircle className="h-4 w-4 text-[#DE4A45]" aria-hidden="true" />
                Bekijk alle {CHANNEL_STATS.totalVideos} video’s
              </button>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-slate-600">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-[#51863C]" aria-hidden="true" />
                100% lokaal &amp; zonder account
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Scale className="h-4 w-4 text-[#8A6800]" aria-hidden="true" />
                Educatief &amp; onafhankelijk
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-[#01245A]" aria-hidden="true" />
                {CHANNEL_STATS.totalViews}+ weergaven op YouTube
              </span>
            </div>
          </div>

          {/* Right column on desktop (first on mobile): photo fade slideshow + clickable stat tiles */}
          <div className="order-1 lg:order-2 lg:col-span-6">
            <div className="relative mx-auto max-w-xl">
              <div
                className="absolute -inset-2 rounded-xl bg-gradient-to-br from-[#01245A] via-[#01326D] to-[#F8CE31]/65 opacity-18 blur-lg"
                aria-hidden="true"
              />
              <figure
                className="relative overflow-hidden rounded-xl border border-[#DCE5F2] bg-white p-2.5 shadow-2xl shadow-[#01245A]/12"
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
              >
                <div
                  className="relative overflow-hidden rounded-lg bg-[#01245A] aspect-[4/3]"
                  role="region"
                  aria-roledescription="slideshow"
                  aria-label="Sfeerfoto's Pensioen Logica"
                >
                  {HERO_SLIDES.map((slide, idx) => {
                    const active = idx === slideIndex;
                    return (
                      <img
                        key={slide.src}
                        src={slide.src}
                        alt={slide.alt}
                        aria-hidden={!active}
                        loading={idx === 0 ? 'eager' : 'lazy'}
                        className={`absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-700 ease-in-out ${
                          active ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
                        }`}
                      />
                    );
                  })}

                  {/* Subtle bottom gradient for legible controls */}
                  <div
                    className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-16 bg-gradient-to-t from-[#001635]/55 to-transparent"
                    aria-hidden="true"
                  />

                  {/* Slide controls (dots + pause/play) */}
                  <div className="absolute inset-x-3 bottom-3 z-30 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5" role="group" aria-label="Kies foto">
                      {HERO_SLIDES.map((slide, idx) => {
                        const active = idx === slideIndex;
                        return (
                          <button
                            key={slide.src}
                            type="button"
                            onClick={() => setSlideIndex(idx)}
                            aria-label={`Toon foto ${idx + 1} van ${HERO_SLIDES.length}`}
                            aria-pressed={active}
                            className={`h-2.5 rounded-full transition-all cursor-pointer ${
                              active
                                ? 'w-7 bg-[#F8CE31] shadow-sm'
                                : 'w-2.5 bg-white/75 hover:bg-white'
                            }`}
                          />
                        );
                      })}
                    </div>

                    <button
                      type="button"
                      onClick={() => setIsPaused((p) => !p)}
                      aria-label={isPaused ? 'Hervat diavoorstelling' : 'Pauzeer diavoorstelling'}
                      className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#001635]/75 text-white backdrop-blur-sm transition-colors hover:bg-[#F8CE31] hover:text-[#001635] cursor-pointer"
                    >
                      {isPaused ? (
                        <Play className="h-3.5 w-3.5 fill-current ml-0.5" aria-hidden="true" />
                      ) : (
                        <Pause className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                </div>

                <figcaption className="flex flex-col gap-3 px-4 pt-4 pb-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#8A6800]">
                      De kernvraag
                    </p>
                    <p className="text-sm font-semibold text-[#01245A]">
                      Wat op papier het meeste oplevert, is niet altijd de beste keuze.
                    </p>
                  </div>
                  <a
                    href={CHANNEL_STATS.subscribeUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="shrink-0 inline-flex items-center justify-center rounded-lg bg-[#F8CE31] px-3.5 py-1.5 text-xs font-extrabold text-[#001635] shadow-xs transition-colors hover:bg-[#FCDE5D]"
                  >
                    @PensioenLogica
                  </a>
                </figcaption>
              </figure>

              {/* 3 clickable dark blue stat buttons */}
              <div className="relative mt-4 grid grid-cols-3 gap-3 sm:mt-5">
                <button
                  type="button"
                  onClick={() => onSelectVideoCategory('Alles')}
                  className="group flex flex-col items-center justify-center rounded-lg border border-[#01326D] bg-[#01245A] px-3 py-3.5 text-center shadow-md shadow-[#01245A]/20 transition-all hover:-translate-y-0.5 hover:bg-[#01326D] hover:shadow-lg cursor-pointer"
                >
                  <span className="inline-flex items-center gap-1 text-lg font-extrabold text-[#F8CE31] sm:text-xl tabular-nums">
                    {CHANNEL_STATS.regularVideos}
                    <ArrowUpRight
                      className="h-3.5 w-3.5 text-[#F8CE31]/75 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F8CE31]"
                      aria-hidden="true"
                    />
                  </span>
                  <span className="mt-0.5 text-[11px] font-semibold text-white uppercase tracking-wide">
                    Diepgaande video’s
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => onSelectVideoCategory('Shorts')}
                  className="group flex flex-col items-center justify-center rounded-lg border border-[#01326D] bg-[#01245A] px-3 py-3.5 text-center shadow-md shadow-[#01245A]/20 transition-all hover:-translate-y-0.5 hover:bg-[#01326D] hover:shadow-lg cursor-pointer"
                >
                  <span className="inline-flex items-center gap-1 text-lg font-extrabold text-[#F8CE31] sm:text-xl tabular-nums">
                    {CHANNEL_STATS.shortsCount}
                    <ArrowUpRight
                      className="h-3.5 w-3.5 text-[#F8CE31]/75 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F8CE31]"
                      aria-hidden="true"
                    />
                  </span>
                  <span className="mt-0.5 text-[11px] font-semibold text-white uppercase tracking-wide">
                    Snelle Shorts
                  </span>
                </button>

                <a
                  href="#meest-bekeken"
                  className="group flex flex-col items-center justify-center rounded-lg border border-[#01326D] bg-[#01245A] px-3 py-3.5 text-center shadow-md shadow-[#01245A]/20 transition-all hover:-translate-y-0.5 hover:bg-[#01326D] hover:shadow-lg"
                >
                  <span className="inline-flex items-center gap-1 text-lg font-extrabold text-[#F8CE31] sm:text-xl tabular-nums">
                    {CHANNEL_STATS.totalViews}
                    <ArrowUpRight
                      className="h-3.5 w-3.5 text-[#F8CE31]/75 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F8CE31]"
                      aria-hidden="true"
                    />
                  </span>
                  <span className="mt-0.5 text-[11px] font-semibold text-white uppercase tracking-wide">
                    Weergaven
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
