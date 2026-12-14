import { Link } from 'react-router-dom';
import { homeMoments } from '../data/photos';
import { PhotoFigure } from './SitePhoto';

const proof = [
  {
    label: 'Mpower',
    text: 'Founder & CEO since 2022. AI operations and healthcare AI.',
    href: 'https://mpowersourcing.com',
    external: true,
  },
  {
    label: 'Nova Southeastern',
    text: 'Joining the H. Wayne Huizenga College of Business and Entrepreneurship as an adjunct in 2027.',
    href: '/teaching',
  },
  {
    label: 'The Business Center Miami',
    text: 'Lead Instructor and Curriculum Lead, Entrepreneur Certificate Program (Cohort One).',
    href: '/teaching',
  },
  {
    label: 'GNMCC',
    text: 'Board of Directors, Greater North Miami Chamber of Commerce.',
    href: '/community',
  },
  {
    label: 'The book',
    text: 'Keep Building, in progress.',
    href: '/#book',
  },
  {
    label: 'Media',
    text: 'Radio USA, August 6, 2025.',
    href: '/media',
  },
];

export function SpeakCta() {
  return (
    <section className="px-4 py-8 sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 rounded-3xl border border-warm-200 bg-warm-100 px-8 py-12 sm:flex-row sm:items-center sm:px-12">
        <div className="max-w-xl">
          <h2 className="font-heading text-4xl font-medium text-warm-900 sm:text-5xl">Book me to speak.</h2>
          <p className="mt-3 text-lg leading-relaxed text-warm-700">
            Talks and classrooms, a few at a time. The note goes straight to me.
          </p>
        </div>
        <Link
          to="/contact"
          className="inline-flex shrink-0 rounded-full bg-accent px-7 py-4 text-sm font-medium text-warm-50 transition-colors hover:bg-accent-light"
        >
          Book me to speak
        </Link>
      </div>
    </section>
  );
}

export default function HomeStory() {
  return (
    <>
      <section className="px-4 py-8 sm:px-6">
        <div className="mx-auto max-w-6xl rounded-3xl border border-warm-200 bg-warm-100 px-8 py-12 sm:px-12">
          <p className="text-sm font-medium text-accent">The work</p>
          <p className="mt-4 max-w-4xl font-heading text-3xl font-medium leading-snug text-warm-900 sm:text-5xl">
            South Florida businesses and healthcare practices need AI that does the work. I build it at Mpower. Then I teach it.
          </p>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-warm-700">
            Claims, scheduling, and the admin load inside a practice. That is the work. The class comes after.
          </p>
        </div>
      </section>

      <section className="px-4 sm:px-6">
        <div className="mx-auto grid max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {proof.map((item) => {
            const className = 'block rounded-3xl border border-warm-200 bg-warm-100 p-6 transition-colors hover:border-accent';
            const inner = (
              <>
                <p className="text-sm font-medium text-accent">{item.label}</p>
                <p className="mt-3 text-lg leading-snug text-warm-900">{item.text}</p>
              </>
            );
            return item.external ? (
              <a key={item.label} className={className} href={item.href} target="_blank" rel="noopener noreferrer">
                {inner}
              </a>
            ) : (
              <Link key={item.label} className={className} to={item.href}>
                {inner}
              </Link>
            );
          })}
        </div>
      </section>

      <section className="px-4 py-4 sm:px-6">
        <div className="mx-auto grid max-w-6xl gap-4 md:grid-cols-3">
          {homeMoments.map((photo) => (
            <PhotoFigure
              key={photo.id}
              photo={photo}
              sizes="(min-width: 768px) 30vw, 100vw"
              frame="aspect-[3/2]"
              imgClassName="object-center"
            />
          ))}
        </div>
      </section>

      <section className="px-4 py-8 sm:px-6">
        <div className="mx-auto max-w-6xl rounded-3xl border border-warm-200 bg-warm-100 px-8 py-12 sm:px-12">
          <h2 className="font-heading text-3xl font-medium text-warm-900">How I got here</h2>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-warm-700">
            Purdue, then Arrow Electronics in 2010. Independent supply-chain consulting. Zebra. I co-founded Q-IT from 2015 to 2018, ran Myron Consulting, and founded Mpower in 2022.
          </p>
        </div>
      </section>
    </>
  );
}
