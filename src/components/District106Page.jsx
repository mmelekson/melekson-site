import { Link } from 'react-router-dom';
import { content } from '../data/content';
import { useFadeIn } from '../hooks/useFadeIn';
import { useSEO } from '../hooks/useSEO';

const covered = [
  'Public posts from the representative’s accounts for that week.',
  'Bills filed for the session, or a statement that none were found, with the House page.',
  'Floor and committee votes, or a statement that none were taken.',
];

export default function District106Page() {
  const ref = useFadeIn();
  useSEO({
    title: 'District 106 — Myron Melekson',
    description:
      'A weekly record of public posts, filed bills, and recorded votes by Rep. Lucia Báez-Geller, Florida House District 106.',
    ogUrl: 'https://melekson.com/district-106',
  });

  return (
    <section className="min-h-screen pt-40 pb-20 bg-warm-50" ref={ref}>
      <div className="max-w-3xl mx-auto px-6">
        <p className="fade-in text-sm font-medium text-warm-500 mb-3 tracking-wide uppercase">Series</p>
        <h1 className="fade-in font-heading text-4xl sm:text-5xl text-warm-900 mb-4">District 106</h1>
        <p className="fade-in text-warm-600 text-lg leading-relaxed mb-8">
          A weekly record for the Florida House member for District 106. It sticks to posts, bills, and votes that can be linked.
        </p>

        <div className="fade-in bg-white border border-warm-200 rounded-xl p-6 mb-8">
          <h2 className="font-heading text-2xl text-warm-900 mb-4">What each note covers</h2>
          <ul className="space-y-2 text-warm-700">
            {covered.map((item) => (
              <li key={item} className="flex gap-3">
                <span className="mt-2 w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <ul className="fade-in space-y-4 mb-8">
          {content.district106.updates.map((update) => (
            <li key={update.slug}>
              <Link to={`/district-106/${update.slug}`} className="font-heading text-2xl text-warm-900 hover:text-accent">
                {update.title}
              </Link>
              <p className="text-sm text-warm-500 mt-1">{update.date}</p>
            </li>
          ))}
        </ul>

        <p className="fade-in text-warm-600 leading-relaxed mb-8">
          How issues are chosen, how opinion is labeled, and how to reply or ask for a correction are on the{' '}
          <Link to="/methodology" className="text-accent hover:underline">methodology page</Link>.
          The office and the official House profile are on{' '}
          <Link to="/who-represents-aventura" className="text-accent hover:underline">Who Represents Aventura</Link>.
          City Commission meetings are on{' '}
          <Link to="/aventura-watch" className="text-accent hover:underline">Aventura Watch</Link>.
        </p>
      </div>
    </section>
  );
}
