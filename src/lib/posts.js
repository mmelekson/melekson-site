const MONTHS = {
  january: 0,
  february: 1,
  march: 2,
  april: 3,
  may: 4,
  june: 5,
  july: 6,
  august: 7,
  september: 8,
  october: 9,
  november: 10,
  december: 11,
};

export function toIsoDate(dateStr) {
  const match = String(dateStr).match(/([A-Za-z]+)\s+(\d{1,2}),\s*(\d{4})/);
  if (!match) return undefined;
  const month = MONTHS[match[1].toLowerCase()];
  if (month == null) return undefined;
  const day = String(match[2]).padStart(2, '0');
  return `${match[3]}-${String(month + 1).padStart(2, '0')}-${day}`;
}

function timestamp(dateStr) {
  const iso = toIsoDate(dateStr);
  return iso ? Date.parse(`${iso}T00:00:00Z`) : 0;
}

export function postsNewestFirst(posts) {
  return [...posts].sort((a, b) => timestamp(b.date) - timestamp(a.date));
}

export const OG_IMAGE = 'https://melekson.com/og/default.png';

export function postOgImage(slug) {
  return `https://melekson.com/og/writing/${slug}.png`;
}
