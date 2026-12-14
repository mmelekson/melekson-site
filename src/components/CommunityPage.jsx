import { Link } from 'react-router-dom';
import { useFadeIn } from '../hooks/useFadeIn';
import { useSEO } from '../hooks/useSEO';
import { communityPhotos } from '../data/photos';
import { PhotoGallery } from './PhotoGallery';

export default function CommunityPage() {
  const ref = useFadeIn();
  useSEO({
    title: 'Community — Myron Melekson',
    description:
      'Community roles: Greater North Miami Chamber of Commerce Board of Directors, Aventura Marketing Council, Aventura Tech Council, Hack Aventura, and the Russian-Speaking American Chamber of South Florida.',
    ogUrl: 'https://melekson.com/community',
  });

  return (
    <section className="min-h-screen pt-40 pb-20 bg-warm-50" ref={ref}>
      <div className="max-w-5xl mx-auto px-6">
        <div className="max-w-3xl">
        <p className="fade-in text-sm font-medium text-muted mb-3 tracking-wide uppercase">Community</p>
        <h1 className="fade-in font-heading text-4xl sm:text-5xl text-warm-900 mb-4">Community</h1>
        <p className="fade-in text-warm-600 text-lg leading-relaxed mb-10">
          Boards, chambers, and student builders in and around Aventura.
        </p>

        <div className="space-y-6">
          <section className="fade-in bg-white border border-warm-200 rounded-xl p-6">
            <h2 className="font-heading text-2xl text-warm-900 mb-2">Greater North Miami Chamber of Commerce</h2>
            <p className="text-warm-700 leading-relaxed">Board of Directors, Greater North Miami Chamber of Commerce.</p>
            <p className="mt-3 text-sm">
              <a href="https://greaternorthmiami.org/" className="text-accent hover:underline" target="_blank" rel="noopener noreferrer">greaternorthmiami.org</a>
            </p>
          </section>

          <section className="fade-in bg-white border border-warm-200 rounded-xl p-6">
            <h2 className="font-heading text-2xl text-warm-900 mb-2">Aventura Marketing Council / Chamber of Commerce</h2>
            <p className="text-warm-700 leading-relaxed">Member.</p>
          </section>

          {/* TODO(myron): "Champion" is not a confirmed formal title. Confirm the role at the Aventura Tech Council. */}
          <section className="fade-in bg-white border border-warm-200 rounded-xl p-6">
            <h2 className="font-heading text-2xl text-warm-900 mb-2">Aventura Tech Council</h2>
            <p className="text-warm-700 leading-relaxed">Champion.</p>
          </section>

          <section className="fade-in bg-white border border-warm-200 rounded-xl p-6">
            <h2 className="font-heading text-2xl text-warm-900 mb-2">Hack Aventura</h2>
            <p className="text-warm-700 leading-relaxed">
              Hack Aventura (June 2026) was a Don Soffer Aventura High School hackathon hosted at Picadillo in North Miami.
            </p>
          </section>

          <section className="fade-in bg-white border border-warm-200 rounded-xl p-6">
            <h2 className="font-heading text-2xl text-warm-900 mb-2">Russian-Speaking American Chamber of South Florida</h2>
            <p className="text-warm-700 leading-relaxed">Member.</p>
            <p className="mt-3 text-sm">
              <a href="https://racsouthflorida.com" className="text-accent hover:underline" target="_blank" rel="noopener noreferrer">racsouthflorida.com</a>
            </p>
          </section>
        </div>
        </div>

        <h2 className="font-heading text-2xl text-warm-900 mt-14">Photographs</h2>
        <PhotoGallery
          items={communityPhotos}
          sizes="(min-width: 1024px) 480px, (min-width: 640px) 45vw, 100vw"
          className="mt-6 grid gap-6 sm:grid-cols-2"
        />

        <p className="fade-in mt-10 text-sm text-muted">
          Civic reporting is separate: <Link to="/aventura-watch" className="text-accent hover:underline">Aventura Watch</Link>
          {' and '}
          <Link to="/who-represents-aventura" className="text-accent hover:underline">Who Represents Aventura</Link>.
        </p>
      </div>
    </section>
  );
}
