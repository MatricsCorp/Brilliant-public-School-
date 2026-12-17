import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { MEDIA_ASSETS, type MediaAssetRecord } from '../data/mediaAssets';

interface HeroShowcaseProps {
  onExploreGallery: () => void;
}

interface HeroScene {
  asset: MediaAssetRecord;
  shortLabel: string;
  figCode: string;
  highlight: string;
}

export function HeroShowcase({ onExploreGallery }: HeroShowcaseProps) {
  const byId = (id: string) => MEDIA_ASSETS.find((a) => a.id === id)!;

  const scenes: HeroScene[] = [
    {
      asset: byId('bps-morning-assembly'),
      shortLabel: 'Assembly',
      figCode: '01 / 04',
      highlight: 'Disciplined morning assembly · Coral-pink & navy uniform',
    },
    {
      asset: byId('bps-annual-function-stage'),
      shortLabel: 'Annual Stage',
      figCode: '02 / 04',
      highlight: 'Illuminated Annual Function celebration & family gathering',
    },
    {
      asset: byId('bps-cultural-annual-day'),
      shortLabel: 'Community',
      figCode: '03 / 04',
      highlight: 'Students, teachers & families gathered at Annual Day',
    },
    {
      asset: byId('bps-republic-day-2026'),
      shortLabel: 'Republic Day',
      figCode: '04 / 04',
      highlight: '26 January 2026 Republic Day celebration at Bhathagaon',
    },
  ];

  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % scenes.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, [paused, scenes.length]);

  const active = scenes[index];

  return (
    <div
      className="relative flex flex-col"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Architectural Brass Corner Accents & Crest Medallion */}
      <div className="relative overflow-hidden border border-[#C89B3C]/35 bg-[#081B24] shadow-2xl">
        {/* Top corner gold hairline accent */}
        <div
          className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[2px] bg-gradient-to-r from-[#C89B3C] via-[#E0B85C]/60 to-transparent"
          aria-hidden="true"
        />

        {/* Animated Crest Seal in Top Right */}
        <div
          className="pointer-events-none absolute right-3.5 top-3.5 z-20 hidden h-16 w-16 items-center justify-center sm:flex"
          aria-hidden="true"
        >
          <div className="crest-orbital-ring absolute inset-0 rounded-full border border-dashed border-[#E0B85C]/60" />
          <div className="flex h-12 w-12 items-center justify-center rounded-full border border-white/25 bg-white p-1 shadow-md">
            <img
              src="/src/assets/branding/school-logo.jpg"
              alt=""
              className="h-full w-full rounded-full object-contain"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>

        {/* Interactive Crossfading Photographic Stage */}
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#081B24]">
          {scenes.map((scene, i) => {
            const isCurrent = i === index;
            return (
              <button
                key={scene.asset.id}
                type="button"
                onClick={onExploreGallery}
                aria-label={`Inspect authentic photograph: ${scene.asset.title}`}
                className={`absolute inset-0 block h-full w-full text-left transition-opacity duration-700 ease-out focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#E0B85C] ${
                  isCurrent ? 'z-10 opacity-100' : 'pointer-events-none z-0 opacity-0'
                }`}
              >
                <img
                  key={`${scene.asset.id}-${isCurrent ? 'active' : 'idle'}`}
                  src={scene.asset.localPath ?? ''}
                  alt={scene.asset.alt}
                  loading={i === 0 ? 'eager' : 'lazy'}
                  decoding={i === 0 ? 'sync' : 'async'}
                  referrerPolicy="no-referrer"
                  className={`h-full w-full object-cover ${
                    isCurrent ? 'ken-burns-active' : ''
                  }`}
                />
                {/* Measured dark scrim for crisp caption readability */}
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#081B24]/92 via-[#081B24]/25 to-[#081B24]/20"
                  aria-hidden="true"
                />
              </button>
            );
          })}

          {/* Foreground Caption & Stage Controls */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex flex-col justify-between gap-3 p-4 sm:flex-row sm:items-end sm:p-5">
            <div className="max-w-md">
              <p className="font-mono text-[11px] font-medium tracking-wider text-[#E0B85C] uppercase">
                {active.figCode} · Verified @brilliantpublicschoolkosir
              </p>
              <p className="mt-1 font-serif text-base font-semibold leading-snug text-white sm:text-lg">
                {active.highlight}
              </p>
            </div>

            <div className="pointer-events-auto flex items-center gap-1.5 self-start sm:self-auto">
              <button
                type="button"
                onClick={() => setPaused((p) => !p)}
                aria-label={paused ? 'Resume campus slideshow' : 'Pause campus slideshow'}
                className="flex h-9 w-9 items-center justify-center border border-white/25 bg-[#081B24]/75 text-white backdrop-blur-xs transition-colors hover:border-[#E0B85C] hover:text-[#E0B85C]"
              >
                {paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
              </button>
              <button
                type="button"
                onClick={() => setIndex((prev) => (prev - 1 + scenes.length) % scenes.length)}
                aria-label="Previous campus scene"
                className="flex h-9 w-9 items-center justify-center border border-white/25 bg-[#081B24]/75 text-white backdrop-blur-xs transition-colors hover:border-[#E0B85C] hover:text-[#E0B85C]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setIndex((prev) => (prev + 1) % scenes.length)}
                aria-label="Next campus scene"
                className="flex h-9 w-9 items-center justify-center border border-white/25 bg-[#081B24]/75 text-white backdrop-blur-xs transition-colors hover:border-[#E0B85C] hover:text-[#E0B85C]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Scene Switcher Rail */}
        <div
          className="grid grid-cols-2 border-t border-white/10 bg-[#081B24] sm:grid-cols-4"
          role="tablist"
          aria-label="Featured campus moments"
        >
          {scenes.map((scene, i) => {
            const isActive = i === index;
            return (
              <button
                key={scene.asset.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setIndex(i)}
                className={`relative px-3 py-2.5 text-left transition-colors ${
                  isActive
                    ? 'bg-[#134E5E]/45 text-white'
                    : 'text-stone-400 hover:bg-white/5 hover:text-stone-200'
                }`}
              >
                <span
                  className={`block h-[2px] w-full origin-left transition-transform duration-300 ${
                    isActive ? 'scale-x-100 bg-[#E0B85C]' : 'scale-x-0 bg-transparent'
                  }`}
                  aria-hidden="true"
                />
                <span className="mt-1.5 block truncate text-xs font-medium">
                  0{i + 1}. {scene.shortLabel}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
