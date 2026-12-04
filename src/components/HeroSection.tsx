import { ArrowDownRight } from 'lucide-react';
import type { SiteContent } from '../data/siteContent';
import { Reveal } from './Reveal';
import { SalonImage } from './SalonImage';

interface HeroSectionProps {
  hero: SiteContent['hero'];
}

export function HeroSection({ hero }: HeroSectionProps) {
  return (
    <section
      id="start"
      className="flex min-h-[calc(100svh-4.5rem)] items-center border-b border-[#E6DFD5] py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-12 px-6 sm:px-10 lg:grid-cols-12 lg:items-stretch lg:gap-16">
        {/* Editorial Typography Column */}
        <Reveal
          immediate
          className="flex flex-col justify-center lg:col-span-5 lg:py-6"
        >
          <p className="text-xs font-medium tracking-[0.14em] text-[#7E5C2E] uppercase">
            Wiesbaden-Dotzheim · Frauensteiner Str. 36
          </p>

          <h1 className="mt-5 font-serif text-[clamp(3.1rem,6vw,5.25rem)] leading-[0.98] font-semibold tracking-[-0.02em] text-[#241F1C]">
            {hero.title}
          </h1>

          <div
            aria-hidden="true"
            className="mt-6 h-[1px] w-16 bg-[#A8834B]/70"
          />

          <p className="mt-6 font-serif text-2xl font-medium tracking-tight text-[#6B5334] sm:text-[1.75rem]">
            {hero.subtitle}
          </p>

          <p className="mt-5 max-w-md text-base leading-[1.75] text-[#5A524B]">
            {hero.description}
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-6">
            <a
              href="#kontakt"
              className="inline-flex min-h-[46px] items-center justify-center rounded-lg bg-[#7E5C2E] px-8 py-3 text-sm font-medium tracking-wide text-white shadow-sm transition-colors duration-200 hover:bg-[#694C24] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7E5C2E]"
            >
              Termin vereinbaren
            </a>

            <a
              href="#leistungen"
              className="inline-flex min-h-[46px] items-center gap-1.5 text-sm font-medium text-[#3A332E] transition-colors duration-200 hover:text-[#7E5C2E] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7E5C2E]"
            >
              <span>Leistungen &amp; Preise</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </Reveal>

        {/* Hero Salon Interior Image */}
        <Reveal immediate delay={0.1} className="lg:col-span-7">
          <SalonImage
            src={hero.imageSrc}
            alt={hero.imageAlt}
            loading="eager"
            className="aspect-[16/11] w-full lg:aspect-auto lg:h-full lg:min-h-[540px]"
          />
        </Reveal>
      </div>
    </section>
  );
}
