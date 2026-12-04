import { useState, type FormEvent } from 'react';
import { CheckCircle2, Clock, Phone } from 'lucide-react';
import type { SiteContent } from '../data/siteContent';
import { Reveal } from './Reveal';

interface FormValues {
  name: string;
  phone: string;
  preferredDate: string;
  message: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
}

const INITIAL_VALUES: FormValues = {
  name: '',
  phone: '',
  preferredDate: '',
  message: '',
};

interface ContactSectionProps {
  contact: SiteContent['contact'];
}

export function ContactSection({ contact }: ContactSectionProps) {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedData, setSubmittedData] = useState<FormValues | null>(null);

  const telHref = `tel:${contact.phone.replace(/[^+\d]/g, '')}`;

  const validate = (data: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!data.name.trim()) {
      nextErrors.name = 'Bitte geben Sie Ihren Namen ein.';
    }
    const cleanedPhone = data.phone.trim();
    if (!cleanedPhone) {
      nextErrors.phone = 'Bitte geben Sie eine Telefonnummer für Rückfragen an.';
    } else if (!/^[+\d\s()/-]{6,}$/.test(cleanedPhone)) {
      nextErrors.phone = 'Bitte prüfen Sie das Format Ihrer Telefonnummer.';
    }
    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmittedData({ ...values });
  };

  const handleReset = () => {
    setValues(INITIAL_VALUES);
    setErrors({});
    setSubmittedData(null);
  };

  return (
    <section
      id="kontakt"
      className="border-b border-[#E6DFD5] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Phone & Opening Hours */}
          <Reveal className="lg:col-span-5">
            <p className="text-xs font-medium tracking-[0.14em] text-[#7E5C2E] uppercase">
              Termin &amp; Beratung
            </p>
            <h2 className="mt-4 font-serif text-4xl font-semibold tracking-tight text-[#241F1C] sm:text-5xl">
              Kontakt
            </h2>
            <p className="mt-5 text-sm leading-[1.75] text-[#5A524B] sm:text-base">
              Vereinbaren Sie Ihren Wunschtermin gerne telefonisch oder senden
              Sie uns eine unverbindliche Anfrage über das Formular.
            </p>

            {/* Phone & Hours Card */}
            <div className="mt-9 rounded-xl border border-[#E2DAD0] bg-[#FFFFFF] p-7 shadow-[0_6px_30px_-14px_rgba(36,31,28,0.06)]">
              <div className="flex items-center gap-2.5 text-xs font-medium tracking-[0.1em] text-[#6A625B] uppercase">
                <Phone className="h-3.5 w-3.5 text-[#7E5C2E]" aria-hidden="true" />
                <span>Telefon</span>
              </div>
              <a
                href={telHref}
                className="mt-2.5 inline-block font-serif text-3xl font-semibold tabular-nums text-[#241F1C] transition-colors duration-200 hover:text-[#7E5C2E] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7E5C2E]"
              >
                {contact.phone}
              </a>

              {/* Opening Hours */}
              <div className="mt-7 border-t border-[#EDE6DC] pt-6">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs font-medium tracking-[0.1em] text-[#6A625B] uppercase">
                    <Clock className="h-3.5 w-3.5 text-[#7E5C2E]" aria-hidden="true" />
                    <span>Öffnungszeiten</span>
                  </div>
                  <span className="text-xs font-medium text-[#7E5C2E]">
                    Beispielzeiten
                  </span>
                </div>

                <dl className="mt-4 space-y-3 text-sm">
                  {contact.openingHours.map((entry, idx) => (
                    <div
                      key={`${entry.day}-${idx}`}
                      className="flex items-baseline justify-between gap-4"
                    >
                      <dt className="text-[#4A423C]">{entry.day}</dt>
                      <dd className="font-medium tabular-nums text-[#241F1C]">
                        {entry.hours}
                      </dd>
                    </div>
                  ))}
                </dl>

                <p className="mt-5 text-xs text-[#6A625B]">
                  Hinweis: Die angegebenen Öffnungszeiten dienen als Beispiel
                  für diese Vorlage.
                </p>
              </div>
            </div>
          </Reveal>

          {/* Right Column: Frontend-only Contact Form */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <div className="rounded-xl border border-[#E2DAD0] bg-[#FFFFFF] p-7 shadow-[0_6px_30px_-14px_rgba(36,31,28,0.06)] sm:p-10">
              <div className="border-b border-[#EDE6DC] pb-5">
                <h3 className="font-serif text-3xl font-semibold text-[#241F1C]">
                  Terminanfrage senden
                </h3>
                <p className="mt-1.5 text-xs text-[#6A625B]">
                  Demo-Formular (statische Vorlage ohne Serverversand)
                </p>
                <p
                  role="note"
                  className="mt-4 rounded-lg border border-[#D9C9A8] bg-[#FBF3E1] px-4 py-3 text-sm font-medium text-[#5E4520]"
                >
                  Demo, keine Terminanfrage möglich. Es werden keine Daten
                  gesendet oder gespeichert. Bitte telefonisch Kontakt
                  aufnehmen, sobald die echte Website online ist.
                </p>
              </div>

              {submittedData ? (
                <div
                  role="status"
                  className="mt-7 rounded-xl border border-[#D7CFC3] bg-[#FAF7F2] p-6"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#7E5C2E]"
                      aria-hidden="true"
                    />
                    <div className="w-full">
                      <h4 className="font-serif text-xl font-semibold text-[#241F1C]">
                        Anfrage vorgemerkt (Beispiel-Ansicht)
                      </h4>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#5A524B]">
                        Vielen Dank, {submittedData.name}. Da dies eine reine
                        statische Beispiel-Webseite ohne Backend ist, wurden
                        keine Daten versendet. Für echte Terminwünsche erreichen
                        Sie den Salon telefonisch unter{' '}
                        <a
                          href={telHref}
                          className="font-medium text-[#7E5C2E] underline underline-offset-2"
                        >
                          {contact.phone}
                        </a>
                        .
                      </p>

                      <dl className="mt-4 grid grid-cols-1 gap-2 border-t border-[#E6DFD5] pt-4 text-xs text-[#4A423C] sm:grid-cols-2">
                        <div>
                          <dt className="text-[#7A7067]">Name</dt>
                          <dd className="mt-0.5 font-medium text-[#241F1C]">
                            {submittedData.name}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-[#7A7067]">Telefon</dt>
                          <dd className="mt-0.5 font-medium tabular-nums text-[#241F1C]">
                            {submittedData.phone}
                          </dd>
                        </div>
                        {submittedData.preferredDate.trim() && (
                          <div className="sm:col-span-2">
                            <dt className="text-[#7A7067]">Wunschtermin</dt>
                            <dd className="mt-0.5 font-medium text-[#241F1C]">
                              {submittedData.preferredDate}
                            </dd>
                          </div>
                        )}
                        {submittedData.message.trim() && (
                          <div className="sm:col-span-2">
                            <dt className="text-[#7A7067]">Nachricht</dt>
                            <dd className="mt-0.5 font-medium text-[#241F1C]">
                              {submittedData.message}
                            </dd>
                          </div>
                        )}
                      </dl>

                      <button
                        type="button"
                        onClick={handleReset}
                        className="mt-5 inline-flex min-h-[40px] items-center justify-center rounded-lg border border-[#7E5C2E] px-4 py-2 text-xs font-medium text-[#7E5C2E] transition-colors duration-200 hover:bg-[#7E5C2E] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7E5C2E]"
                      >
                        Neue Anfrage eingeben
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={(event) => event.preventDefault()}
                  noValidate
                  aria-disabled="true"
                  className="mt-7"
                >
                  <fieldset
                    disabled
                    className="m-0 min-w-0 cursor-not-allowed space-y-6 border-0 p-0 opacity-50"
                  >
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-medium text-[#3A332E]"
                      >
                        Name <span aria-hidden="true">*</span>
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        autoComplete="name"
                        value={values.name}
                        onChange={(e) => {
                          setValues((prev) => ({ ...prev, name: e.target.value }));
                          if (errors.name) {
                            setErrors((prev) => ({ ...prev, name: undefined }));
                          }
                        }}
                        aria-invalid={Boolean(errors.name)}
                        placeholder="Ihr vollständiger Name"
                        className="mt-2 w-full min-h-[46px] rounded-lg border border-[#D8D0C5] bg-[#FAF7F2]/60 px-4 py-2.5 text-sm text-[#241F1C] placeholder:text-[#8C837A] transition-colors duration-150 focus:border-[#7E5C2E] focus:bg-[#FFFFFF] focus:outline-none"
                      />
                      {errors.name && (
                        <p role="alert" className="mt-1.5 text-xs text-[#9E3B2B]">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-xs font-medium text-[#3A332E]"
                      >
                        Telefon <span aria-hidden="true">*</span>
                      </label>
                      <input
                        id="contact-phone"
                        name="phone"
                        type="tel"
                        required
                        autoComplete="tel"
                        value={values.phone}
                        onChange={(e) => {
                          setValues((prev) => ({ ...prev, phone: e.target.value }));
                          if (errors.phone) {
                            setErrors((prev) => ({ ...prev, phone: undefined }));
                          }
                        }}
                        aria-invalid={Boolean(errors.phone)}
                        placeholder="z. B. 0611 123456"
                        className="mt-2 w-full min-h-[46px] rounded-lg border border-[#D8D0C5] bg-[#FAF7F2]/60 px-4 py-2.5 text-sm text-[#241F1C] placeholder:text-[#8C837A] transition-colors duration-150 focus:border-[#7E5C2E] focus:bg-[#FFFFFF] focus:outline-none"
                      />
                      {errors.phone && (
                        <p role="alert" className="mt-1.5 text-xs text-[#9E3B2B]">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-date"
                      className="block text-xs font-medium text-[#3A332E]"
                    >
                      Wunschtermin
                    </label>
                    <input
                      id="contact-date"
                      name="preferredDate"
                      type="text"
                      value={values.preferredDate}
                      onChange={(e) =>
                        setValues((prev) => ({
                          ...prev,
                          preferredDate: e.target.value,
                        }))
                      }
                      placeholder="z. B. Freitag Vormittag oder Datum"
                      className="mt-2 w-full min-h-[46px] rounded-lg border border-[#D8D0C5] bg-[#FAF7F2]/60 px-4 py-2.5 text-sm text-[#241F1C] placeholder:text-[#8C837A] transition-colors duration-150 focus:border-[#7E5C2E] focus:bg-[#FFFFFF] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-medium text-[#3A332E]"
                    >
                      Nachricht
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      value={values.message}
                      onChange={(e) =>
                        setValues((prev) => ({ ...prev, message: e.target.value }))
                      }
                      placeholder="Gewünschte Leistung oder kurze Anmerkung"
                      className="mt-2 w-full rounded-lg border border-[#D8D0C5] bg-[#FAF7F2]/60 px-4 py-3 text-sm text-[#241F1C] placeholder:text-[#8C837A] transition-colors duration-150 focus:border-[#7E5C2E] focus:bg-[#FFFFFF] focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-xs text-[#6A625B]">
                      Nur Demo, kein Versand
                    </p>
                    <button
                      type="submit"
                      className="inline-flex min-h-[46px] items-center justify-center rounded-lg bg-[#7E5C2E] px-8 py-2.5 text-sm font-medium tracking-wide text-white transition-colors duration-200 hover:bg-[#694C24] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7E5C2E]"
                    >
                      Nicht verfügbar (Demo)
                    </button>
                  </div>
                  </fieldset>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
