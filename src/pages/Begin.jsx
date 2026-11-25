import { useState } from 'react';
import { motion } from 'motion/react';
import { LoaderCircle, Mail, Phone } from 'lucide-react';
import { EASE } from '../motion';
import { contact, CTA_LABEL } from '../data/content';
import Button from '../components/Button';
import Rule from '../components/Rule';
import Reveal from '../components/Reveal';
import PageHero from '../components/PageHero';

const serviceOptions = [
  'Private one-to-one sessions',
  'Introductory conversation',
  'Agreed check-ins',
  'Tailored activities',
  'Midpoint review',
  'Next-chapter plan',
  'Optional Christian spiritual mentoring',
  'Not sure yet',
];

const meetingOptions = ['Online', 'In person', 'No preference'];

const initialForm = {
  name: '',
  email: '',
  phone: '',
  preferredTime: 'Flexible',
  services: [],
  meetingPreference: '',
  message: '',
  consent: false,
  honeypot: '',
};

const fieldClasses =
  'peer w-full rounded-[4px] border border-[#D9D9D9] bg-[#F2F2F2] px-4 pt-6 pb-2.5 text-sm text-[#0A0A0A] transition-colors duration-200 focus:outline-none focus:border-[#0A0A0A] focus:bg-[#FFFFFF]';

const floatingLabel = (raised) =>
  `pointer-events-none absolute left-4 transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
    raised ? 'top-2 text-[11px] font-medium text-[#595959]' : 'top-4 text-sm text-[#595959]'
  }`;

const chipClasses = (selected) =>
  selected
    ? 'bg-[#0A0A0A] border-[#0A0A0A] text-[#FFFFFF] font-medium'
    : 'bg-[#F2F2F2] border-[#D9D9D9] text-[#0A0A0A] hover:border-[#0A0A0A] hover:bg-[#FFFFFF]';

