import type { LegalDocType } from './LegalModal';

interface FooterProps {
  onOpenLegal: (doc: Exclude<LegalDocType, null>) => void;
  onOpenAdmin: () => void;
}

export function Footer({ onOpenLegal, onOpenAdmin }: FooterProps) {
  return (
    <footer className="bg-[#F2ECE3]/65 py-14">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-6 sm:flex-row sm:items-center sm:px-10">
        <div>
          <a
            href="#start"
            className="font-serif text-2xl font-semibold tracking-tight text-[#241F1C] whitespace-nowrap"
          >
            Salon Haarmonie
          </a>
          <p className="mt-1.5 text-xs text-[#6A625B]">
            Frauensteiner Str. 36 · 65199 Wiesbaden-Dotzheim · Beispiel-Entwurf
          </p>
          <p className="mt-1 text-xs text-[#756C64]">
            Bilder: KI-generierte Beispielbilder, keine Aufnahmen aus dem Salon.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-7 text-xs font-medium text-[#5A524B]">
          <button
            type="button"
            onClick={() => onOpenLegal('impressum')}
            className="min-h-[36px] transition-colors duration-150 hover:text-[#241F1C] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7E5C2E]"
          >
            Impressum
          </button>
          <button
            type="button"
            onClick={() => onOpenLegal('datenschutz')}
            className="min-h-[36px] transition-colors duration-150 hover:text-[#241F1C] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7E5C2E]"
          >
            Datenschutz
          </button>
          <button
            type="button"
            onClick={onOpenAdmin}
            className="min-h-[36px] text-[#7A7067] transition-colors duration-150 hover:text-[#7E5C2E] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7E5C2E]"
          >
            Admin
          </button>
        </div>
      </div>
    </footer>
  );
}
