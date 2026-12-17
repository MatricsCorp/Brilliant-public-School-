import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, X } from 'lucide-react';
import { MediaFrame } from '../components/MediaFrame';
import { Reveal } from '../components/MotionReveal';
import { SCHOOL_CONFIG } from '../config/schoolConfig';
import {
  MEDIA_ASSETS,
  MEDIA_CATEGORY_LABELS,
  type AssetCategory,
  type MediaAssetRecord,
} from '../data/mediaAssets';
import { computeMediaReadiness, filterGalleryAssets } from '../utils/schoolLogic';

type GalleryFilter = 'all' | 'verified' | 'required' | AssetCategory;

const FILTER_TABS: { key: GalleryFilter; label: string }[] = [
  { key: 'all', label: 'All Assets' },
  { key: 'verified', label: 'Verified Photos' },
  { key: 'events', label: 'Events' },
  { key: 'activities', label: 'Activities' },
  { key: 'students', label: 'Students' },
  { key: 'campus', label: 'Campus & Transport' },
  { key: 'required', label: 'Requested from School' },
];

export function GalleryPage() {
  const [filter, setFilter] = useState<GalleryFilter>('all');
  const [lightboxAsset, setLightboxAsset] = useState<MediaAssetRecord | null>(null);

  const filtered = filterGalleryAssets(MEDIA_ASSETS, filter);
  const verifiedList = filtered.filter((a) => a.localPath !== null);
  const readiness = computeMediaReadiness(MEDIA_ASSETS);

  useEffect(() => {
    if (!lightboxAsset) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxAsset(null);
      if (e.key === 'ArrowRight' && verifiedList.length > 1) {
        const idx = verifiedList.findIndex((a) => a.id === lightboxAsset.id);
        setLightboxAsset(verifiedList[(idx + 1) % verifiedList.length]);
      }
      if (e.key === 'ArrowLeft' && verifiedList.length > 1) {
        const idx = verifiedList.findIndex((a) => a.id === lightboxAsset.id);
        setLightboxAsset(verifiedList[(idx - 1 + verifiedList.length) % verifiedList.length]);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxAsset, verifiedList]);

  const stepLightbox = (dir: 1 | -1) => {
    if (!lightboxAsset || verifiedList.length <= 1) return;
    const idx = verifiedList.findIndex((a) => a.id === lightboxAsset.id);
    setLightboxAsset(verifiedList[(idx + dir + verifiedList.length) % verifiedList.length]);
  };

  return (
    <div>
      <section className="architectural-hero-bg border-b border-white/10 py-14 text-white sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="hero-enter-1 text-xs font-semibold tracking-widest text-[#E0B85C] uppercase">
            Authentic Visual Archive
          </p>
          <h1 className="hero-enter-2 mt-3 font-serif text-4xl font-bold text-white sm:text-5xl">
            Photo Gallery & Media Verification Registry
          </h1>
          <div className="hero-rule-animate mt-4 h-[2px] w-20 bg-[#C89B3C]" aria-hidden="true" />
          <p className="hero-enter-3 mt-4 max-w-3xl text-base text-stone-200">
            Every photograph displayed below is sourced and verified exclusively from{' '}
            {SCHOOL_CONFIG.fullTitle}’s official web and YouTube channels. Unverified campus rooms
            show honest architectural placeholders until management supplies authentic photos.
          </p>

          <div className="hero-enter-4 mt-6 flex flex-wrap items-center gap-6 text-xs text-stone-300">
            <span>
              <strong className="font-mono tabular-nums text-white">{readiness.verified}</strong>{' '}
              Verified Institutional Assets
            </span>
            <span aria-hidden="true">·</span>
            <span>
              <strong className="font-mono tabular-nums text-[#E0B85C]">{readiness.required}</strong>{' '}
              Additional Photo Categories Requested from Management
            </span>
          </div>

          {/* Interactive Filter Controls */}
          <div className="hero-enter-4 mt-8 flex flex-wrap gap-1.5 border border-white/15 bg-[#081B24]/85 p-1.5">
            {FILTER_TABS.map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setFilter(tab.key)}
                className={`px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  filter === tab.key
                    ? 'bg-[#C89B3C] font-semibold text-[#081B24]'
                    : 'text-stone-300 hover:bg-white/10 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((asset, idx) => (
            <Reveal key={asset.id} delayMs={Math.min(idx, 5) * 45}>
              <article className="editorial-card-lift flex h-full flex-col border border-stone-200 bg-white">
                <MediaFrame
                  asset={asset}
                  priority={idx < 6}
                  className="aspect-[16/10] w-full"
                  imgClassName={asset.aspectRatio === '1:1' ? 'object-contain bg-white p-4' : ''}
                  onClick={asset.localPath ? () => setLightboxAsset(asset) : undefined}
                />
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <div className="flex items-center gap-2 text-xs text-stone-500">
                    <span>{MEDIA_CATEGORY_LABELS[asset.category]}</span>
                    <span aria-hidden="true">·</span>
                    <span
                      className={
                        asset.verificationStatus === 'verified'
                          ? 'font-semibold text-[#0D9488]'
                          : 'font-semibold text-amber-800'
                      }
                    >
                      {asset.verificationStatus === 'verified' ? 'Verified' : 'Photo Requested'}
                    </span>
                  </div>
                  <h2 className="mt-1.5 font-serif text-lg font-semibold text-stone-900">
                    {asset.title}
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-stone-600">{asset.caption}</p>
                </div>

                {asset.sourcePage && asset.verificationStatus === 'verified' && (
                  <div className="mt-4 border-t border-stone-100 pt-3">
                    <a
                      href={asset.sourcePage}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#134E5E] hover:underline"
                    >
                      <span>View Original Source</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </div>
                )}
              </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Interactive Lightbox Modal */}
      {lightboxAsset && lightboxAsset.localPath && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxAsset.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4"
          onClick={() => setLightboxAsset(null)}
        >
          <div
            className="relative w-full max-w-4xl border border-stone-700 bg-[#0F2D3A] text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/15 px-5 py-3.5">
              <div>
                <p className="text-xs text-teal-300">
                  {MEDIA_CATEGORY_LABELS[lightboxAsset.category]} · Verified Source
                </p>
                <h3 className="font-serif text-lg font-semibold">{lightboxAsset.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxAsset(null)}
                aria-label="Close photograph lightbox"
                className="inline-flex h-10 w-10 items-center justify-center border border-white/20 text-white hover:bg-white/10"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative flex max-h-[68vh] items-center justify-center bg-black p-2">
              <img
                src={lightboxAsset.localPath}
                alt={lightboxAsset.alt}
                referrerPolicy="no-referrer"
                className="max-h-[64vh] w-auto object-contain"
              />
              {verifiedList.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => stepLightbox(-1)}
                    aria-label="Previous photograph"
                    className="absolute left-3 top-1/2 -translate-y-1/2 border border-white/25 bg-black/60 p-2 text-white hover:bg-black"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => stepLightbox(1)}
                    aria-label="Next photograph"
                    className="absolute right-3 top-1/2 -translate-y-1/2 border border-white/25 bg-black/60 p-2 text-white hover:bg-black"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            <div className="flex flex-col justify-between gap-3 border-t border-white/15 px-5 py-4 sm:flex-row sm:items-center">
              <p className="text-sm text-stone-200">{lightboxAsset.caption}</p>
              <a
                href={lightboxAsset.sourcePage}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-300 hover:underline whitespace-nowrap shrink-0"
              >
                <span>Original Source</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
