import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import type { SiteContent } from '../data/siteContent';
import { Reveal } from './Reveal';
import { SalonImage } from './SalonImage';

const SALON_ADDRESS = 'Salon Haarmonie, Frauensteiner Str. 36, 65199 Wiesbaden-Dotzheim';

interface DirectionsSectionProps {
  directions: SiteContent['directions'];
}

export function DirectionsSection({ directions }: DirectionsSectionProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(SALON_ADDRESS);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="anfahrt"
      className="border-b border-[#E6DFD5] bg-[#FFFFFF]/65 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-stretch lg:gap-16">
          {/* Storefront Image */}
          <Reveal className="order-2 lg:order-1 lg:col-span-7">
            <SalonImage
              src={directions.imageSrc}
              alt={directions.imageAlt}
              className="aspect-[16/10] w-full lg:aspect-auto lg:h-full lg:min-h-[400px]"
            />
          </Reveal>

          {/* Address & Arrival Details */}
          <Reveal
            delay={0.08}
            className="order-1 flex flex-col justify-center lg:order-2 lg:col-span-5 lg:py-4"
          >
            <p className="text-xs font-medium tracking-[0.14em] text-[#7E5C2E] uppercase">
              Standort
            </p>
            <h2 className="mt-4 font-serif text-4xl font-semibold tracking-tight text-[#241F1C] sm:text-5xl">
              Anfahrt
            </h2>

            <address className="mt-8 not-italic rounded-xl border border-[#E2DAD0] bg-[#FFFFFF] p-7 shadow-[0_6px_30px_-14px_rgba(36,31,28,0.06)]">
              <p className="font-serif text-2xl font-semibold text-[#241F1C]">
                Salon Haarmonie
              </p>
              <p className="mt-2.5 text-base leading-relaxed text-[#4A423C]">
                Frauensteiner Str. 36
                <br />
                65199 Wiesbaden-Dotzheim
              </p>

              <div className="mt-6 border-t border-[#EDE6DC] pt-5">
                <button
                  type="button"
                  onClick={handleCopyAddress}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[#DDD5CA] bg-[#FAF7F2] px-4 py-2 text-xs font-medium text-[#3A332E] transition-colors duration-200 hover:border-[#7E5C2E] hover:text-[#7E5C2E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7E5C2E]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#7E5C2E]" aria-hidden="true" />
                      <span>Adresse kopiert</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Adresse kopieren</span>
                    </>
                  )}
                </button>
              </div>
            </address>

            <p className="mt-6 text-sm leading-[1.75] text-[#5A524B]">
              In ruhiger Lage in Wiesbaden-Dotzheim gelegen und sowohl mit
              öffentlichen Verkehrsmitteln als auch mit dem PKW bequem
              erreichbar.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
