import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useSEO } from '../hooks/useSEO';

const links = [
  { label: 'Writing', href: '/writing' },
  { label: 'Aventura Watch', href: '/aventura-watch' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

export default function NotFound() {
  useSEO({
    title: 'Page not found — Myron Melekson',
    description: "This page isn't on melekson.com.",
    ogUrl: 'https://melekson.com/',
  });

  useEffect(() => {
    const robots = document.querySelector('meta[name="robots"]');
    const previous = robots?.getAttribute('content');
    if (robots) robots.setAttribute('content', 'noindex');
    return () => {
      if (robots && previous) robots.setAttribute('content', previous);
    };
  }, []);

  return (
    <section className="min-h-screen bg-warm-50 px-6 pb-20 pt-32">
      <div className="mx-auto max-w-xl">
        <img src="/favicon.svg" alt="" className="mb-8 h-12 w-12 rounded-lg" />
        <p className="mb-3 text-sm font-medium uppercase tracking-widest text-muted">404</p>
        <h1 className="mb-4 font-heading text-4xl text-warm-900 sm:text-5xl">Page not found</h1>
        <p className="mb-8 text-lg leading-relaxed text-warm-700">
          This page isn&apos;t on melekson.com. The writing, the civic briefs, and the contact page are still here.
        </p>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
          <Link
            to="/"
            className="inline-flex items-center rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-warm-50 transition-colors hover:bg-accent-light"
          >
            Back home
          </Link>
          {links.map((link) => (
            <Link key={link.href} to={link.href} className="text-sm font-medium text-accent hover:underline">
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
