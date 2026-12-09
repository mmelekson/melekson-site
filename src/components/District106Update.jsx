import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { content } from '../data/content';
import { useSEO } from '../hooks/useSEO';
import { BriefBody } from './WatchBrief';

export default function District106Update() {
  const { slug } = useParams();
  const update = content.district106.updates.find((item) => item.slug === slug);
  const canonical = update ? `https://melekson.com/district-106/${update.slug}` : 'https://melekson.com/district-106';

  useSEO(
    update
      ? {
          title: `${update.title} — Myron Melekson`,
          description: update.excerpt,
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
            &larr; District 106
          </Link>
        </div>
      </div>
    );
  }

  return (
    <article className="min-h-screen pt-28 pb-20">
      <div className="max-w-3xl mx-auto px-6">
        <Link to="/district-106" className="inline-flex text-sm text-warm-500 hover:text-accent mb-8">
          &larr; District 106
        </Link>
        <p className="text-sm text-warm-400 mb-8">{update.date}</p>
        <BriefBody markdown={update.body} />
      </div>
    </article>
  );
}
