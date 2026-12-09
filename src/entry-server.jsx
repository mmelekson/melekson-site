import { renderToPipeableStream } from 'react-dom/server';
import { StaticRouter } from 'react-router';
import { Routes, Route } from 'react-router-dom';
import { Writable } from 'node:stream';
import Nav from './components/Nav';
import Hero from './components/Hero';
import HomeStory from './components/HomeStory';
import Book from './components/Book';
import Footer from './components/Footer';
import AboutPage from './components/AboutPage';
import Post from './components/Post';
import MediaPage from './components/MediaPage';
import WritingPage from './components/WritingPage';
import ReviewsPage from './components/ReviewsPage';
import UpdatesPage from './components/UpdatesPage';
import ContactPage from './components/ContactPage';
import MethodologyPage from './components/MethodologyPage';
import AventuraWatchPage from './components/AventuraWatchPage';
import WatchBrief from './components/WatchBrief';
import District106Page from './components/District106Page';
import District106Update from './components/District106Update';
import WhoRepresentsPage from './components/WhoRepresentsPage';
import TeachingPage from './components/TeachingPage';
import HealthcareAiPage from './components/HealthcareAiPage';
import CommunityPage from './components/CommunityPage';
import NotFound from './components/NotFound';

function HomePage() {
  return (
    <>
      <Hero />
      <HomeStory />
      <Book />
    </>
  );
}

function Shell({ url }) {
  return (
    <StaticRouter location={url}>
      <Nav />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/media" element={<MediaPage />} />
          <Route path="/writing" element={<WritingPage />} />
          <Route path="/writing/:slug" element={<Post />} />
          <Route path="/reviews" element={<ReviewsPage />} />
          <Route path="/updates" element={<UpdatesPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/methodology" element={<MethodologyPage />} />
          <Route path="/aventura-watch" element={<AventuraWatchPage />} />
          <Route path="/aventura-watch/:slug" element={<WatchBrief />} />
          <Route path="/district-106" element={<District106Page />} />
          <Route path="/district-106/:slug" element={<District106Update />} />
          <Route path="/who-represents-aventura" element={<WhoRepresentsPage />} />
          <Route path="/teaching" element={<TeachingPage />} />
          <Route path="/healthcare-ai" element={<HealthcareAiPage />} />
          <Route path="/community" element={<CommunityPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </StaticRouter>
  );
}

export function render(url) {
  return new Promise((resolve, reject) => {
    let html = '';
    let settled = false;
    const done = (error) => {
      if (settled) return;
      settled = true;
      if (error) reject(error);
      else resolve(html);
    };
    const writable = new Writable({
      write(chunk, _encoding, callback) {
        html += chunk.toString();
        callback();
      },
    });
    const { pipe } = renderToPipeableStream(<Shell url={url} />, {
      onAllReady() {
        pipe(writable);
        writable.on('finish', () => done());
        writable.on('error', done);
      },
      onError(error) {
        done(error);
      },
    });
  });
}
