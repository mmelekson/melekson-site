import { Link } from 'react-router-dom';
import { content } from '../data/content';
import { readingMinutes } from '../data/district-106';
import { useFadeIn } from '../hooks/useFadeIn';
import { useSEO } from '../hooks/useSEO';

export default function District106Page() {
  const ref = useFadeIn();
  useSEO({
    title: 'HD 106 Watch — Myron Melekson',
    description:
      'Weekly notes on Florida House District 106: what Rep. Lucia Báez-Geller did, what is on the record, and what it means for the district.',
    ogUrl: 'https://melekson.com/district-106',
  });

  return (
    <section className="min-h-screen bg-warm-50 pt-32 pb-20" ref={ref}>
      <div className="max-w-2xl mx-auto px-6">
        <p className="fade-in text-sm font-medium uppercase tracking-wide text-warm-500 mb-3">Civic</p>
        <h1 className="fade-in font-heading text-4xl sm:text-5xl text-warm-900 leading-tight mb-4">HD 106 Watch</h1>
        <p className="fade-in text-lg text-warm-600 leading-relaxed mb-10">
          A weekly note on the state representative for House District 106. The district runs along the coast: Miami Beach and North Beach, Surfside, Bal Harbour, Bay Harbor Islands, Sunny Isles Beach, Golden Beach, Aventura, and the towns in between.
        </p>

        <ul className="fade-in space-y-5">
          {content.district106.updates.map((update) => (
            <li key={update.slug}>
              <article className="rounded-2xl border border-warm-200 bg-white p-6 sm:p-8">
                <p className="text-sm text-warm-500">
                  <time dateTime={update.datePublished}>{update.date}</time>
                  <span className="mx-2 text-warm-300">·</span>
                  {readingMinutes(update)} min read
                </p>
                <h2 className="mt-3 font-heading text-3xl text-warm-900 leading-tight">
                  <Link to={`/district-106/${update.slug}`} className="hover:text-accent">
                    {update.title}
                  </Link>
                </h2>
                <p className="mt-3 text-warm-700 leading-relaxed">{update.description}</p>
                <Link to={`/district-106/${update.slug}`} className="mt-5 inline-flex text-sm font-medium text-accent hover:underline">
                  Read the week
                </Link>
              </article>
            </li>
          ))}
        </ul>

        <p className="fade-in mt-10 text-sm text-warm-500 leading-relaxed">
          How issues are chosen, how opinion is labeled, and how to reply or ask for a correction are on the{' '}
          <Link to="/methodology" className="text-accent hover:underline">methodology page</Link>.
          The office is listed on{' '}
          <Link to="/who-represents-aventura" className="text-accent hover:underline">Who Represents Aventura</Link>.
          City Commission meetings are on{' '}
          <Link to="/aventura-watch" className="text-accent hover:underline">Aventura Watch</Link>.
        </p>
      </div>
    </section>
  );
}
