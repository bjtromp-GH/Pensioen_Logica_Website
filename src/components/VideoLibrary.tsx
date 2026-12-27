import { useMemo, useRef, useState, useEffect } from 'react';
import { Play, Search, ExternalLink, X, Eye, Clock, Film, Smartphone } from 'lucide-react';
import {
  ALL_VIDEOS,
  CHANNEL_STATS,
  VIDEO_CATEGORIES,
  getThumbnailUrl,
  getFallbackThumbnailUrl,
  type ChannelVideo,
  type VideoCategory,
} from '../data/videos';

interface VideoLibraryProps {
  selectedCategory: VideoCategory;
  onCategoryChange: (category: VideoCategory) => void;
}

export function VideoLibrary({ selectedCategory, onCategoryChange }: VideoLibraryProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [showAll, setShowAll] = useState(false);
  const [activeVideo, setActiveVideo] = useState<ChannelVideo | null>(null);
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  const isShortsView = selectedCategory === 'Shorts';

  const filteredVideos = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return ALL_VIDEOS.filter((video) => {
      const matchesCat =
        selectedCategory === 'Alles'
          ? !video.isShort
          : video.category === selectedCategory;

      const matchesSearch =
        !query ||
        video.title.toLowerCase().includes(query) ||
        video.category.toLowerCase().includes(query);

      if (query && selectedCategory === 'Alles') {
        return matchesSearch;
      }
      return matchesCat && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const regularResults = useMemo(
    () => filteredVideos.filter((v) => !v.isShort),
    [filteredVideos]
  );
  const shortResults = useMemo(
    () => filteredVideos.filter((v) => v.isShort),
    [filteredVideos]
  );

  const visibleRegular =
    showAll || searchQuery.trim() ? regularResults : regularResults.slice(0, 9);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (activeVideo) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [activeVideo]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;

    let pressedOutside = false;
    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };

    const onDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close();
      }
    };

    dialog.addEventListener('pointerdown', onDown);
    dialog.addEventListener('pointerup', onUp);
    return () => {
      dialog.removeEventListener('pointerdown', onDown);
      dialog.removeEventListener('pointerup', onUp);
    };
  }, []);

  return (
    <section id="videos" className="scroll-mt-28 py-20 sm:py-24 bg-[#F6F8FC]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-lg bg-[#F8CE31] px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider text-[#001635]">
              <Film className="h-3.5 w-3.5" aria-hidden="true" />
              Videobibliotheek • {CHANNEL_STATS.handle}
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#01245A] sm:text-4xl">
              Alle {CHANNEL_STATS.totalVideos} video’s &amp; Shorts op één plek
            </h2>
            <p className="mt-3 text-base text-slate-600 font-body">
              Filter op onderwerp of zoek direct op een term zoals <em>Box 3</em>, <em>AOW</em>,{' '}
              <em>Jeroen</em> of <em>deeltijd</em>. Klik op een video om hem direct te bekijken.
            </p>
          </div>

          <a
            href={CHANNEL_STATS.subscribeUrl}
            target="_blank"
            rel="noreferrer"
            className="shrink-0 inline-flex items-center justify-center gap-2 rounded-lg bg-[#01245A] px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-[#01326D]"
          >
            Abonneer op YouTube
            <ExternalLink className="h-4 w-4 text-[#F8CE31]" aria-hidden="true" />
          </a>
        </div>

        {/* Official YouTube channel banner inside content width */}
        <a
          href={CHANNEL_STATS.channelUrl}
          target="_blank"
          rel="noreferrer"
          className="mt-8 block overflow-hidden rounded-xl border border-[#DCE5F2] bg-[#01245A] shadow-lg shadow-[#01245A]/12 transition-transform hover:-translate-y-0.5"
          aria-label="Bezoek het Pensioen Logica YouTube-kanaal"
        >
          <img
            src="/pensioen-logica-banner.jpg"
            alt="Pensioen Logica YouTube-banner: Euro's afwegen tegen gezonde, vitale tijd — Eerder stoppen, Deeltijdpensioen, RVU"
            className="h-auto w-full object-cover"
          />
        </a>

        {/* Search + Filter controls */}
        <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div
            className="flex flex-wrap gap-2"
            role="group"
            aria-label="Filter video's op categorie"
          >
            {VIDEO_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => {
                    onCategoryChange(category);
                    setShowAll(false);
                  }}
                  aria-pressed={active}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold transition-all sm:text-sm cursor-pointer ${
                    active
                      ? 'bg-[#01245A] text-[#F8CE31] shadow-sm'
                      : 'border border-[#DCE5F2] bg-white text-[#01245A] hover:border-[#01245A]/40'
                  }`}
                >
                  {category === 'Shorts' && (
                    <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  {category}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-80">
            <label htmlFor="video-search" className="visually-hidden">
              Zoek video’s
            </label>
            <Search
              className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              id="video-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Zoek op titel of onderwerp…"
              className="w-full rounded-lg border border-[#DCE5F2] bg-white py-2.5 pl-11 pr-4 text-sm text-[#001635] placeholder:text-slate-400 shadow-xs focus:border-[#01245A]"
            />
          </div>
        </div>

        {/* Empty state */}
        {filteredVideos.length === 0 ? (
          <div className="mt-12 rounded-xl border border-[#DCE5F2] bg-white p-12 text-center">
            <p className="text-base font-semibold text-[#01245A]">
              Geen video’s gevonden voor “{searchQuery}”.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                onCategoryChange('Alles');
              }}
              className="mt-4 rounded-lg bg-[#01245A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#01326D]"
            >
              Toon alle video’s
            </button>
          </div>
        ) : (
          <div className="mt-8 space-y-10">
            {/* Regular 16:9 videos grid */}
            {!isShortsView && regularResults.length > 0 && (
              <div>
                <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {visibleRegular.map((video) => (
                    <li key={video.id} className="group flex">
                      <button
                        type="button"
                        onClick={() => setActiveVideo(video)}
                        className="flex w-full flex-col overflow-hidden rounded-lg border border-[#DCE5F2] bg-white text-left shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-[#01245A]/50 hover:shadow-xl hover:shadow-[#01245A]/10 cursor-pointer"
                      >
                        <div className="relative aspect-video w-full overflow-hidden bg-[#01245A]">
                          <img
                            src={getThumbnailUrl(video.id, false)}
                            alt={`Thumbnail voor ${video.title}`}
                            loading="lazy"
                            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                          />
                          <div
                            className="absolute inset-0 bg-gradient-to-t from-[#001635]/75 via-[#001635]/15 to-transparent"
                            aria-hidden="true"
                          />
                          <span
                            className="absolute inset-0 flex items-center justify-center"
                            aria-hidden="true"
                          >
                            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F8CE31] text-[#001635] shadow-lg transition-transform duration-200 group-hover:scale-110">
                              <Play className="h-5 w-5 fill-[#001635] ml-0.5" />
                            </span>
                          </span>

                          <span className="absolute top-3 left-3 rounded-lg bg-[#01245A]/92 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
                            {video.highlight ?? video.category}
                          </span>

                          {video.duration && (
                            <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-md bg-[#001635]/92 px-2 py-0.5 text-[11px] font-semibold text-white tabular-nums">
                              <Clock className="h-3 w-3 text-[#F8CE31]" aria-hidden="true" />
                              {video.duration}
                            </span>
                          )}
                        </div>

                        <div className="flex flex-1 flex-col justify-between p-5">
                          <h3 className="text-base font-bold leading-snug text-[#01245A] group-hover:text-[#074489] line-clamp-2">
                            {video.title}
                          </h3>
                          <div className="mt-4 flex items-center justify-between text-xs text-slate-500">
                            <span className="inline-flex items-center gap-1 tabular-nums">
                              <Eye className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                              {video.views}
                            </span>
                            <span>{video.published}</span>
                          </div>
                        </div>
                      </button>
                    </li>
                  ))}
                </ul>

                {!searchQuery.trim() && regularResults.length > 9 && (
                  <div className="mt-10 text-center">
                    <button
                      type="button"
                      onClick={() => setShowAll((prev) => !prev)}
                      className="inline-flex items-center justify-center rounded-lg border-2 border-[#01245A] bg-white px-7 py-3 text-sm font-semibold text-[#01245A] transition-colors hover:bg-[#01245A] hover:text-white cursor-pointer"
                    >
                      {showAll
                        ? 'Toon minder video’s'
                        : `Toon alle ${regularResults.length} video’s in deze selectie`}
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* Vertical 9:16 Shorts grid */}
            {shortResults.length > 0 && (
              <div>
                {!isShortsView && regularResults.length > 0 && (
                  <div className="mb-4 flex items-center gap-2">
                    <Smartphone className="h-4 w-4 text-[#DE4A45]" aria-hidden="true" />
                    <h3 className="text-base font-extrabold text-[#01245A]">
                      Shorts (9:16)
                    </h3>
                  </div>
                )}

                <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4 xl:grid-cols-5">
                  {shortResults.map((video) => (
                    <li key={video.id} className="group flex">
                      <button
                        type="button"
                        onClick={() => setActiveVideo(video)}
                        className="relative flex w-full flex-col overflow-hidden rounded-lg border border-[#DCE5F2] bg-[#01245A] text-left shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-[#F8CE31] hover:shadow-xl hover:shadow-[#01245A]/20 cursor-pointer"
                      >
                        <div className="relative aspect-[9/16] w-full overflow-hidden bg-[#001635]">
                          <img
                            src={getThumbnailUrl(video.id, true)}
                            onError={(e) => {
                              e.currentTarget.onerror = null;
                              e.currentTarget.src = getFallbackThumbnailUrl(video.id);
                            }}
                            alt={`Short thumbnail voor ${video.title}`}
                            loading="lazy"
                            className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                          />

                          {/* Gradient scrim for top badge and bottom title */}
                          <div
                            className="absolute inset-0 bg-gradient-to-b from-[#001635]/55 via-transparent to-[#001635]/90"
                            aria-hidden="true"
                          />

                          {/* Top Short pill */}
                          <span className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-lg bg-[#DE4A45] px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-white shadow-sm">
                            <Smartphone className="h-3 w-3" aria-hidden="true" />
                            {video.highlight ? 'Top Short' : 'Short'}
                          </span>

                          {/* Center play circle */}
                          <span
                            className="absolute inset-0 flex items-center justify-center"
                            aria-hidden="true"
                          >
                            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F8CE31] text-[#001635] shadow-lg transition-transform duration-200 group-hover:scale-110">
                              <Play className="h-5 w-5 fill-[#001635] ml-0.5" />
                            </span>
                          </span>

                          {/* Bottom overlay title + views */}
                          <div className="absolute inset-x-0 bottom-0 p-3.5 text-white">
                            <h3 className="text-sm font-bold leading-snug text-white line-clamp-2 drop-shadow-sm">
                              {video.title}
                            </h3>
                            <p className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-medium text-[#F8CE31] tabular-nums">
                              <Eye className="h-3 w-3" aria-hidden="true" />
                              {video.views}
                            </p>
                          </div>
                        </div>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Native <dialog> video modal — adapts cleanly to 9:16 for Shorts or 16:9 for regular videos */}
      <dialog
        ref={dialogRef}
        className={`video-dialog ${activeVideo?.isShort ? 'video-dialog-short' : ''}`}
        aria-labelledby="video-dialog-title"
        closedby="any"
        onClose={() => setActiveVideo(null)}
      >
        {activeVideo && (
          <div className="overflow-hidden rounded-xl border border-white/15 bg-[#01245A] text-white shadow-2xl">
            <div className="flex items-start justify-between gap-3 px-4 py-3.5 sm:px-5">
              <div className="min-w-0">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#F8CE31]">
                  {activeVideo.isShort ? 'Short · 9:16' : activeVideo.category}
                  {activeVideo.duration ? ` · ${activeVideo.duration}` : ''}
                </p>
                <h2
                  id="video-dialog-title"
                  className="mt-0.5 text-sm font-bold leading-snug text-white sm:text-base line-clamp-2"
                >
                  {activeVideo.title}
                </h2>
              </div>
              <form method="dialog" className="shrink-0">
                <button
                  type="submit"
                  aria-label="Sluit videovenster"
                  autoFocus
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/12 text-white transition-colors hover:bg-[#F8CE31] hover:text-[#001635] cursor-pointer"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </form>
            </div>

            <div
              className={`w-full bg-[#001635] ${
                activeVideo.isShort
                  ? 'aspect-[9/16] max-h-[68dvh] mx-auto'
                  : 'aspect-video'
              }`}
            >
              <iframe
                title={activeVideo.title}
                src={`https://www.youtube-nocookie.com/embed/${activeVideo.id}?autoplay=1&rel=0`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="h-full w-full border-0"
              />
            </div>

            <div className="flex flex-col gap-2.5 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-5 bg-[#001635]">
              <p className="text-[11px] text-slate-300">
                {activeVideo.views} · Educatieve beschouwing
              </p>
              <a
                href={activeVideo.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#F8CE31] px-4 py-1.5 text-xs font-extrabold text-[#001635] hover:bg-[#FCDE5D]"
              >
                Open op YouTube
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
