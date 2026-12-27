import { useState, useEffect } from 'react';
import { Menu, X, PlayCircle } from 'lucide-react';
import { Logo } from './Logo';
import { CHANNEL_STATS } from '../data/videos';

const NAV_LINKS = [
  { href: '#rekenmodel', label: 'Rekenmodel' },
  { href: '#themas', label: 'Thema’s' },
  { href: '#videos', label: 'Video’s' },
  { href: '#faq', label: 'FAQ' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-200 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-[#DCE5F2]'
          : 'bg-white/85 backdrop-blur-md border-b border-transparent'
      }`}
    >
      {/* Top announcement bar */}
      <div className="bg-[#001635] text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-center gap-3 px-4 py-2 text-center sm:px-6 lg:px-8">
          <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-slate-100 sm:text-xs">
            <span className="text-[#F8CE31]">Informatieve video’s</span> &amp; scenario’s voor een beter pensioen
          </p>
          <a
            href={CHANNEL_STATS.channelUrl}
            target="_blank"
            rel="noreferrer"
            className="hidden sm:inline-flex shrink-0 items-center rounded-lg bg-[#F8CE31] px-3 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-[#001635] transition-colors hover:bg-[#FCDE5D]"
          >
            Bekijk kanaal
          </a>
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 h-18">
        <a
          href="#top"
          className="inline-flex items-center rounded-md focus-visible:outline-[#F8CE31]"
          aria-label="Pensioen Logica — terug naar boven"
        >
          <Logo variant="light" size="md" />
        </a>

        {/* Desktop navigation */}
        <nav aria-label="Hoofdnavigatie" className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-lg px-4 py-2 text-sm font-medium text-[#01245A]/80 transition-colors hover:bg-[#F1F5FB] hover:text-[#01245A]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <a
            href={CHANNEL_STATS.channelUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-[#DCE5F2] bg-white px-4 py-2 text-sm font-semibold text-[#01245A] transition-colors hover:border-[#01245A] hover:bg-[#F1F5FB]"
          >
            <PlayCircle className="h-4 w-4 text-[#DE4A45]" aria-hidden="true" />
            YouTube
          </a>
          <a
            href="#rekenmodel"
            className="inline-flex items-center justify-center rounded-lg bg-[#01245A] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#01326D] hover:shadow-md"
          >
            Bereken jouw tijd
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-panel"
          aria-label={menuOpen ? 'Sluit menu' : 'Open menu'}
          className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-[#DCE5F2] bg-white text-[#01245A] md:hidden hover:bg-[#F1F5FB]"
        >
          {menuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
        </button>
      </div>

      {/* Mobile navigation panel */}
      {menuOpen && (
        <div
          id="mobile-nav-panel"
          className="md:hidden border-t border-[#DCE5F2] bg-white/98 backdrop-blur-md shadow-lg"
        >
          <nav aria-label="Mobiele navigatie" className="mx-auto max-w-7xl px-4 py-4 flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-md px-4 py-3 text-base font-medium text-[#01245A] hover:bg-[#F1F5FB]"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-3 pt-3 border-t border-[#DCE5F2] flex flex-col gap-2.5">
              <a
                href="#rekenmodel"
                onClick={() => setMenuOpen(false)}
                className="inline-flex items-center justify-center rounded-lg bg-[#01245A] px-5 py-3 text-sm font-semibold text-white"
              >
                Bereken jouw tijd
              </a>
              <a
                href={CHANNEL_STATS.channelUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#DCE5F2] bg-white px-5 py-3 text-sm font-semibold text-[#01245A]"
              >
                <PlayCircle className="h-4 w-4 text-[#DE4A45]" aria-hidden="true" />
                Bezoek @PensioenLogica op YouTube
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
