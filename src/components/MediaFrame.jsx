import { useState } from 'react';
import { Layers } from 'lucide-react';
import { ArchitecturalPlate } from './ArchitecturalPlate.jsx';

export function MediaFrame({
  mediaType = 'image',
  src,
  alt,
  aspect = 'landscape',
  plateVariant = 'floorplan',
  plateTitle,
  plateMeta,
  loading = 'lazy',
  className = '',
}) {
  const [hasError, setHasError] = useState(false);
  const frameClass = ['media-frame', `media-frame--${aspect}`, className]
    .filter(Boolean)
    .join(' ');

  if (mediaType === 'plate') {
    return (
      <div className={frameClass}>
        <ArchitecturalPlate
          variant={plateVariant}
          title={plateTitle || alt}
          meta={plateMeta || 'Architectural Drawing'}
        />
      </div>
    );
  }

  return (
    <div className={frameClass}>
      {!hasError && src ? (
        <img
          src={src}
          alt={alt}
          loading={loading}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
        />
      ) : (
        <div className="media-fallback" role="img" aria-label={alt}>
          <Layers size={24} strokeWidth={1.5} />
          <span className="media-fallback-title">{alt}</span>
        </div>
      )}
    </div>
  );
}
