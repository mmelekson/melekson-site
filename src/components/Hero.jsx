import { heroPhoto } from '../data/photos';
import { SitePhoto } from './SitePhoto';

export default function Hero() {
  return (
    <section className="px-4 pt-20 sm:px-6">
      <div className="mx-auto grid max-w-6xl gap-4 lg:grid-cols-12">
        <div className="relative overflow-hidden rounded-3xl border border-warm-200 bg-warm-100 p-8 sm:p-12 lg:col-span-7 lg:min-h-[32rem]">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_0%,rgba(240,194,122,0.2),transparent_42%)]" />
          <p className="relative text-sm font-medium text-accent">Myron Melekson</p>
          <h1 className="relative mt-6 max-w-xl font-heading text-5xl font-medium leading-[0.95] text-warm-900 sm:text-7xl">
            I build the AI I teach.
          </h1>
          <p className="relative mt-6 max-w-md text-lg leading-relaxed text-warm-700">
            I live in Aventura. I build practical AI for businesses and healthcare practices here, and I teach from that work.
          </p>
        </div>
        <figure className="relative min-h-[22rem] overflow-hidden rounded-3xl lg:col-span-5 lg:min-h-[32rem]">
          <SitePhoto
            id={heroPhoto.id}
            alt={heroPhoto.alt}
            sizes="(max-width: 1024px) 100vw, 40vw"
            priority
            className="absolute inset-0 h-full w-full object-cover object-[center_22%]"
          />
          <figcaption className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent px-5 pb-4 pt-16 text-sm text-white">
            {heroPhoto.caption}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
