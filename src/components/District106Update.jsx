import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { content } from '../data/content';
import { readingMinutes } from '../data/district-106';
import { useSEO } from '../hooks/useSEO';

function Cited({ text }) {
  const parts = text.split(/(\[\d+\])/g);
  return parts.map((part, index) => {
    const match = part.match(/^\[(\d+)\]$/);
    if (!match) return <span key={index}>{part}</span>;
    const n = match[1];
    return (
      <a key={index} href={`#source-${n}`} className="ml-0.5 text-accent align-super text-xs font-medium hover:underline">
        {n}
      </a>
    );
  });
}

export default function District106Update() {
  const { slug } = useParams();
  const update = content.district106.updates.find((item) => item.slug === slug);
  const canonical = update ? `https://melekson.com/district-106/${update.slug}` : 'https://melekson.com/district-106';

  useSEO(
    update
      ? {
          title: `${update.title} — Myron Melekson`,
          description: update.description,
          ogUrl: canonical,
        }
      : {}
  );

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!update) {
    return (
      <div className="min-h-screen flex items-center justify-center px-6">
        <div className="text-center">
          <p className="font-heading text-2xl text-warm-900 mb-4">Note not found</p>
          <Link to="/district-106" className="text-accent font-medium hover:underline">
            &larr; HD 106 Watch
          </Link>
        </div>
      </div>
    );
  }

  const minutes = readingMinutes(update);
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: update.title,
    description: update.description,
    datePublished: update.datePublished,
    dateModified: update.dateModified,
    author: {
      '@type': 'Person',
      name: 'Myron Melekson',
      url: 'https://melekson.com',
    },
    publisher: {
      '@type': 'Person',
      name: 'Myron Melekson',
      url: 'https://melekson.com',
    },
    mainEntityOfPage: canonical,
    url: canonical,
    inLanguage: 'en-US',
  };

  return (
    <article className="min-h-screen bg-warm-50 pt-28 pb-20">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="max-w-2xl mx-auto px-6">
        <Link to="/district-106" className="inline-flex text-sm text-warm-500 hover:text-accent mb-8">
          &larr; HD 106 Watch
        </Link>

        <header className="mb-8">
          <p className="text-sm font-medium uppercase tracking-wide text-warm-500 mb-3">House District 106</p>
          <h1 className="font-heading text-4xl sm:text-5xl text-warm-900 leading-tight mb-4">{update.title}</h1>
          <p className="text-lg text-warm-600 leading-relaxed mb-5">{update.description}</p>
          <p className="text-sm text-warm-500">
            <a href="https://melekson.com" className="text-warm-800 hover:text-accent">Myron Melekson</a>
            <span className="mx-2 text-warm-300">·</span>
            <time dateTime={update.datePublished}>{update.date}</time>
            <span className="mx-2 text-warm-300">·</span>
            {minutes} min read
          </p>
        </header>

        <div className="space-y-5 text-lg text-warm-800 leading-relaxed">
          {update.paragraphs.map((paragraph) => (
            <p key={paragraph}>
              <Cited text={paragraph} />
            </p>
          ))}
        </div>

        <aside className="my-10 border-l-4 border-accent bg-white px-5 py-6 sm:px-6 rounded-r-xl">
          <p className="text-sm font-medium uppercase tracking-wide text-accent mb-3">My take</p>
          <p className="font-heading text-2xl sm:text-3xl text-warm-900 leading-snug">
            <Cited text={update.take[0]} />
          </p>
          <div className="mt-4 space-y-4 text-base text-warm-700 leading-relaxed">
            {update.take.slice(1).map((paragraph) => (
              <p key={paragraph}>
                <Cited text={paragraph} />
              </p>
            ))}
          </div>
        </aside>

        <p className="text-base text-warm-700 leading-relaxed">{update.disclosure}</p>

        <section className="mt-12 pt-8 border-t border-warm-200">
          <h2 className="font-heading text-2xl text-warm-900 mb-4">Sources</h2>
          <ol className="space-y-4">
            {update.sources.map((source) => (
              <li key={source.n} id={`source-${source.n}`} className="text-sm text-warm-600 leading-relaxed scroll-mt-24">
                <span className="text-warm-400 mr-2">{source.n}.</span>
                <a href={source.href} target="_blank" rel="noopener noreferrer" className="text-accent hover:underline break-words">
                  {source.label}
                </a>
                {source.note ? <span> {source.note}</span> : null}
              </li>
            ))}
          </ol>
        </section>

        <p className="mt-10 text-sm text-warm-500 leading-relaxed">
          An official named here has a standing right of reply at{' '}
          <a href="mailto:myron@melekson.com" className="text-accent hover:underline">myron@melekson.com</a>.
          How issues are chosen, how opinion is labeled, and how corrections are logged are on the{' '}
          <Link to="/methodology" className="text-accent hover:underline">methodology page</Link>.
        </p>
      </div>
    </article>
  );
}
