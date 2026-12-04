import { useEffect } from 'react';
import { X } from 'lucide-react';

export type LegalDocType = 'impressum' | 'datenschutz' | null;

interface LegalModalProps {
  activeDoc: LegalDocType;
  onClose: () => void;
}

export function LegalModal({ activeDoc, onClose }: LegalModalProps) {
  useEffect(() => {
    if (!activeDoc) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeDoc, onClose]);

  if (!activeDoc) return null;

  const isImpressum = activeDoc === 'impressum';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#241F1C]/45 px-4 py-6 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="relative max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-xl border border-[#DDD5CA] bg-[#FAF7F2] p-6 shadow-xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#E6DFD5] pb-4">
          <div>
            <p className="text-xs font-medium tracking-wider text-[#7E5C2E] uppercase">
              Platzhalter-Hinweis · Beispiel-Entwurf
            </p>
            <h2
              id="legal-modal-title"
              className="mt-1 font-serif text-2xl font-semibold text-[#241F1C]"
            >
              {isImpressum ? 'Impressum (Platzhalter)' : 'Datenschutz (Platzhalter)'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Dialog schließen"
            className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg border border-[#DDD5CA] text-[#4A423C] transition-colors duration-150 hover:bg-[#EFE9E0] hover:text-[#241F1C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7E5C2E]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#4A423C]">
          {isImpressum ? (
            <>
              <p>
                Dies ist ein Platzhalter-Text für das spätere Impressum gemäß
                § 5 DDG. Bei Freischaltung der Webseite werden hier die
                vollständigen Pflichtangaben der Saloninhaberin bzw. des
                Saloninhabers hinterlegt.
              </p>
              <div className="rounded-lg border border-[#E2DAD0] bg-[#FFFFFF] p-4">
                <p className="font-medium text-[#241F1C]">Salon Haarmonie</p>
                <p className="mt-1">
                  Frauensteiner Str. 36
                  <br />
                  65199 Wiesbaden-Dotzheim
                  <br />
                  Telefon: 0611 88087957
                </p>
              </div>
              <p className="text-xs text-[#6A625B]">
                Ergänzende Angaben wie Inhaber, USt-IdNr. (falls vorhanden) und
                zuständige Handwerkskammer werden vor Veröffentlichung ergänzt.
              </p>
            </>
          ) : (
            <>
              <p>
                Dies ist ein Platzhalter-Text für die Datenschutzerklärung nach
                DSGVO. Diese Beispiel-Vorlage speichert und übermittelt derzeit
                keine personenbezogenen Formulardaten an einen Server.
              </p>
              <p>
                Vor dem produktiven Einsatz werden hier die vollständigen
                Informationen zur Datenverarbeitung, zu Hosting-Logs, zur
                Kontaktaufnahme sowie zu Ihren Rechten auf Auskunft,
                Berichtigung und Löschung ergänzt.
              </p>
            </>
          )}
        </div>

        <div className="mt-6 flex justify-end border-t border-[#E6DFD5] pt-4">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[40px] items-center justify-center rounded-lg bg-[#7E5C2E] px-5 py-2 text-xs font-medium text-white transition-colors duration-150 hover:bg-[#694C24] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7E5C2E]"
          >
            Schließen
          </button>
        </div>
      </div>
    </div>
  );
}
