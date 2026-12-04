import { useState } from 'react';
import { CalendarClock, Info } from 'lucide-react';
import type { ServiceItem } from '../data/siteContent';
import { Reveal } from './Reveal';

interface ServicesSectionProps {
  services: ServiceItem[];
  phone: string;
}

export function ServicesSection({ services, phone }: ServicesSectionProps) {
  const [showOnlineNotice, setShowOnlineNotice] = useState(false);
  const telHref = `tel:${phone.replace(/[^+\d]/g, '')}`;

  return (
    <section
      id="leistungen"
      className="border-b border-[#E6DFD5] bg-[#FFFFFF]/65 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Intro Column */}
          <Reveal className="lg:col-span-4">
            <p className="text-xs font-medium tracking-[0.14em] text-[#7E5C2E] uppercase">
              Angebot &amp; Orientierung
            </p>
            <h2 className="mt-4 font-serif text-4xl font-semibold tracking-tight text-[#241F1C] sm:text-5xl">
              Leistungen
            </h2>
            <p className="mt-5 text-sm leading-[1.75] text-[#5A524B] sm:text-base">
              Alle angegebenen Beträge dienen als erste Orientierung und sind
              als Beispielpreise ausgewiesen. Der tatsächliche Aufwand wird vorab
              transparent im Salon besprochen.
            </p>
            <p className="mt-4 text-xs font-medium text-[#7A7067]">
              Hinweis: Beispielpreise · finale Preisliste nach Abstimmung
            </p>

            {/* Online-Termin Placeholder Action */}
            <div className="mt-9">
              <div className="flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => setShowOnlineNotice((prev) => !prev)}
                  aria-expanded={showOnlineNotice}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#7E5C2E] bg-transparent px-5 py-2.5 text-sm font-medium text-[#7E5C2E] transition-colors duration-200 hover:bg-[#7E5C2E] hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7E5C2E]"
                >
                  <CalendarClock className="h-4 w-4" aria-hidden="true" />
                  <span>Online-Termin</span>
                </button>
                <span className="text-xs font-medium text-[#6A625B]">
                  (folgt)
                </span>
              </div>

              {showOnlineNotice && (
                <div
                  role="status"
                  className="mt-5 rounded-xl border border-[#DDD5CA] bg-[#FAF7F2] p-5 text-sm leading-relaxed text-[#4A423C]"
                >
                  <div className="flex items-start gap-2.5">
                    <Info
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#7E5C2E]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-medium text-[#241F1C]">
                        Online-Terminbuchung folgt in Kürze
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#5A524B]">
                        Dieser Link ist aktuell ein Platzhalter. Vereinbaren Sie
                        Ihren Wunschtermin vorübergehend telefonisch unter{' '}
                        <a
                          href={telHref}
                          className="font-medium text-[#7E5C2E] underline underline-offset-2"
                        >
                          {phone}
                        </a>{' '}
                        oder über das{' '}
                        <a
                          href="#kontakt"
                          className="font-medium text-[#7E5C2E] underline underline-offset-2"
                        >
                          Kontaktformular
                        </a>
                        .
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </Reveal>

          {/* Right Price List Column */}
          <Reveal delay={0.08} className="lg:col-span-8">
            <div className="rounded-xl border border-[#E2DAD0] bg-[#FFFFFF] shadow-[0_6px_30px_-14px_rgba(36,31,28,0.06)]">
              <div className="flex items-center justify-between border-b border-[#EDE6DC] px-6 py-5 sm:px-9">
                <span className="text-xs font-medium tracking-[0.1em] text-[#6A625B] uppercase">
                  Ausgewählte Leistungen
                </span>
                <span className="text-xs font-medium text-[#7E5C2E]">
                  Beispielpreise
                </span>
              </div>

              <ul className="divide-y divide-[#EDE6DC]">
                {services.map((service) => (
                  <li
                    key={service.number}
                    className="flex flex-col justify-between gap-3 px-6 py-7 transition-colors duration-200 hover:bg-[#FAF7F2]/75 sm:flex-row sm:items-center sm:gap-8 sm:px-9"
                  >
                    <div className="max-w-lg">
                      <div className="flex items-baseline gap-3">
                        <span className="text-xs font-medium tabular-nums text-[#7E5C2E]">
                          {service.number}
                        </span>
                        <h3 className="font-serif text-2xl font-semibold text-[#241F1C]">
                          {service.title}
                        </h3>
                      </div>
                      <p className="mt-2 pl-7 text-sm leading-relaxed text-[#5A524B]">
                        {service.description}
                      </p>
                    </div>

                    <div className="pl-7 sm:pl-0 sm:text-right shrink-0">
                      <span className="font-serif text-2xl font-semibold tabular-nums text-[#241F1C]">
                        {service.price}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
