import { Link } from 'react-router-dom';
import { useFadeIn } from '../hooks/useFadeIn';

export default function TeachingBlock() {
  const ref = useFadeIn();

  return (
    <section id="teaching" className="py-16" ref={ref}>
      <div className="max-w-3xl mx-auto px-6">
        <p className="fade-in text-sm font-medium text-muted mb-3 tracking-wide uppercase">Teaching</p>
        <h2 className="fade-in font-heading text-3xl text-warm-900 mb-4">In the classroom</h2>
        <div className="fade-in space-y-4 text-warm-700 leading-relaxed text-lg">
          <p>
            Joining Nova Southeastern University's H. Wayne Huizenga College of Business and Entrepreneurship as adjunct faculty in 2027 (OPS 3880 Operations Management).
          </p>
          <p>
            Cohort One of the Entrepreneur Certificate Program at The Business Center Miami ran June 15 to Aug 31, 2026. I was Lead Instructor and Curriculum Lead, Entrepreneur Certificate Program (Cohort One), The Business Center Miami. Cohort Two is being planned.
          </p>
        </div>
        <p className="fade-in mt-6">
          <Link to="/teaching" className="text-sm font-medium text-accent hover:underline">Teaching, in full</Link>
        </p>
      </div>
    </section>
  );
}
