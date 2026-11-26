import heroTunnelSrc from '../assets/images/hero_stadium_tunnel_1795552695613.jpg';
import bootsOnGrassSrc from '../assets/images/boots_on_grass_1795552696085.jpg';
import deskNotebookSrc from '../assets/images/desk_notebook_coffee_1795552696654.jpg';
import coachPortraitSrc from '../assets/images/coach_portrait_benjamin.jpg';
import pitchEveningSrc from '../assets/images/pitch_evening_calm_1795552697581.jpg';
import logoDarkSrc from '../assets/images/logo-dark.png';
import logoLightSrc from '../assets/images/logo-light.png';

export const logo = {
  // Dark marks for light surfaces, white marks for dark surfaces.
  dark: logoDarkSrc,
  light: logoLightSrc,
  alt: 'Beyond the Game Life Coaching. Mindset, purpose, performance, life beyond sport.',
};

export const images = {
  heroTunnel: {
    src: heroTunnelSrc,
    alt: 'Calm architectural stadium tunnel opening onto a sunlit green pitch',
  },
  bootsOnGrass: {
    src: bootsOnGrassSrc,
    alt: 'Leather football boots resting quietly on dewy morning grass beside the touchline',
  },
  deskNotebook: {
    src: deskNotebookSrc,
    alt: 'Quiet oak desk with a linen notebook, pen, and coffee cup in soft daylight',
  },
  coachPortrait: {
    src: coachPortraitSrc,
    alt: 'Benjamin Ocansey Ofosu, founder and coach of Beyond the Game, in a pale pink jacket and white shirt',
  },
  pitchEvening: {
    src: pitchEveningSrc,
    alt: 'Empty stadium pitch under a tranquil evening sky',
  },
};

export const navItems = [
  { id: 'home', label: 'Home', hash: '#home' },
  { id: 'coach', label: 'Meet Your Coach', hash: '#meet-your-coach' },
  { id: 'programme', label: 'The Programme', hash: '#the-programme' },
  { id: 'privacy', label: 'Your Privacy', hash: '#your-privacy' },
  { id: 'expect', label: 'What to Expect', hash: '#what-to-expect' },
  { id: 'faqs', label: 'FAQs', hash: '#faqs' },
];

export const CTA_LABEL = 'Arrange an Introductory Conversation';

export const spacePrinciples = [
  {
    number: '01',
    title: 'Your voice comes first',
    description: 'You decide what matters and where we focus.',
  },
  {
    number: '02',
    title: 'No performance pressure',
    description: 'Speak openly and at your own pace.',
  },
  {
    number: '03',
    title: 'Practical progress',
    description: 'Turn reflection into realistic steps that fit your life.',
  },
];

export const focusAreas = [
  {
    id: 'identity-beyond-football',
    title: 'Identity beyond football',
    subtitle: 'Who you are beyond your role as a player',
    category: 'foundations',
    categoryLabel: 'Self & Relationships',
    imageSrc: images.bootsOnGrass.src,
    imageAlt: images.bootsOnGrass.alt,
    imagePosition: 'object-center',
    reflectionPrompts: [
      'What values feel most true to you away from matchday expectations?',
      'How would you describe yourself when football is not in the room?',
    ],
  },
  {
    id: 'relationships-and-boundaries',
    title: 'Relationships and boundaries',
    subtitle: 'Family, friendships and healthy communication',
    category: 'foundations',
    categoryLabel: 'Self & Relationships',
    imageSrc: images.deskNotebook.src,
    imageAlt: images.deskNotebook.alt,
    imagePosition: 'object-left',
    reflectionPrompts: [
      'Which relationships deserve more deliberate presence and honesty?',
      'Where would clearer boundaries protect your peace of mind?',
    ],
  },
  {
    id: 'habits-and-decisions',
    title: 'Habits and decisions',
    subtitle: 'Everyday choices that shape your direction',
    category: 'foundations',
    categoryLabel: 'Self & Relationships',
    imageSrc: images.deskNotebook.src,
    imageAlt: images.deskNotebook.alt,
    imagePosition: 'object-right',
    reflectionPrompts: [
      'Which daily patterns genuinely support the person you want to be?',
      'What decisions have you been postponing that deserve calm attention?',
    ],
  },
  {
    id: 'balance-and-wellbeing',
    title: 'Balance and wellbeing',
    subtitle: 'Routines, pressure and what supports you',
    category: 'foundations',
    categoryLabel: 'Self & Relationships',
    imageSrc: images.heroTunnel.src,
    imageAlt: images.heroTunnel.alt,
    imagePosition: 'object-center',
    reflectionPrompts: [
      'What helps you decompress and reset after intense weeks?',
      'How do you notice when external noise is crowding out your own judgement?',
    ],
  },
  {
    id: 'purpose-and-future-plans',
    title: 'Purpose and future plans',
    subtitle: 'Ambitions during and beyond football',
    category: 'future',
    categoryLabel: 'Direction & Change',
    imageSrc: images.pitchEvening.src,
    imageAlt: images.pitchEvening.alt,
    imagePosition: 'object-center',
    reflectionPrompts: [
      'What interests or responsibilities are you drawn to alongside your career?',
      'What small steps now would make future seasons feel intentional?',
    ],
  },
  {
    id: 'change-and-uncertainty',
    title: 'Change and uncertainty',
    subtitle: 'Transitions approached with clarity and intention',
    category: 'future',
    categoryLabel: 'Direction & Change',
    imageSrc: images.bootsOnGrass.src,
    imageAlt: images.bootsOnGrass.alt,
    imagePosition: 'object-right',
    reflectionPrompts: [
      'How do you stay grounded during contract periods, moves, or time away from play?',
      'What remains steady for you when circumstances shift?',
    ],
  },
];

export const programmeStats = [
  { value: '6', label: 'months' },
  { value: '2', label: 'sessions per month' },
  { value: '12', label: 'sessions' },
  { value: '60', label: 'minutes approximately' },
];

export const journeySteps = [
  { number: '01', title: 'Know yourself', description: 'Identity, values and priorities' },
  { number: '02', title: 'Build your foundations', description: 'Routines, habits and decisions' },
  { number: '03', title: 'Strengthen your relationships', description: 'Communication and boundaries' },
  { number: '04', title: 'Handle change', description: 'Uncertainty and transitions' },
  { number: '05', title: 'Look ahead', description: 'Ambitions beyond the pitch' },
  { number: '06', title: 'Make it last', description: 'Review and plan what comes next' },
];

export const expectations = [
  {
    title: 'Your choice',
    description: 'Participation is voluntary. You decide what to work on.',
  },
  {
    title: 'Professional boundaries',
    description:
      'Personal development coaching. It is not therapy, medical treatment, financial advice or football performance coaching.',
  },
  {
    title: 'Faith is optional',
    description:
      'Christian spiritual mentoring is separate and available only if you request it.',
  },
];

export const expectationFaqs = [
  { question: 'Do I need a problem to start?', answer: 'No.' },
  {
    question: 'Is the first call a contract?',
    answer:
      'No, the introduction is not a coaching contract. Coaching begins only after the agreed onboarding process.',
  },
  {
    question: 'Are fees discussed?',
    answer: 'Yes, fees, scheduling and formal terms are discussed before you join.',
  },
];

export const contact = {
  name: 'Benjamin Ocansey Ofosu',
  email: 'bnofosu@yahoo.com',
  phone: '+44 7940 052675',
  phoneHref: 'tel:+447940052675',
};
