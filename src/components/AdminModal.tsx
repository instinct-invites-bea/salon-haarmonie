import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import {
  Check,
  Eye,
  EyeOff,
  Info,
  Lock,
  RotateCcw,
  Save,
  Upload,
  X,
} from 'lucide-react';
import {
  DEFAULT_ADMIN_PASSWORD,
  DEFAULT_SITE_CONTENT,
  cloneDefaultSiteContent,
  loadAdminPassword,
  readImageFileAsDataUrl,
  resetAdminPassword,
  resetSiteContentStorage,
  saveAdminPassword,
  saveSiteContent,
  type SiteContent,
} from '../data/siteContent';

type AdminTab = 'hero' | 'services' | 'gallery' | 'contact' | 'password';

interface AdminModalProps {
  isOpen: boolean;
  content: SiteContent;
  onContentChange: (nextContent: SiteContent) => void;
  onClose: () => void;
}

const TABS: { id: AdminTab; label: string }[] = [
  { id: 'hero', label: 'Hero & Ladenfront' },
  { id: 'services', label: 'Leistungen' },
  { id: 'gallery', label: 'Galerie' },
  { id: 'contact', label: 'Kontakt & Zeiten' },
  { id: 'password', label: 'Passwort' },
];

export function AdminModal({
  isOpen,
  content,
  onContentChange,
  onClose,
}: AdminModalProps) {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [passwordInput, setPasswordInput] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState('');

  const [activeTab, setActiveTab] = useState<AdminTab>('hero');
  const [draft, setDraft] = useState<SiteContent>(content);
  const [statusMessage, setStatusMessage] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');
  const [passwordStatus, setPasswordStatus] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  useEffect(() => {
    if (isOpen) {
      setDraft(JSON.parse(JSON.stringify(content)) as SiteContent);
      setStatusMessage(null);
      setConfirmReset(false);
      setLoginError('');
      setPasswordStatus(null);
    }
  }, [isOpen, content]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleLogin = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const expected = loadAdminPassword();
    if (passwordInput === expected) {
      setIsUnlocked(true);
      setPasswordInput('');
      setLoginError('');
    } else {
      setLoginError('Das eingegebene Passwort ist nicht korrekt.');
    }
  };

  const handleSaveChanges = () => {
    const result = saveSiteContent(draft);
    if (result.ok) {
      onContentChange(draft);
      setStatusMessage({
        type: 'success',
        text: 'Änderungen wurden erfolgreich in diesem Browser gespeichert.',
      });
    } else {
      setStatusMessage({
        type: 'error',
        text: result.error,
      });
    }
  };

  const handleConfirmResetAll = () => {
    const resetContent = resetSiteContentStorage();
    resetAdminPassword();
    setDraft(cloneDefaultSiteContent());
    onContentChange(resetContent);
    setConfirmReset(false);
    setNewPassword('');
    setConfirmNewPassword('');
    setPasswordStatus(null);
    setStatusMessage({
      type: 'success',
      text: 'Alle Inhalte, Bilder und das Passwort wurden auf den Standard zurückgesetzt.',
    });
  };

  const handleImageUpload = async (
    event: ChangeEvent<HTMLInputElement>,
    onSuccess: (dataUrl: string) => void
  ) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;

    try {
      const dataUrl = await readImageFileAsDataUrl(file);
      onSuccess(dataUrl);
      setStatusMessage({
        type: 'success',
        text: 'Bild geladen. Bitte klicken Sie unten auf „Änderungen speichern“, um es zu übernehmen.',
      });
    } catch (err) {
      setStatusMessage({
        type: 'error',
        text:
          err instanceof Error
            ? err.message
            : 'Das Bild konnte nicht verarbeitet werden.',
      });
    }
  };

  const handlePasswordChange = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (newPassword.trim().length < 4) {
      setPasswordStatus({
        type: 'error',
        text: 'Bitte wählen Sie ein Passwort mit mindestens 4 Zeichen.',
      });
      return;
    }
    if (newPassword !== confirmNewPassword) {
      setPasswordStatus({
        type: 'error',
        text: 'Die beiden Passwort-Eingaben stimmen nicht überein.',
      });
      return;
    }
    saveAdminPassword(newPassword);
    setNewPassword('');
    setConfirmNewPassword('');
    setPasswordStatus({
      type: 'success',
      text: 'Das Passwort wurde für diesen Browser aktualisiert.',
    });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="admin-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#241F1C]/50 p-3 backdrop-blur-xs sm:p-6"
      onClick={onClose}
    >
      <div
        className="flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-xl border border-[#D8D0C4] bg-[#FAF7F2] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Header */}
        <div className="flex items-center justify-between gap-4 border-b border-[#E6DFD5] bg-[#FFFFFF]/80 px-6 py-4 sm:px-8">
          <div>
            <p className="text-xs font-medium tracking-[0.12em] text-[#7E5C2E] uppercase">
              Salon Haarmonie · Entwurfs-Verwaltung
            </p>
            <h2
              id="admin-modal-title"
              className="mt-0.5 font-serif text-2xl font-semibold text-[#241F1C]"
            >
              Admin-Bereich
            </h2>
          </div>

          <div className="flex items-center gap-3">
            {isUnlocked && (
              <button
                type="button"
                onClick={() => setIsUnlocked(false)}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#DDD5CA] px-3 py-1.5 text-xs font-medium text-[#5A524B] transition-colors duration-150 hover:border-[#7E5C2E] hover:text-[#241F1C]"
              >
                <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Sperren</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Admin-Bereich schließen"
              className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg border border-[#DDD5CA] text-[#4A423C] transition-colors duration-150 hover:bg-[#EFE9E0] hover:text-[#241F1C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7E5C2E]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {!isUnlocked ? (
          /* Password Gate View */
          <div className="overflow-y-auto px-6 py-10 sm:px-8">
            <div className="mx-auto max-w-md rounded-xl border border-[#E2DAD0] bg-[#FFFFFF] p-6 shadow-sm sm:p-8">
              <div className="flex items-center gap-2.5 text-xs font-medium tracking-[0.1em] text-[#7E5C2E] uppercase">
                <Lock className="h-4 w-4" aria-hidden="true" />
                <span>Zugang</span>
              </div>
              <h3 className="mt-2 font-serif text-2xl font-semibold text-[#241F1C]">
                Bitte Passwort eingeben
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#5A524B]">
                Hinweis: Dieser Passwortschutz ist nur eine einfache Hürde im
                statischen Entwurf (Standard:{' '}
                <span className="font-medium text-[#241F1C]">
                  {DEFAULT_ADMIN_PASSWORD}
                </span>
                ) und bietet keine echte Sicherheit.
              </p>

              <form onSubmit={handleLogin} className="mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="admin-login-password"
                    className="block text-xs font-medium text-[#3A332E]"
                  >
                    Passwort
                  </label>
                  <div className="relative mt-1.5">
                    <input
                      id="admin-login-password"
                      type={showPassword ? 'text' : 'password'}
                      value={passwordInput}
                      onChange={(e) => {
                        setPasswordInput(e.target.value);
                        if (loginError) setLoginError('');
                      }}
                      autoFocus
                      placeholder="Passwort eingeben"
                      className="w-full min-h-[44px] rounded-lg border border-[#D8D0C5] bg-[#FAF7F2]/60 pr-11 pl-3.5 text-sm text-[#241F1C] focus:border-[#7E5C2E] focus:bg-[#FFFFFF] focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={
                        showPassword
                          ? 'Passwort verbergen'
                          : 'Passwort anzeigen'
                      }
                      className="absolute top-1/2 right-2 -translate-y-1/2 rounded p-1.5 text-[#6A625B] hover:text-[#241F1C]"
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                  {loginError && (
                    <p role="alert" className="mt-1.5 text-xs text-[#9E3B2B]">
                      {loginError}
                    </p>
                  )}
                </div>

                <div className="flex items-center justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={onClose}
                    className="min-h-[42px] rounded-lg border border-[#DDD5CA] px-4 py-2 text-xs font-medium text-[#4A423C] hover:bg-[#F2ECE3]"
                  >
                    Abbrechen
                  </button>
                  <button
                    type="submit"
                    className="min-h-[42px] rounded-lg bg-[#7E5C2E] px-6 py-2 text-xs font-medium text-white transition-colors hover:bg-[#694C24]"
                  >
                    Anmelden
                  </button>
                </div>
              </form>
            </div>
          </div>
        ) : (
          /* Unlocked Admin Editor View */
          <>
            <div className="flex-1 overflow-y-auto px-6 py-6 sm:px-8">
              {/* Prominent Browser-Storage Notice (Required #4) */}
              <div
                role="note"
                className="rounded-xl border border-[#C9B38C] bg-[#F5EFE5] p-4 text-sm leading-relaxed text-[#3A332E]"
              >
                <div className="flex items-start gap-3">
                  <Info
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#7E5C2E]"
                    aria-hidden="true"
                  />
                  <p className="text-xs leading-relaxed sm:text-sm">
                    <strong className="font-semibold text-[#241F1C]">
                      Wichtiger Hinweis:
                    </strong>{' '}
                    Änderungen werden nur in DIESEM Browser gespeichert. Besucher
                    auf anderen Geräten sehen sie nicht. Für eine Live-Webseite
                    mit gemeinsamen Änderungen wird später ein kostenloser
                    Online-Speicher (z.B. Supabase) eingerichtet.
                  </p>
                </div>
              </div>

              {/* Navigation Tabs */}
              <div
                role="tablist"
                aria-label="Admin-Bereiche"
                className="mt-6 flex flex-wrap gap-1.5 rounded-lg border border-[#E2DAD0] bg-[#EFE9DF] p-1.5"
              >
                {TABS.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={activeTab === tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`min-h-[38px] rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      activeTab === tab.id
                        ? 'bg-[#FFFFFF] text-[#241F1C] shadow-xs'
                        : 'text-[#5A524B] hover:text-[#241F1C]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Tab Content */}
              <div className="mt-6 space-y-6">
                {activeTab === 'hero' && (
                  <div className="space-y-6">
                    {/* Hero Text & Image */}
                    <div className="rounded-xl border border-[#E2DAD0] bg-[#FFFFFF] p-5 sm:p-6">
                      <h3 className="font-serif text-xl font-semibold text-[#241F1C]">
                        Hero-Bereich (Start)
                      </h3>

                      <div className="mt-4 space-y-4">
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                          <div>
                            <label
                              htmlFor="admin-hero-title"
                              className="block text-xs font-medium text-[#3A332E]"
                            >
                              Hero-Titel
                            </label>
                            <input
                              id="admin-hero-title"
                              type="text"
                              value={draft.hero.title}
                              onChange={(e) =>
                                setDraft((prev) => ({
                                  ...prev,
                                  hero: { ...prev.hero, title: e.target.value },
                                }))
                              }
                              className="mt-1.5 w-full min-h-[42px] rounded-lg border border-[#D8D0C5] bg-[#FAF7F2]/60 px-3 text-sm text-[#241F1C] focus:border-[#7E5C2E] focus:bg-[#FFFFFF] focus:outline-none"
                            />
                          </div>

                          <div>
                            <label
                              htmlFor="admin-hero-subtitle"
                              className="block text-xs font-medium text-[#3A332E]"
                            >
                              Hero-Untertitel
                            </label>
                            <input
                              id="admin-hero-subtitle"
                              type="text"
                              value={draft.hero.subtitle}
                              onChange={(e) =>
                                setDraft((prev) => ({
                                  ...prev,
                                  hero: {
                                    ...prev.hero,
                                    subtitle: e.target.value,
                                  },
                                }))
                              }
                              className="mt-1.5 w-full min-h-[42px] rounded-lg border border-[#D8D0C5] bg-[#FAF7F2]/60 px-3 text-sm text-[#241F1C] focus:border-[#7E5C2E] focus:bg-[#FFFFFF] focus:outline-none"
                            />
                          </div>
                        </div>

                        <div>
                          <label
                            htmlFor="admin-hero-desc"
                            className="block text-xs font-medium text-[#3A332E]"
                          >
                            Hero-Text
                          </label>
                          <textarea
                            id="admin-hero-desc"
                            rows={3}
                            value={draft.hero.description}
                            onChange={(e) =>
                              setDraft((prev) => ({
                                ...prev,
                                hero: {
                                  ...prev.hero,
                                  description: e.target.value,
                                },
                              }))
                            }
                            className="mt-1.5 w-full rounded-lg border border-[#D8D0C5] bg-[#FAF7F2]/60 px-3 py-2 text-sm text-[#241F1C] focus:border-[#7E5C2E] focus:bg-[#FFFFFF] focus:outline-none"
                          />
                        </div>

                        <div className="flex flex-col gap-4 border-t border-[#EDE6DC] pt-4 sm:flex-row sm:items-center">
                          <img
                            src={draft.hero.imageSrc}
                            alt="Hero-Vorschau"
                            className="h-24 w-36 rounded-lg border border-[#DDD5CA] object-cover shrink-0"
                          />
                          <div className="space-y-2">
                            <p className="text-xs font-medium text-[#3A332E]">
                              Hero-Bild (Salon-Innenraum)
                            </p>
                            <div className="flex flex-wrap items-center gap-2.5">
                              <label className="inline-flex min-h-[38px] cursor-pointer items-center gap-2 rounded-lg border border-[#7E5C2E] px-3.5 py-1.5 text-xs font-medium text-[#7E5C2E] transition-colors hover:bg-[#7E5C2E] hover:text-white">
                                <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>Eigenes Bild wählen</span>
                                <input
                                  type="file"
                                  accept="image/*"
                                  className="sr-only"
                                  onChange={(e) =>
                                    handleImageUpload(e, (dataUrl) =>
                                      setDraft((prev) => ({
                                        ...prev,
                                        hero: { ...prev.hero, imageSrc: dataUrl },
                                      }))
                                    )
                                  }
                                />
                              </label>
                              {draft.hero.imageSrc !==
                                DEFAULT_SITE_CONTENT.hero.imageSrc && (
                                <button
                                  type="button"
                                  onClick={() =>
                                    setDraft((prev) => ({
                                      ...prev,
                                      hero: {
                                        ...prev.hero,
                                        imageSrc:
                                          DEFAULT_SITE_CONTENT.hero.imageSrc,
                                      },
                                    }))
                                  }
                                  className="min-h-[38px] rounded-lg border border-[#DDD5CA] px-3 py-1.5 text-xs text-[#5A524B] hover:bg-[#F2ECE3]"
                                >
                                  Standardbild
                                </button>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Storefront Image */}
                    <div className="rounded-xl border border-[#E2DAD0] bg-[#FFFFFF] p-5 sm:p-6">
                      <h3 className="font-serif text-xl font-semibold text-[#241F1C]">
                        Anfahrt – Ladenfront-Bild
                      </h3>
                      <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center">
                        <img
                          src={draft.directions.imageSrc}
                          alt="Ladenfront-Vorschau"
                          className="h-24 w-36 rounded-lg border border-[#DDD5CA] object-cover shrink-0"
                        />
                        <div className="space-y-2">
                          <p className="text-xs text-[#5A524B]">
                            Wird im Bereich „Anfahrt“ neben der Adresse angezeigt.
                          </p>
                          <div className="flex flex-wrap items-center gap-2.5">
                            <label className="inline-flex min-h-[38px] cursor-pointer items-center gap-2 rounded-lg border border-[#7E5C2E] px-3.5 py-1.5 text-xs font-medium text-[#7E5C2E] transition-colors hover:bg-[#7E5C2E] hover:text-white">
                              <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Eigenes Bild wählen</span>
                              <input
                                type="file"
                                accept="image/*"
                                className="sr-only"
                                onChange={(e) =>
                                  handleImageUpload(e, (dataUrl) =>
                                    setDraft((prev) => ({
                                      ...prev,
                                      directions: {
                                        ...prev.directions,
                                        imageSrc: dataUrl,
                                      },
                                    }))
                                  )
                                }
                              />
                            </label>
                            {draft.directions.imageSrc !==
                              DEFAULT_SITE_CONTENT.directions.imageSrc && (
                              <button
                                type="button"
                                onClick={() =>
                                  setDraft((prev) => ({
                                    ...prev,
                                    directions: {
                                      ...prev.directions,
                                      imageSrc:
                                        DEFAULT_SITE_CONTENT.directions
                                          .imageSrc,
                                    },
                                  }))
                                }
                                className="min-h-[38px] rounded-lg border border-[#DDD5CA] px-3 py-1.5 text-xs text-[#5A524B] hover:bg-[#F2ECE3]"
                              >
                                Standardbild
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'services' && (
                  <div className="space-y-4">
                    {draft.services.map((service, index) => (
                      <div
                        key={service.number}
                        className="rounded-xl border border-[#E2DAD0] bg-[#FFFFFF] p-5"
                      >
                        <p className="text-xs font-medium text-[#7E5C2E]">
                          Leistung {service.number}
                        </p>
                        <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-3">
                          <div className="sm:col-span-2">
                            <label
                              htmlFor={`service-title-${index}`}
                              className="block text-xs font-medium text-[#3A332E]"
                            >
                              Titel
                            </label>
                            <input
                              id={`service-title-${index}`}
                              type="text"
                              value={service.title}
                              onChange={(e) => {
                                const value = e.target.value;
                                setDraft((prev) => {
                                  const next = [...prev.services];
                                  next[index] = { ...next[index], title: value };
                                  return { ...prev, services: next };
                                });
                              }}
                              className="mt-1.5 w-full min-h-[42px] rounded-lg border border-[#D8D0C5] bg-[#FAF7F2]/60 px-3 text-sm text-[#241F1C] focus:border-[#7E5C2E] focus:bg-[#FFFFFF] focus:outline-none"
                            />
                          </div>

                          <div>
                            <label
                              htmlFor={`service-price-${index}`}
                              className="block text-xs font-medium text-[#3A332E]"
                            >
                              Preis
                            </label>
                            <input
                              id={`service-price-${index}`}
                              type="text"
                              value={service.price}
                              onChange={(e) => {
                                const value = e.target.value;
                                setDraft((prev) => {
                                  const next = [...prev.services];
                                  next[index] = { ...next[index], price: value };
                                  return { ...prev, services: next };
                                });
                              }}
                              className="mt-1.5 w-full min-h-[42px] rounded-lg border border-[#D8D0C5] bg-[#FAF7F2]/60 px-3 text-sm tabular-nums text-[#241F1C] focus:border-[#7E5C2E] focus:bg-[#FFFFFF] focus:outline-none"
                            />
                          </div>

                          <div className="sm:col-span-3">
                            <label
                              htmlFor={`service-desc-${index}`}
                              className="block text-xs font-medium text-[#3A332E]"
                            >
                              Beschreibung
                            </label>
                            <textarea
                              id={`service-desc-${index}`}
                              rows={2}
                              value={service.description}
                              onChange={(e) => {
                                const value = e.target.value;
                                setDraft((prev) => {
                                  const next = [...prev.services];
                                  next[index] = {
                                    ...next[index],
                                    description: value,
                                  };
                                  return { ...prev, services: next };
                                });
                              }}
                              className="mt-1.5 w-full rounded-lg border border-[#D8D0C5] bg-[#FAF7F2]/60 px-3 py-2 text-sm text-[#241F1C] focus:border-[#7E5C2E] focus:bg-[#FFFFFF] focus:outline-none"
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {activeTab === 'gallery' && (
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {draft.gallery.map((item, index) => (
                      <div
                        key={item.id}
                        className="rounded-xl border border-[#E2DAD0] bg-[#FFFFFF] p-4 sm:p-5"
                      >
                        <div className="flex items-start gap-3.5">
                          <img
                            src={item.src}
                            alt={item.title}
                            className="h-20 w-24 rounded-lg border border-[#DDD5CA] object-cover shrink-0"
                          />
                          <div className="min-w-0 flex-1 space-y-2">
                            <p className="text-xs font-medium text-[#7E5C2E]">
                              Kachel {index + 1}
                            </p>
                            <div className="flex flex-wrap items-center gap-2">
                              <label className="inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded-lg border border-[#7E5C2E] px-3 py-1 text-xs font-medium text-[#7E5C2E] transition-colors hover:bg-[#7E5C2E] hover:text-white">
                                <Upload
                                  className="h-3.5 w-3.5"
                                  aria-hidden="true"
                                />
                                <span>Bild ersetzen</span>
                                <input
                                  type="file"
                                  accept="image/*"
                                  className="sr-only"
                                  onChange={(e) =>
                                    handleImageUpload(e, (dataUrl) =>
                                      setDraft((prev) => {
                                        const next = [...prev.gallery];
                                        next[index] = {
                                          ...next[index],
                                          src: dataUrl,
                                        };
                                        return { ...prev, gallery: next };
                                      })
                                    )
                                  }
                                />
                              </label>
                              {item.src !==
                                DEFAULT_SITE_CONTENT.gallery[index].src && (
                                <button
                                  type="button"
                                  onClick={() =>
                                    setDraft((prev) => {
                                      const next = [...prev.gallery];
                                      next[index] = {
                                        ...next[index],
                                        src: DEFAULT_SITE_CONTENT.gallery[index]
                                          .src,
                                      };
                                      return { ...prev, gallery: next };
                                    })
                                  }
                                  className="min-h-[34px] rounded-lg border border-[#DDD5CA] px-2.5 py-1 text-xs text-[#5A524B] hover:bg-[#F2ECE3]"
                                >
                                  Standard
                                </button>
                              )}
                            </div>
                          </div>
                        </div>

                        <div className="mt-4 space-y-3">
                          <div>
                            <label
                              htmlFor={`gallery-title-${index}`}
                              className="block text-xs font-medium text-[#3A332E]"
                            >
                              Beschriftung (Titel)
                            </label>
                            <input
                              id={`gallery-title-${index}`}
                              type="text"
                              value={item.title}
                              onChange={(e) => {
                                const value = e.target.value;
                                setDraft((prev) => {
                                  const next = [...prev.gallery];
                                  next[index] = { ...next[index], title: value };
                                  return { ...prev, gallery: next };
                                });
                              }}
                              className="mt-1 w-full min-h-[40px] rounded-lg border border-[#D8D0C5] bg-[#FAF7F2]/60 px-3 text-sm text-[#241F1C] focus:border-[#7E5C2E] focus:bg-[#FFFFFF] focus:outline-none"
                            />
                          </div>

                          <div>
                            <label
                              htmlFor={`gallery-subtitle-${index}`}
                              className="block text-xs font-medium text-[#3A332E]"
                            >
                              Unterzeile
                            </label>
                            <input
                              id={`gallery-subtitle-${index}`}
                              type="text"
                              value={item.subtitle}
                              onChange={(e) => {
                                const value = e.target.value;
                                setDraft((prev) => {
                                  const next = [...prev.gallery];
                                  next[index] = {
                                    ...next[index],
                                    subtitle: value,
                                  };
                                  return { ...prev, gallery: next };
                                });
                              }}
                              className="mt-1 w-full min-h-[40px] rounded-lg border border-[#D8D0C5] bg-[#FAF7F2]/60 px-3 text-sm text-[#241F1C] focus:border-[#7E5C2E] focus:bg-[#FFFFFF] focus:outline-none"
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {activeTab === 'contact' && (
                  <div className="space-y-6">
                    <div className="rounded-xl border border-[#E2DAD0] bg-[#FFFFFF] p-5 sm:p-6">
                      <h3 className="font-serif text-xl font-semibold text-[#241F1C]">
                        Telefonnummer
                      </h3>
                      <div className="mt-3 max-w-sm">
                        <label
                          htmlFor="admin-phone"
                          className="block text-xs font-medium text-[#3A332E]"
                        >
                          Telefon
                        </label>
                        <input
                          id="admin-phone"
                          type="text"
                          value={draft.contact.phone}
                          onChange={(e) =>
                            setDraft((prev) => ({
                              ...prev,
                              contact: {
                                ...prev.contact,
                                phone: e.target.value,
                              },
                            }))
                          }
                          className="mt-1.5 w-full min-h-[42px] rounded-lg border border-[#D8D0C5] bg-[#FAF7F2]/60 px-3 text-sm tabular-nums text-[#241F1C] focus:border-[#7E5C2E] focus:bg-[#FFFFFF] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="rounded-xl border border-[#E2DAD0] bg-[#FFFFFF] p-5 sm:p-6">
                      <h3 className="font-serif text-xl font-semibold text-[#241F1C]">
                        Öffnungszeiten
                      </h3>
                      <div className="mt-4 space-y-3">
                        {draft.contact.openingHours.map((entry, index) => (
                          <div
                            key={index}
                            className="grid grid-cols-1 gap-3 sm:grid-cols-2"
                          >
                            <div>
                              <label
                                htmlFor={`hours-day-${index}`}
                                className="block text-xs font-medium text-[#3A332E]"
                              >
                                Tage / Zeitraum
                              </label>
                              <input
                                id={`hours-day-${index}`}
                                type="text"
                                value={entry.day}
                                onChange={(e) => {
                                  const value = e.target.value;
                                  setDraft((prev) => {
                                    const nextHours = [
                                      ...prev.contact.openingHours,
                                    ];
                                    nextHours[index] = {
                                      ...nextHours[index],
                                      day: value,
                                    };
                                    return {
                                      ...prev,
                                      contact: {
                                        ...prev.contact,
                                        openingHours: nextHours,
                                      },
                                    };
                                  });
                                }}
                                className="mt-1 w-full min-h-[42px] rounded-lg border border-[#D8D0C5] bg-[#FAF7F2]/60 px-3 text-sm text-[#241F1C] focus:border-[#7E5C2E] focus:bg-[#FFFFFF] focus:outline-none"
                              />
                            </div>
                            <div>
                              <label
                                htmlFor={`hours-time-${index}`}
                                className="block text-xs font-medium text-[#3A332E]"
                              >
                                Uhrzeiten / Hinweis
                              </label>
                              <input
                                id={`hours-time-${index}`}
                                type="text"
                                value={entry.hours}
                                onChange={(e) => {
                                  const value = e.target.value;
                                  setDraft((prev) => {
                                    const nextHours = [
                                      ...prev.contact.openingHours,
                                    ];
                                    nextHours[index] = {
                                      ...nextHours[index],
                                      hours: value,
                                    };
                                    return {
                                      ...prev,
                                      contact: {
                                        ...prev.contact,
                                        openingHours: nextHours,
                                      },
                                    };
                                  });
                                }}
                                className="mt-1 w-full min-h-[42px] rounded-lg border border-[#D8D0C5] bg-[#FAF7F2]/60 px-3 text-sm tabular-nums text-[#241F1C] focus:border-[#7E5C2E] focus:bg-[#FFFFFF] focus:outline-none"
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'password' && (
                  <div className="rounded-xl border border-[#E2DAD0] bg-[#FFFFFF] p-5 sm:p-6">
                    <h3 className="font-serif text-xl font-semibold text-[#241F1C]">
                      Admin-Passwort ändern
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#5A524B]">
                      Hinweis: Diese Passwortänderung gilt ausschließlich lokal
                      in diesem Browser und dient nur als einfache Zugangshürde
                      im Entwurf (keine echte Sicherheit).
                    </p>

                    <form
                      onSubmit={handlePasswordChange}
                      className="mt-5 max-w-md space-y-4"
                    >
                      <div>
                        <label
                          htmlFor="admin-new-pw"
                          className="block text-xs font-medium text-[#3A332E]"
                        >
                          Neues Passwort
                        </label>
                        <input
                          id="admin-new-pw"
                          type="password"
                          value={newPassword}
                          onChange={(e) => {
                            setNewPassword(e.target.value);
                            setPasswordStatus(null);
                          }}
                          className="mt-1.5 w-full min-h-[42px] rounded-lg border border-[#D8D0C5] bg-[#FAF7F2]/60 px-3 text-sm text-[#241F1C] focus:border-[#7E5C2E] focus:bg-[#FFFFFF] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="admin-confirm-pw"
                          className="block text-xs font-medium text-[#3A332E]"
                        >
                          Neues Passwort wiederholen
                        </label>
                        <input
                          id="admin-confirm-pw"
                          type="password"
                          value={confirmNewPassword}
                          onChange={(e) => {
                            setConfirmNewPassword(e.target.value);
                            setPasswordStatus(null);
                          }}
                          className="mt-1.5 w-full min-h-[42px] rounded-lg border border-[#D8D0C5] bg-[#FAF7F2]/60 px-3 text-sm text-[#241F1C] focus:border-[#7E5C2E] focus:bg-[#FFFFFF] focus:outline-none"
                        />
                      </div>

                      {passwordStatus && (
                        <p
                          role="status"
                          className={`text-xs font-medium ${
                            passwordStatus.type === 'success'
                              ? 'text-[#3F6235]'
                              : 'text-[#9E3B2B]'
                          }`}
                        >
                          {passwordStatus.text}
                        </p>
                      )}

                      <button
                        type="submit"
                        className="inline-flex min-h-[40px] items-center justify-center rounded-lg border border-[#7E5C2E] px-5 py-2 text-xs font-medium text-[#7E5C2E] transition-colors hover:bg-[#7E5C2E] hover:text-white"
                      >
                        Passwort aktualisieren
                      </button>
                    </form>
                  </div>
                )}
              </div>

              {statusMessage && (
                <div
                  role="status"
                  className={`mt-6 flex items-center gap-2.5 rounded-lg border px-4 py-3 text-xs font-medium ${
                    statusMessage.type === 'success'
                      ? 'border-[#B9C8B2] bg-[#F2F6EF] text-[#35532C]'
                      : 'border-[#DFB8B2] bg-[#FAF0EE] text-[#8E3325]'
                  }`}
                >
                  {statusMessage.type === 'success' && (
                    <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                  )}
                  <span>{statusMessage.text}</span>
                </div>
              )}
            </div>

            {/* Sticky Bottom Bar with Save & Reset */}
            <div className="flex flex-col gap-3 border-t border-[#E6DFD5] bg-[#FFFFFF]/90 px-6 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-8">
              <div>
                {confirmReset ? (
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="text-xs font-medium text-[#8E3325]">
                      Wirklich alles zurücksetzen?
                    </span>
                    <button
                      type="button"
                      onClick={handleConfirmResetAll}
                      className="min-h-[38px] rounded-lg bg-[#8E3325] px-3.5 py-1.5 text-xs font-medium text-white hover:bg-[#75271B]"
                    >
                      Ja, zurücksetzen
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmReset(false)}
                      className="min-h-[38px] rounded-lg border border-[#DDD5CA] px-3 py-1.5 text-xs font-medium text-[#4A423C] hover:bg-[#F2ECE3]"
                    >
                      Abbrechen
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmReset(true)}
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[#DDD5CA] px-4 py-2 text-xs font-medium text-[#5A524B] transition-colors hover:border-[#8E3325] hover:text-[#8E3325]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Alles zurücksetzen</span>
                  </button>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="min-h-[42px] rounded-lg border border-[#DDD5CA] px-4 py-2 text-xs font-medium text-[#4A423C] transition-colors hover:bg-[#F2ECE3]"
                >
                  Schließen
                </button>
                <button
                  type="button"
                  onClick={handleSaveChanges}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#7E5C2E] px-6 py-2 text-xs font-medium tracking-wide text-white transition-colors hover:bg-[#694C24]"
                >
                  <Save className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Änderungen speichern</span>
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
