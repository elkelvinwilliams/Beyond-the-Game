import { Mail, Phone } from 'lucide-react';
import { contact, CTA_LABEL } from '../data/content';
import Button from '../components/Button';
import Rule from '../components/Rule';
import Reveal from '../components/Reveal';
import PageHero from '../components/PageHero';

const principles = [
  {
    title: 'Player-led and voluntary',
    body: 'Beyond the Game is a private, one-to-one personal development programme for adult professional footballers. Participation is voluntary, and the player decides what matters and where sessions focus.',
  },
  {
    title: 'Care and discretion',
    body: 'Your information and a player’s conversations will not be shared with an introducer, club, agent or others without an appropriate basis. Safety and legal obligations can limit confidentiality, and we explain these before coaching begins.',
  },
  {
    title: 'Clear boundaries',
    body: 'This is personal development coaching. It is not therapy, medical treatment, financial advice or football performance coaching. It complements, rather than competes with, existing club and representation support.',
  },
];

export default function ForAgents({ onNavigate }) {
  return (
    <div>
      <PageHero boldLine="For Agents & Clubs" italicLine="Supporting the person behind the player." />

      <section className="bg-[#FFFFFF] py-20 md:py-28 px-6">
        <div className="mx-auto max-w-6xl space-y-16">
          <div className="divide-y divide-[#D9D9D9] border-y border-[#D9D9D9]">
            {principles.map((item, index) => (
              <Reveal
                key={item.title}
                delay={index * 0.08}
                className="py-10 sm:py-12 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-baseline"
              >
                <span className="md:col-span-2 font-serif text-3xl sm:text-4xl font-light text-[#8A8A8A] tabular-nums">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div className="md:col-span-4 space-y-2">
                  <h2 className="font-serif text-xl sm:text-2xl font-medium text-[#0A0A0A]">{item.title}</h2>
                </div>
                <p className="md:col-span-6 text-base text-[#0A0A0A]/80 leading-[1.75] font-normal">{item.body}</p>
              </Reveal>
            ))}
          </div>

          <Reveal
            delay={0.12}
            className="dark-grain rounded-[6px] bg-[#1C1C1C] text-[#FFFFFF] border border-[#FFFFFF]/15 p-8 sm:p-12 flex flex-col lg:flex-row lg:items-end justify-between gap-8"
          >
            <div className="relative z-10 space-y-4 max-w-xl">
              <Rule tone="light" className="w-10" />
              <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#FFFFFF]">Making an introduction</h2>
              <p className="text-sm sm:text-base text-[#FFFFFF]/80 font-light leading-relaxed">
                If you would like to discuss how Beyond the Game may support a player, please contact {contact.name}{' '}
                directly.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-6 text-sm">
                <a
                  href={`mailto:${contact.email}`}
                  className="inline-flex items-center gap-2 text-[#FFFFFF] underline decoration-[#8A8A8A] underline-offset-4 hover:decoration-[#FFFFFF] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#8A8A8A]" strokeWidth={1.5} />
                  <span>{contact.email}</span>
                </a>
                <a
                  href={contact.phoneHref}
                  className="inline-flex items-center gap-2 text-[#FFFFFF] hover:text-[#8A8A8A] transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#8A8A8A]" strokeWidth={1.5} />
                  <span>{contact.phone}</span>
                </a>
              </div>
            </div>
            <div className="relative z-10 shrink-0">
              <Button surface="dark" onClick={() => onNavigate('begin')}>
                {CTA_LABEL}
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
