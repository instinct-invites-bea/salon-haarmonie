import type { GalleryItem } from '../data/siteContent';
import { Reveal } from './Reveal';
import { SalonImage } from './SalonImage';

interface GallerySectionProps {
  items: GalleryItem[];
}

export function GallerySection({ items }: GallerySectionProps) {
  return (
    <section
      id="galerie"
      className="border-b border-[#E6DFD5] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10">
        <Reveal className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-medium tracking-[0.14em] text-[#7E5C2E] uppercase">
              Einblicke &amp; Inspiration
            </p>
            <h2 className="mt-4 font-serif text-4xl font-semibold tracking-tight text-[#241F1C] sm:text-5xl">
              Galerie
            </h2>
          </div>
          <p className="max-w-md text-sm leading-[1.75] text-[#5A524B]">
            Stilistische Eindrücke für Schnitt, Farbverlauf und gepflegtes
            Finish – passend zum ruhigen Charakter des Salons.
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {items.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.05}>
              <SalonImage
                src={item.src}
                alt={item.alt}
                captionTitle={item.title}
                captionSubtitle={item.subtitle}
                className="aspect-[4/3] w-full"
              />
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <p className="mt-8 text-xs text-[#6A625B]">
            Bilder: KI-generierte Beispielbilder, keine Aufnahmen aus dem Salon.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
