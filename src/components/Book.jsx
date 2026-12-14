import { useState, useEffect, useCallback, useRef } from 'react';
import { content } from '../data/content';
import { useFadeIn } from '../hooks/useFadeIn';

const quotes = [
  "He stared at my screen for a moment. 'Why do you have the Matrix on your computer screen?' That was it. That was the whole comment. And in that moment — not angrily, not dramatically, just clearly — I thought: Why is this man managing me?",
  "For six to eight weeks, our team kept showing up without pay. They kept coming in, kept working. They believed in what we were building enough to show up for free when we had nothing left to give them. I don't know what to say about that except that it was one of the most humbling things I've ever witnessed.",
  "Everything I'm building right now — Mpower, the partnerships, the civic work — all of it is being built in the margins of a life that doesn't have many margins. And yet I keep building. That part hasn't changed.",
];

export default function Book() {
  const { book } = content;
  const ref = useFadeIn();
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const formRef = useRef(null);

  const next = useCallback(() => setCurrent(i => (i + 1) % quotes.length), []);
  const prev = () => setCurrent(i => (i - 1 + quotes.length) % quotes.length);

  useEffect(() => {
    if (paused || quotes.length <= 1) return;
    const timer = setInterval(next, 10000);
    return () => clearInterval(timer);
  }, [paused, next]);

  return (
    <section id="book" className="bg-warm-100 py-20" ref={ref}>
      <div className="mx-auto max-w-6xl px-6">
        <span className="fade-in mb-3 block text-xs font-medium uppercase tracking-[0.18em] text-accent">
          {book.status}
        </span>
        <h2 className="fade-in font-heading text-4xl font-medium text-warm-900 sm:text-6xl">
          Keep Building
        </h2>
        <p className="fade-in mb-12 mt-3 text-sm text-muted">From the book in progress</p>

        <div
          className="fade-in"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="min-h-[220px] flex items-center justify-center mb-10 px-4 sm:px-8">
            <p className="max-w-4xl text-left font-heading text-2xl font-medium leading-snug text-warm-800 sm:text-3xl">
              &ldquo;{quotes[current]}&rdquo;
            </p>
          </div>

          <div className="mb-10 flex items-center gap-6">
            <button
              onClick={prev}
              className="text-warm-400 hover:text-warm-100 transition-colors p-2 text-xl"
              aria-label="Previous quote"
            >
              ←
            </button>
            <div className="flex gap-2">
              {quotes.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`w-2 h-2 rounded-full transition-colors ${i === current ? 'bg-accent' : 'bg-warm-600 hover:bg-warm-400'}`}
                  aria-label={`Quote ${i + 1}`}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="text-warm-400 hover:text-warm-100 transition-colors p-2 text-xl"
              aria-label="Next quote"
            >
              →
            </button>
          </div>
        </div>

        <div className="fade-in border-t border-warm-200 pt-10">
          <p className="mb-8 max-w-2xl leading-relaxed text-warm-700">{book.teaser}</p>

          {submitted ? (
            <p className="text-warm-100 font-medium">You're on the list. I'll be in touch.</p>
          ) : (
            <form
              ref={formRef}
              action="https://formspree.io/f/xdayozlz"
              method="POST"
              onSubmit={async (e) => {
                e.preventDefault();
                const data = new FormData(formRef.current);
                await fetch('https://formspree.io/f/xdayozlz', { method: 'POST', body: data, headers: { Accept: 'application/json' } });
                setSubmitted(true);
              }}
              className="flex max-w-xl flex-col gap-3 sm:flex-row"
            >
              <input type="hidden" name="source" value="book-section" />
              <input
                type="email"
                name="email"
                placeholder="Your email"
                required
                className="flex-1 rounded-full border border-warm-200 bg-warm-50 px-4 py-2.5 text-sm text-warm-900 placeholder:text-muted focus:border-accent focus:outline-none"
              />
              <select
                name="interest"
                required
                className="rounded-full border border-warm-200 bg-warm-50 px-4 py-2.5 text-sm text-warm-900 focus:border-accent focus:outline-none"
              >
                <option value="">I want to…</option>
                <option value="pre-order">Pre-order the book</option>
                <option value="editor">Be an editor / early reader</option>
                <option value="both">Both</option>
              </select>
              <button
                type="submit"
                className="whitespace-nowrap rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-warm-50 transition-colors hover:bg-accent-light"
              >
                Count me in
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
