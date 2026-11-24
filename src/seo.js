export const pageMeta = {
  home: {
    title: 'Beyond the Game | Private Personal Development for Professional Footballers',
    description:
      'Private, one-to-one personal development coaching for professional footballers. Explore your goals, relationships and future beyond the game.',
    path: '/',
  },
  coach: {
    title: 'Meet Your Coach | Benjamin Ocansey Ofosu | Beyond the Game',
    description:
      'Meet Benjamin Ocansey Ofosu, founder and coach at Beyond the Game. Calm, judgement-free personal development coaching for professional footballers.',
    path: '/meet-your-coach',
  },
  programme: {
    title: 'The Programme | Six Months, Your Priorities | Beyond the Game',
    description:
      'A flexible six-month personal development programme of twelve one-to-one sessions shaped around your priorities, values and life beyond football.',
    path: '/the-programme',
  },
  privacy: {
    title: 'Your Privacy | Care and Discretion | Beyond the Game',
    description:
      'Your privacy matters. Information is treated with care and discretion and is not shared with clubs, agents or introducers without an appropriate basis.',
    path: '/your-privacy',
  },
  expect: {
    title: 'What to Expect | Clear Expectations | Beyond the Game',
    description:
      'Clear expectations from the start: voluntary participation, clear personal development coaching boundaries, optional faith mentoring and transparent terms.',
    path: '/what-to-expect',
  },
  faqs: {
    title: 'FAQs | Questions Answered Simply | Beyond the Game',
    description:
      'Answers to common questions about Beyond the Game, programme structure, confidentiality, coaching boundaries and arranging an introduction.',
    path: '/faqs',
  },
  begin: {
    title: 'Begin | Arrange an Introductory Conversation | Beyond the Game',
    description:
      'Arrange a short, informal introductory conversation with Benjamin Ocansey Ofosu to explore whether Beyond the Game is right for you.',
    path: '/begin',
  },
  'privacy-policy': {
    title: 'Privacy Policy | How We Look After Your Information | Beyond the Game',
    description:
      'Plain-English privacy policy explaining what personal information Beyond the Game collects, how it is used and how confidentiality is protected.',
    path: '/privacy-policy',
  },
  'for-agents': {
    title: 'For Agents & Clubs | Supporting Players | Beyond the Game',
    description:
      'How Beyond the Game works alongside agents and clubs whilst protecting player confidentiality, voluntary participation and clear coaching boundaries.',
    path: '/for-agents-and-clubs',
  },
  'thank-you': {
    title: 'Thank You | Beyond the Game',
    description:
      'Thank you for getting in touch with Beyond the Game. We will respond to arrange your introductory conversation.',
    path: '/thank-you',
    noindex: true,
  },
};

function setMeta(attr, key, content) {
  let el = document.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function applyPageMeta(page) {
  const meta = pageMeta[page];
  const url = `${window.location.origin}${meta.path}`;

  document.title = meta.title;
  setMeta('name', 'description', meta.description);
  setMeta('name', 'robots', meta.noindex ? 'noindex, nofollow' : 'index, follow');
  setMeta('property', 'og:title', meta.title);
  setMeta('property', 'og:description', meta.description);
  setMeta('property', 'og:url', url);
  setMeta('name', 'twitter:title', meta.title);
  setMeta('name', 'twitter:description', meta.description);

  let canonical = document.querySelector('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.setAttribute('rel', 'canonical');
    document.head.appendChild(canonical);
  }
  canonical.setAttribute('href', url);
}
