import { Check, Mail, Phone } from 'lucide-react';
import { contact } from '../data/content';
import Button from '../components/Button';
import Rule from '../components/Rule';
import Reveal from '../components/Reveal';
import PageHero from '../components/PageHero';

export default function ThankYou({ onNavigate }) {
  return (
    <div>
      <PageHero boldLine="Thank you." italicLine="Your message has been sent." />

      <section className="bg-[#FFFFFF] py-20 md:py-28 px-6">
        <div className="mx-auto max-w-3xl">
          <Reveal className="rounded-[6px] bg-[#FFFFFF] border border-[#D9D9D9] p-8 sm:p-12 space-y-6">
            <div className="w-11 h-11 rounded-[4px] bg-[#0A0A0A] text-[#FFFFFF] flex items-center justify-center">
              <Check className="w-5 h-5" strokeWidth={1.5} />
            </div>
            <Rule className="w-10" />
            <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#0A0A0A] leading-snug">
              Thank you. We will be in touch to arrange your introductory conversation.
            </h2>
            <p className="text-base text-[#595959] leading-relaxed font-normal">
              If you need to add anything further in the meantime, you can reach {contact.name} directly below.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-6 text-sm text-[#0A0A0A]">
              <a
                href={`mailto:${contact.email}`}
                className="inline-flex items-center gap-2 hover:opacity-75 transition-opacity underline decoration-[#8A8A8A] underline-offset-4"
              >
                <Mail className="w-4 h-4 text-[#595959]" strokeWidth={1.5} />
                <span>{contact.email}</span>
              </a>
              <a
                href={contact.phoneHref}
                className="inline-flex items-center gap-2 hover:opacity-75 transition-opacity tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#595959]" strokeWidth={1.5} />
                <span>{contact.phone}</span>
              </a>
            </div>
            <div className="pt-4">
              <Button onClick={() => onNavigate('home')}>Return to Home</Button>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
