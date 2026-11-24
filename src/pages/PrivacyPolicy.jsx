import { contact, CTA_LABEL } from '../data/content';
import Button from '../components/Button';
import Rule from '../components/Rule';
import Reveal from '../components/Reveal';
import PageHero from '../components/PageHero';

const linkClasses =
  'text-[#0A0A0A] underline decoration-[#8A8A8A] underline-offset-4 hover:decoration-[#0A0A0A] transition-colors';

const sections = [
  {
    title: 'Who we are',
    content: (
      <>
        <p>
          Beyond the Game is run by Benjamin Ocansey Ofosu ([TBO Connect / registered business details to be
          confirmed]).
        </p>
        <p className="mt-3">
          Contact:{' '}
          <a href={`mailto:${contact.email}`} className={linkClasses}>
            {contact.email}
          </a>
          ,{' '}
          <a href={contact.phoneHref} className={`${linkClasses} tabular-nums`}>
            {contact.phone}
          </a>
          .
        </p>
      </>
    ),
  },
  {
    title: 'What information we collect',
    content: (
      <p>
        Only what you choose to send through the contact form (name, email, phone if given, preferred contact time,
        optional message), plus limited technical data if you accept analytics cookies.
      </p>
    ),
  },
  {
    title: 'Why we use it',
    content: <p>To reply to your enquiry and arrange an introductory conversation.</p>,
  },
  {
    title: 'Lawful basis',
    content: <p>[to be confirmed with a UK data protection adviser].</p>,
  },
  {
    title: 'Sensitive information',
    content: (
      <p>
        Please share only what you feel comfortable with. You do not need to include sensitive personal details in your
        message.
      </p>
    ),
  },
  {
    title: 'Who we share it with',
    content: (
      <p>
        We do not share your information with your introducer, club, agent or others without an appropriate basis.
        Service providers used to host the site or send email: [to be confirmed].
      </p>
    ),
  },
  {
    title: 'How long we keep it',
    content: <p>[Retention period to be confirmed with a UK data protection adviser.]</p>,
  },
];

export default function PrivacyPolicy({ onNavigate }) {
  return (
    <div>
      <PageHero boldLine="Privacy Policy" italicLine="How we look after your information." />

      <section className="bg-[#FFFFFF] py-20 md:py-28 px-6">
        <div className="mx-auto max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <Reveal className="lg:col-span-4 space-y-4 lg:sticky lg:top-28">
            <Rule className="w-10" />
            <p className="text-[11px] uppercase tracking-[0.14em] text-[#595959] font-medium">Last updated: [date]</p>
          </Reveal>

          <div className="lg:col-span-8 space-y-12">
            <div className="divide-y divide-[#D9D9D9] border-y border-[#D9D9D9]">
              {sections.map((section, index) => (
                <Reveal
                  key={section.title}
                  delay={Math.min(index * 0.06, 0.3)}
                  className="py-8 sm:py-10 grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-8 items-baseline"
                >
                  <span className="sm:col-span-2 font-serif text-2xl font-light text-[#8A8A8A] tabular-nums">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div className="sm:col-span-10 space-y-3">
                    <h2 className="font-serif text-xl sm:text-2xl font-medium text-[#0A0A0A]">{section.title}</h2>
                    <div className="text-base text-[#595959] leading-[1.75] font-normal">{section.content}</div>
                  </div>
                </Reveal>
              ))}
            </div>
            <Reveal delay={0.12}>
              <Button onClick={() => onNavigate('begin')}>{CTA_LABEL}</Button>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
