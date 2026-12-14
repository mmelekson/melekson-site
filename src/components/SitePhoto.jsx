import { Link } from 'react-router-dom';
import dimensions from '../data/photo-dimensions.json';

function srcSet(id, ext) {
  return dimensions[id].renditions
    .map((rendition) => `/photos/${id}-${rendition.long}.${ext} ${rendition.width}w`)
    .join(', ');
}

export function SitePhoto({ id, alt, sizes, priority = false, className = '' }) {
  const spec = dimensions[id];
  const fallback = spec.renditions.find((item) => item.long === 1600) || spec.renditions[spec.renditions.length - 1];
  return (
    <picture>
      <source type="image/avif" srcSet={srcSet(id, 'avif')} sizes={sizes} />
      <source type="image/webp" srcSet={srcSet(id, 'webp')} sizes={sizes} />
      <img
        src={`/photos/${id}-${fallback.long}.jpg`}
        srcSet={srcSet(id, 'jpg')}
        sizes={sizes}
        width={spec.width}
        height={spec.height}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        fetchpriority={priority ? 'high' : 'low'}
        className={className}
      />
    </picture>
  );
}

export function PhotoFigure({ photo, sizes, priority = false, className = '', imgClassName = '', frame = '' }) {
  const image = (
    <SitePhoto
      id={photo.id}
      alt={photo.alt}
      sizes={sizes}
      priority={priority}
      className={`${frame ? `${frame} w-full object-cover` : 'h-auto w-full'} rounded-2xl bg-warm-100 ${imgClassName}`}
    />
  );
  return (
    <figure className={className}>
      {photo.href ? (
        <Link to={photo.href} className="block overflow-hidden rounded-2xl">
          {image}
        </Link>
      ) : (
        image
      )}
      <figcaption className="mt-2">
        <span className="block text-sm leading-snug text-warm-700">{photo.caption}</span>
        {photo.credit ? <span className="mt-0.5 block text-xs text-muted">{photo.credit}</span> : null}
      </figcaption>
    </figure>
  );
}

export function PhotoGallery({ items = [], sizes, className = 'mt-6 grid gap-6 sm:grid-cols-2' }) {
  if (!items.length) return null;
  return (
    <div className={className}>
      {items.map((photo) => (
        <PhotoFigure key={photo.id} photo={photo} sizes={sizes} />
      ))}
    </div>
  );
}
