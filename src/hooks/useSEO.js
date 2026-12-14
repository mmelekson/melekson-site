import { useEffect } from 'react';
import { OG_IMAGE } from '../lib/posts';

const defaults = {
  title: 'Myron Melekson — Aventura community builder and civic reporter',
  description: 'Myron Melekson is an Aventura community builder, a voice on AI and the economy, and a fact-first civic reporter.',
  ogTitle: 'Myron Melekson — Aventura community builder and civic reporter',
  ogDescription: 'Aventura community builder. A voice on AI and the economy. Fact-first civic reporting.',
  ogUrl: 'https://melekson.com',
  ogImage: OG_IMAGE,
  ogType: 'website',
};

function setMeta(selector, attr, value) {
  const el = document.querySelector(selector);
  if (el && value) el.setAttribute(attr, value);
}

export function useSEO({ title, description, ogTitle, ogDescription, ogUrl, ogImage, ogType } = {}) {
  useEffect(() => {
    const nextTitle = title || defaults.title;
    const nextDescription = description || defaults.description;
    const nextOgTitle = ogTitle || title || defaults.ogTitle;
    const nextOgDescription = ogDescription || description || defaults.ogDescription;
    const nextUrl = ogUrl || defaults.ogUrl;
    const nextImage = ogImage || defaults.ogImage;
    const nextType = ogType || defaults.ogType;

    document.title = nextTitle;
    setMeta('meta[name="description"]', 'content', nextDescription);
    setMeta('link[rel="canonical"]', 'href', nextUrl);
    setMeta('meta[property="og:title"]', 'content', nextOgTitle);
    setMeta('meta[property="og:description"]', 'content', nextOgDescription);
    setMeta('meta[property="og:url"]', 'content', nextUrl);
    setMeta('meta[property="og:type"]', 'content', nextType);
    setMeta('meta[property="og:image"]', 'content', nextImage);
    setMeta('meta[property="og:image:width"]', 'content', '1200');
    setMeta('meta[property="og:image:height"]', 'content', '630');
    setMeta('meta[property="og:image:alt"]', 'content', nextOgTitle);
    setMeta('meta[name="twitter:title"]', 'content', nextOgTitle);
    setMeta('meta[name="twitter:description"]', 'content', nextOgDescription);
    setMeta('meta[name="twitter:image"]', 'content', nextImage);

    return () => {
      document.title = defaults.title;
      setMeta('meta[name="description"]', 'content', defaults.description);
      setMeta('link[rel="canonical"]', 'href', `${defaults.ogUrl}/`);
      setMeta('meta[property="og:title"]', 'content', defaults.ogTitle);
      setMeta('meta[property="og:description"]', 'content', defaults.ogDescription);
      setMeta('meta[property="og:url"]', 'content', defaults.ogUrl);
      setMeta('meta[property="og:type"]', 'content', defaults.ogType);
      setMeta('meta[property="og:image"]', 'content', defaults.ogImage);
      setMeta('meta[property="og:image:width"]', 'content', '1200');
      setMeta('meta[property="og:image:height"]', 'content', '630');
      setMeta('meta[property="og:image:alt"]', 'content', 'Myron Melekson, Founder and CEO of Mpower');
      setMeta('meta[name="twitter:title"]', 'content', defaults.ogTitle);
      setMeta('meta[name="twitter:description"]', 'content', defaults.ogDescription);
      setMeta('meta[name="twitter:image"]', 'content', defaults.ogImage);
    };
  }, [title, description, ogTitle, ogDescription, ogUrl, ogImage, ogType]);
}
