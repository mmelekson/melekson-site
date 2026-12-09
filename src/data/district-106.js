export const district106 = {
  updates: [
    {
      slug: '2026-12-07',
      date: 'December 7, 2026',
      datePublished: '2026-12-07',
      dateModified: '2026-12-09',
      title: 'A quiet week in House District 106',
      description:
        'Rep. Lucia Báez-Geller’s week of November 30 to December 7, 2026: holiday posts across House District 106, no bills filed for the 2027 session, and what I want to see next.',
      paragraphs: [
        'I watch House District 106, the coastal Miami-Dade seat that includes Miami Beach, Aventura, Sunny Isles Beach, and Golden Beach, along with Surfside, Bal Harbour, Bay Harbor Islands, and the other towns on that shore. [1] North Beach is the Miami Beach neighborhood in her December 6 post.',
        'The week of November 30 to December 7 was a holiday week for Rep. Lucia Báez-Geller. [13] She posted from both @repbaezgeller and @luciabaezgeller. The posts matched, so I am counting each one once. [2] [3]',
        'On December 6 she wrote about Normandy Fountain’s Festival of Lights. The post mentions lighting the menorah and the fountain, live music, and an evening that brought the North Beach community together. [4] On December 5 she posted about a wonderful first night of Hanukkah. [5] On December 4 she wished a happy Hanukkah. [6] On November 30 she congratulated Mayor Howard Weinberg and Commissioners Orlinsky, Kruss, and Bloom after Aventura’s swearing-in, and said she looks forward to working with them. [7]',
        'I read the posts for the week. I did not find one on antisemitism, Israel, security, schools, taxes, or condo and HOA law.',
        'Her House page for the 2027 regular session, which I read on December 9, lists no bill she is sponsoring and no bill she has co-sponsored. [8] I do not have a floor vote or a committee vote to report for this week. The regular session is still ahead of us.',
        'This next line is a campaign statement, not a bill on file. During the race she told Florida Politics that her first bill would require property insurers seeking a rate increase to show how premium dollars are used, including claims, reinsurance, executive pay, reserves, and transfers to related companies. [9]',
      ],
      take: [
        'The holiday posts are nice. Hanukkah and a swearing-in are part of life in this district. A greeting is not a bill.',
        'Nothing is filed for 2027 yet. I want the state Nonprofit Security Grant Program funded again. The Division of Emergency Management says it is no longer taking applications for the 2023 round, and that page does not show a later round. [10] The law is repealed on January 1, 2028, unless the Legislature reenacts it. [11] Jewish day schools and synagogues here need security money they can plan on. I also want help for cities dealing with the revenue loss from Amendment 3, which raises the homestead exemption on non-school taxes to $150,000 in 2027 and $250,000 in 2028. [12] Condo owners and other homeowners still need relief on property insurance.',
      ],
      disclosure: 'Disclosure: Myron is considering a future run for this seat.',
      sources: [
        {
          n: 1,
          label: 'Cities inside House District 106',
          href: 'https://www.electionwrld.com/fl/house/106',
          note: 'Census-based place list, read November 1, 2026. Includes Miami Beach, Aventura, Sunny Isles Beach, Golden Beach, Surfside, Bal Harbour, and Bay Harbor Islands.',
        },
        {
          n: 2,
          label: '@repbaezgeller',
          href: 'https://x.com/repbaezgeller',
          note: 'Official account. Posts this week matched the personal account.',
        },
        {
          n: 3,
          label: '@luciabaezgeller',
          href: 'https://x.com/luciabaezgeller',
          note: 'Personal account. Same posts as @repbaezgeller this week.',
        },
        {
          n: 4,
          label: 'December 6 post, Festival of Lights',
          href: 'https://x.com/repbaezgeller/status/2129692444224561211',
          note: 'Normandy Fountain, North Beach.',
        },
        {
          n: 5,
          label: 'December 5 post, first night of Hanukkah',
          href: 'https://x.com/repbaezgeller/status/2129049019364102530',
          note: '',
        },
        {
          n: 6,
          label: 'December 4 post, Hanukkah greeting',
          href: 'https://x.com/repbaezgeller/status/2128918090444673243',
          note: '',
        },
        {
          n: 7,
          label: 'November 30 post, Aventura swearing-in',
          href: 'https://x.com/repbaezgeller/status/2127523836346396947',
          note: 'Mayor Weinberg and Commissioners Orlinsky, Kruss, and Bloom.',
        },
        {
          n: 8,
          label: 'Sponsored bills, 2027 Regular Session',
          href: 'https://www.flhouse.gov/Sections/Representatives/sponsoredbills.aspx?MemberId=5098&SessionId=126',
          note: 'Read December 9, 2026. No first-named bills and no co-sponsored bills.',
        },
        {
          n: 9,
          label: 'Campaign statement in Florida Politics',
          href: 'https://floridapolitics.com/archives/812300-hd-106-candidate-lucia-baez-geller-i-have-stood-up-to-ron-desantis-before/',
          note: 'Campaign answer about a first bill. Not an official filing.',
        },
        {
          n: 10,
          label: 'Florida Nonprofit Security Grant Program',
          href: 'https://www.floridadisaster.org/dem/finance/grants-unit/state-nonprofit-security-grant-program/',
          note: 'The Division of Emergency Management says it is no longer accepting applications for the 2023 round.',
        },
        {
          n: 11,
          label: 'Fla. Stat. § 252.3712',
          href: 'https://www.flsenate.gov/Laws/Statutes/2026/252.3712',
          note: 'Repealed January 1, 2028, unless the Legislature reenacts it. Grants can go to houses of worship and schools.',
        },
        {
          n: 12,
          label: 'Amendment 3 homestead exemption',
          href: 'https://www.wlrn.org/government-politics/2026-12-08/read-the-bills-desantis-office-drafted-to-fortify-amendment-3',
          note: 'Raises the non-school homestead exemption to $150,000 in 2027 and $250,000 in 2028, which cuts local property-tax revenue.',
        },
        {
          n: 13,
          label: 'Official House profile',
          href: 'https://www.flhouse.gov/Sections/Representatives/details.aspx?MemberId=5098&LegislativeTermId=92',
          note: 'Rep. Lucia Báez-Geller, District 106.',
        },
      ],
    },
  ],
};

export function readingMinutes(update) {
  const text = [...update.paragraphs, ...update.take, update.disclosure].join(' ');
  const words = text.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}
