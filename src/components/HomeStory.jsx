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
    <section className="border-t border-warm-200 bg-warm-50">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-20 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-xl">
          <h2 className="font-heading text-4xl text-warm-900 sm:text-5xl">Invite me to speak.</h2>
          <p className="mt-4 text-lg leading-relaxed text-warm-700">
            I take a small number of talks and classrooms. Write to me if you want me there.
          </p>
        </div>
        <Link
          to="/contact"
          className="inline-flex shrink-0 items-center justify-center bg-accent px-7 py-4 text-sm font-medium tracking-wide text-warm-50 transition-colors hover:bg-accent-light"
        >
          Write to me
        </Link>
      </div>
    </section>
  );
}

export default function HomeStory() {
  const [lead, ...rest] = homeMoments;

  return (
    <>
      <section className="bg-warm-50">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 py-20 lg:grid-cols-12 lg:py-28">
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-accent lg:col-span-3">The work</p>
          <blockquote className="lg:col-span-9">
            <p className="font-heading text-3xl italic leading-snug text-warm-900 sm:text-4xl lg:text-5xl">
              I build practical AI that works for South Florida businesses and healthcare practices. Then I teach it.
            </p>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-warm-700">
              The lesson is work I have already done: claims, scheduling, and the admin load inside a practice.
            </p>
          </blockquote>
        </div>
      </section>

      <section className="border-t border-warm-200 bg-warm-50">
        <div className="mx-auto max-w-6xl px-6 py-16 lg:py-20">
          <h2 className="font-heading text-3xl text-warm-900">Proof</h2>
          <dl className="mt-10 divide-y divide-warm-200 border-y border-warm-200">
            {proof.map((item) => (
              <div key={item.label} className="grid gap-2 py-5 sm:grid-cols-12 sm:gap-6">
                <dt className="text-xs font-medium uppercase tracking-[0.16em] text-muted sm:col-span-4 sm:pt-1">
                  {item.label}
                </dt>
                <dd className="text-lg leading-snug text-warm-900 sm:col-span-8">
                  {item.external ? (
                    <a className="hover:text-accent" href={item.href} target="_blank" rel="noopener noreferrer">
                      {item.text}
                    </a>
                  ) : (
                    <Link className="hover:text-accent" to={item.href}>
                      {item.text}
                    </Link>
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="bg-warm-100">
        <div className="mx-auto grid max-w-6xl gap-4 px-6 py-16 lg:grid-cols-12 lg:py-20">
          <PhotoFigure
            photo={lead}
            sizes="(min-width: 1024px) 58vw, 100vw"
            frame="aspect-[3/2]"
            imgClassName="object-center"
            className="lg:col-span-7"
          />
          <div className="grid gap-4 lg:col-span-5">
            {rest.map((photo) => (
              <PhotoFigure
                key={photo.id}
                photo={photo}
                sizes="(min-width: 1024px) 28vw, 100vw"
                frame="aspect-[3/2]"
                imgClassName="object-center"
              />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-warm-50">
        <div className="mx-auto grid max-w-6xl gap-8 px-6 py-20 lg:grid-cols-12">
          <h2 className="font-heading text-3xl text-warm-900 lg:col-span-4">How I got here</h2>
          <div className="max-w-xl space-y-5 text-lg leading-relaxed text-warm-700 lg:col-span-8">
            <p>
              I studied at Purdue. In 2010 I started at Arrow Electronics. I spent a stretch in independent supply-chain consulting, then Zebra.
            </p>
            <p>
              From 2015 to 2018 I co-founded Q-IT. After that I ran Myron Consulting. In 2022 I founded Mpower.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
