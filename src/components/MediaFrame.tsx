import { useState } from 'react';
import { Camera } from 'lucide-react';
import type { MediaAssetRecord } from '../data/mediaAssets';

interface MediaFrameProps {
  asset: MediaAssetRecord;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  onClick?: () => void;
}

export function MediaFrame({
  asset,
  className = '',
  imgClassName = '',
  priority = false,
  onClick,
}: MediaFrameProps) {
  const [errored, setErrored] = useState(false);

  if (!asset.localPath || errored) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center overflow-hidden border border-dashed border-stone-300 bg-[#F3F1EC] p-6 text-center ${className}`}
      >
        <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-lg border border-stone-300 bg-white text-[#134E5E]">
          <Camera className="h-5 w-5" aria-hidden="true" />
        </div>
        <p className="font-serif text-base font-semibold text-stone-900">{asset.title}</p>
        <p className="mt-1.5 max-w-sm text-xs leading-relaxed text-stone-600">
          {asset.requiredSpec ?? asset.caption}
        </p>
        <p className="mt-3 font-mono text-[11px] text-amber-800">
          Photograph requested from school management
        </p>
      </div>
    );
  }

  const fitClass = imgClassName.includes('object-') ? '' : 'object-cover';

  const focalClass =
    asset.aspectRatio === '3:4' && !imgClassName.includes('object-')
      ? 'object-[center_22%]'
      : '';

  const content = (
    <img
      src={asset.localPath}
      alt={asset.alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      referrerPolicy="no-referrer"
      onError={() => setErrored(true)}
      className={`h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.035] ${fitClass} ${focalClass} ${imgClassName}`}
    />
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        aria-label={`Open photograph: ${asset.title}`}
        className={`group relative block w-full overflow-hidden bg-stone-200 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#134E5E] ${className}`}
      >
        {content}
      </button>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-stone-200 ${className}`}>
      {content}
    </div>
  );
}