export default function Begin({ onNavigate }) {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(false);
  const [focusedField, setFocusedField] = useState(null);

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Please enter your name.';
    if (!form.email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.consent) next.consent = 'Please confirm your consent so we can respond to your enquiry.';
    return next;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitError(false);
    if (form.honeypot.trim() !== '') return;
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length > 0) return;
    setSubmitting(true);
    try {
      // The prototype has no form backend wired up yet, so submissions
      // surface the direct-contact fallback instead of silently failing.
      throw new Error('Form endpoint not configured');
    } catch {
      setSubmitError(true);
    } finally {
      setSubmitting(false);
    }
  };

  const scrollToForm = () => {
    const section = document.getElementById('begin-form');
    if (section) section.scrollIntoView({ behavior: 'smooth' });
    const nameInput = document.getElementById('contact-name');
    if (nameInput) window.setTimeout(() => nameInput.focus(), 350);
  };

  const toggleService = (service) => {
    setForm((current) => {
      const has = current.services.includes(service);
      return {
        ...current,
        services: has ? current.services.filter((item) => item !== service) : [...current.services, service],
      };
    });
  };

  const toggleMeeting = (option) => {
    setForm((current) => ({
      ...current,
      meetingPreference: current.meetingPreference === option ? '' : option,
    }));
  };

  const isRaised = (field) => focusedField === field || !!String(form[field]).trim();

  return (
    <div>
      <PageHero boldLine="Let's begin" italicLine="with a conversation" />

      <section className="bg-[#FFFFFF] py-16 md:py-24 px-6 border-b border-[#D9D9D9]">
        <div className="mx-auto max-w-6xl space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#D9D9D9] border border-[#D9D9D9] rounded-[6px] overflow-hidden">
            <Reveal className="bg-[#FFFFFF] p-8 sm:p-10 space-y-4">
              <Rule className="w-10" />
              <h2 className="font-serif text-xl sm:text-2xl font-medium text-[#0A0A0A]">Nothing to prepare</h2>
              <p className="text-base text-[#595959] leading-[1.75] font-normal">
                Bring a question, a goal or simply your curiosity. Share only what you feel comfortable discussing.
              </p>
            </Reveal>
            <Reveal delay={0.1} className="bg-[#FFFFFF] p-8 sm:p-10 space-y-4">
              <Rule className="w-10" delay={0.1} />
              <h2 className="font-serif text-xl sm:text-2xl font-medium text-[#0A0A0A]">A chance to meet</h2>
              <p className="text-base text-[#595959] leading-[1.75] font-normal">
                We will arrange a short, informal introduction and decide together whether the programme fits.
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <p className="text-sm sm:text-base text-[#595959] max-w-3xl leading-relaxed font-normal">
              Fees, scheduling and formal terms are discussed before you join. This introduction is not a coaching
              contract. Coaching begins only after the agreed onboarding process.
            </p>
          </Reveal>
        </div>
      </section>

      <section id="begin-form" className="bg-[#F2F2F2] py-20 md:py-28 px-6">
        <div className="mx-auto max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <Reveal className="lg:col-span-7 rounded-[6px] bg-[#FFFFFF] border border-[#D9D9D9] p-7 sm:p-10">
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              <div className="hidden" aria-hidden="true">
                <label htmlFor="contact-company">Leave this field empty</label>
                <input
                  id="contact-company"
                  name="_gotcha"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.honeypot}
                  onChange={(event) => setForm({ ...form, honeypot: event.target.value })}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <div className="relative">
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      value={form.name}
                      onFocus={() => setFocusedField('name')}
                      onBlur={() => setFocusedField(null)}
                      onChange={(event) => {
                        setForm({ ...form, name: event.target.value });
                        if (errors.name) setErrors({ ...errors, name: undefined });
                      }}
                      placeholder=" "
                      className={fieldClasses}
                    />
                    <label htmlFor="contact-name" className={floatingLabel(isRaised('name'))}>
                      Name <span className="text-[#0A0A0A]">*</span>
                    </label>
                  </div>
                  {errors.name && (
                    <p className="mt-1.5 text-xs font-medium text-[#0A0A0A]" role="alert">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <div className="relative">
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      value={form.email}
                      onFocus={() => setFocusedField('email')}
                      onBlur={() => setFocusedField(null)}
                      onChange={(event) => {
                        setForm({ ...form, email: event.target.value });
                        if (errors.email) setErrors({ ...errors, email: undefined });
                      }}
                      placeholder=" "
                      className={fieldClasses}
                    />
                    <label htmlFor="contact-email" className={floatingLabel(isRaised('email'))}>
                      Email <span className="text-[#0A0A0A]">*</span>
                    </label>
                  </div>
                  {errors.email && (
                    <p className="mt-1.5 text-xs font-medium text-[#0A0A0A]" role="alert">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="relative">
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    value={form.phone}
                    onFocus={() => setFocusedField('phone')}
                    onBlur={() => setFocusedField(null)}
                    onChange={(event) => setForm({ ...form, phone: event.target.value })}
                    placeholder=" "
                    className={fieldClasses}
                  />
                  <label htmlFor="contact-phone" className={floatingLabel(isRaised('phone'))}>
                    Phone (optional)
                  </label>
                </div>

                <div className="relative">
                  <select
                    id="contact-time"
                    name="preferredTime"
                    value={form.preferredTime}
                    onFocus={() => setFocusedField('preferredTime')}
                    onBlur={() => setFocusedField(null)}
                    onChange={(event) => setForm({ ...form, preferredTime: event.target.value })}
                    className="w-full rounded-[4px] border border-[#D9D9D9] bg-[#F2F2F2] px-4 pt-6 pb-2.5 text-sm text-[#0A0A0A] transition-colors duration-200 focus:outline-none focus:border-[#0A0A0A] focus:bg-[#FFFFFF]"
                  >
                    <option value="Flexible">Flexible</option>
                    <option value="Morning (9:00 – 12:00)">Morning (9:00 – 12:00)</option>
                    <option value="Afternoon (12:00 – 17:00)">Afternoon (12:00 – 17:00)</option>
                    <option value="Evening (17:00 – 20:00)">Evening (17:00 – 20:00)</option>
                  </select>
                  <label
                    htmlFor="contact-time"
                    className="pointer-events-none absolute left-4 top-2 text-[11px] font-medium text-[#595959]"
                  >
                    Preferred contact time
                  </label>
                </div>
              </div>

              <fieldset className="space-y-3 pt-1">
                <legend className="block text-sm font-medium text-[#0A0A0A]">What would you like to explore?</legend>
                <p className="text-xs text-[#595959] leading-relaxed">
                  Optional. Choose anything that interests you. You can change your mind at any time.
                </p>
                <div className="flex flex-wrap gap-2.5 pt-1">
                  {serviceOptions.map((service) => {
                    const selected = form.services.includes(service);
                    return (
                      <button
                        key={service}
                        type="button"
                        role="checkbox"
                        aria-checked={selected}
                        aria-label={service}
                        onClick={() => toggleService(service)}
                        className={`min-h-[44px] max-w-full px-4 py-2.5 rounded-[4px] text-xs sm:text-sm text-left sm:text-center leading-snug border transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A0A0A] focus-visible:ring-offset-2 ${chipClasses(
                          selected,
                        )}`}
                      >
                        {service}
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              <div className="space-y-3">
                <span id="meeting-preference-label" className="block text-sm font-medium text-[#0A0A0A]">
                  How would you prefer to meet?
                </span>
                <div role="radiogroup" aria-labelledby="meeting-preference-label" className="flex flex-wrap gap-2.5">
                  {meetingOptions.map((option) => {
                    const selected = form.meetingPreference === option;
                    return (
                      <button
                        key={option}
                        type="button"
                        role="radio"
                        aria-checked={selected}
                        aria-label={option}
                        onClick={() => toggleMeeting(option)}
                        className={`min-h-[44px] px-5 py-2.5 rounded-[4px] text-xs sm:text-sm border transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A0A0A] focus-visible:ring-offset-2 ${chipClasses(
                          selected,
                        )}`}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>
                <p className="text-xs text-[#595959] pt-0.5">Please share only what you feel comfortable with.</p>
              </div>

              <div>
                <div className="relative">
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    value={form.message}
                    onFocus={() => setFocusedField('message')}
                    onBlur={() => setFocusedField(null)}
                    onChange={(event) => setForm({ ...form, message: event.target.value })}
                    placeholder=" "
                    className="peer w-full rounded-[4px] border border-[#D9D9D9] bg-[#F2F2F2] px-4 pt-7 pb-3 text-sm text-[#0A0A0A] transition-colors duration-200 focus:outline-none focus:border-[#0A0A0A] focus:bg-[#FFFFFF] resize-y"
                  />
                  <label htmlFor="contact-message" className={floatingLabel(isRaised('message'))}>
                    Short message (optional)
                  </label>
                </div>
                <p className="mt-1.5 text-xs text-[#595959]">Share only what you feel comfortable with</p>
              </div>

              <div>
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.consent}
                    onChange={(event) => {
                      setForm({ ...form, consent: event.target.checked });
                      if (errors.consent) setErrors({ ...errors, consent: undefined });
                    }}
                    className="mt-1 h-4 w-4 rounded-[2px] border-[#0A0A0A] accent-[#0A0A0A] focus:ring-[#0A0A0A]"
                  />
                  <span className="text-xs sm:text-sm text-[#0A0A0A]/80 leading-relaxed">
                    I consent to my details being used solely to arrange an introductory conversation, in confidence
                    and in line with our{' '}
                    <button
                      type="button"
                      onClick={(event) => {
                        event.preventDefault();
                        onNavigate('privacy-policy');
                      }}
                      className="text-[#0A0A0A] underline decoration-[#8A8A8A] underline-offset-4 hover:decoration-[#0A0A0A] transition-colors"
                    >
                      Privacy Policy
                    </button>
                    .
                  </span>
                </label>
                {errors.consent && (
                  <p className="mt-1.5 text-xs font-medium text-[#0A0A0A]" role="alert">
                    {errors.consent}
                  </p>
                )}
              </div>

              {submitError && (
                <motion.div
                  role="alert"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, ease: EASE }}
                  className="rounded-[4px] border border-[#0A0A0A] bg-[#F2F2F2] px-4 py-3 text-sm text-[#0A0A0A]"
                >
                  Something went wrong. Please email{' '}
                  <a href={`mailto:${contact.email}`} className="font-medium underline underline-offset-4 hover:opacity-75">
                    {contact.email}
                  </a>{' '}
                  directly.
                </motion.div>
              )}

              <div className="pt-2">
                <Button type="submit" disabled={submitting}>
                  {submitting ? (
                    <>
                      <LoaderCircle className="w-4 h-4 animate-spin" />
                      <span>Sending request...</span>
                    </>
                  ) : (
                    CTA_LABEL
                  )}
                </Button>
              </div>
            </form>
          </Reveal>

          <Reveal
            delay={0.12}
            className="dark-grain lg:col-span-5 rounded-[6px] bg-[#1C1C1C] text-[#FFFFFF] border border-[#FFFFFF]/15 p-8 sm:p-10 space-y-8"
          >
            <div className="relative z-10 space-y-3">
              <Rule tone="light" className="w-10" delay={0.12} />
              <h2 className="font-serif text-xl sm:text-2xl font-medium text-[#FFFFFF]">Direct contact</h2>
              <p className="text-sm text-[#FFFFFF]/75 font-light leading-relaxed">
                You are also welcome to get in touch directly by email or phone.
              </p>
            </div>
            <div className="relative z-10 space-y-5 pt-6 border-t border-[#FFFFFF]/15">
              <div>
                <p className="text-[11px] uppercase tracking-[0.14em] text-[#8A8A8A] mb-1">Coach</p>
                <p className="text-base font-medium text-[#FFFFFF]">{contact.name}</p>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#8A8A8A] mt-1 shrink-0" strokeWidth={1.5} />
                <div>
                  <p className="text-[11px] uppercase tracking-[0.14em] text-[#8A8A8A] mb-0.5">Email</p>
                  <a
                    href={`mailto:${contact.email}`}
                    className="text-sm sm:text-base text-[#FFFFFF] underline decoration-[#8A8A8A]/70 underline-offset-4 hover:decoration-[#FFFFFF] transition-colors break-words"
                  >
                    {contact.email}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#8A8A8A] mt-1 shrink-0" strokeWidth={1.5} />
                <div>
                  <p className="text-[11px] uppercase tracking-[0.14em] text-[#8A8A8A] mb-0.5">Telephone</p>
                  <a
                    href={contact.phoneHref}
                    className="text-sm sm:text-base text-[#FFFFFF] hover:text-[#8A8A8A] transition-colors tabular-nums"
                  >
                    {contact.phone}
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="dark-grain bg-[#0A0A0A] text-[#FFFFFF] border-t border-[#FFFFFF]/15 py-20 md:py-28 px-6">
        <Reveal className="relative z-10 mx-auto max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7 space-y-6">
            <Rule tone="light" className="w-12" />
            <h2 className="font-serif text-3xl sm:text-4xl md:text-[46px] leading-[1.1] tracking-tight text-balance">
              <span className="block font-medium">There is more to your story</span>
              <span className="block font-light italic text-[#FFFFFF]/85 mt-1">than the game you play.</span>
            </h2>
          </div>
          <div className="lg:col-span-5 flex lg:justify-end">
            <Button surface="dark" onClick={scrollToForm}>
              {CTA_LABEL}
            </Button>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
