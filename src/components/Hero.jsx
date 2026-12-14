import { heroPhoto } from '../data/photos';
import { SitePhoto } from './SitePhoto';

export default function Hero() {
  return (
    <section className="pt-16">
      <div className="grid lg:h-[calc(100svh-4rem)] lg:grid-cols-12 lg:overflow-hidden">
        <figure className="relative h-[70vh] overflow-hidden lg:col-span-7 lg:h-full">
          <SitePhoto
            id={heroPhoto.id}
            alt={heroPhoto.alt}
            sizes="(max-width: 1024px) 100vw, 58vw"
            priority
            className="absolute inset-0 h-full w-full max-w-none object-cover object-[center_22%]"
          />
          <figcaption className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/75 via-black/35 to-transparent px-6 pb-5 pt-20 text-sm text-white">
            {heroPhoto.caption}
          </figcaption>
        </figure>
        <div className="flex flex-col justify-end bg-warm-50 px-6 py-14 sm:px-10 lg:col-span-5 lg:py-20 lg:pr-16">
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-muted">Myron Melekson</p>
          <h1 className="mt-5 font-heading text-5xl leading-[0.95] text-warm-900 sm:text-6xl lg:text-7xl">
            I build it, then I teach it.
          </h1>
          <p className="mt-6 max-w-sm text-lg leading-relaxed text-warm-700">
            I live in Aventura. I build the work, and I stay to teach it.
          </p>
        </div>
      </div>
    </section>
  );
}
