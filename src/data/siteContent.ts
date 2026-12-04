export interface ServiceItem {
  number: string;
  title: string;
  description: string;
  price: string;
}

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  title: string;
  subtitle: string;
}

export interface OpeningHourItem {
  day: string;
  hours: string;
}

export interface SiteContent {
  hero: {
    title: string;
    subtitle: string;
    description: string;
    imageSrc: string;
    imageAlt: string;
  };
  services: ServiceItem[];
  gallery: GalleryItem[];
  directions: {
    imageSrc: string;
    imageAlt: string;
  };
  contact: {
    phone: string;
    openingHours: OpeningHourItem[];
  };
}

export const DEFAULT_ADMIN_PASSWORD = 'haarmonie2026';

export const SITE_CONTENT_STORAGE_KEY = 'salon_haarmonie_site_content_v1';
export const ADMIN_PASSWORD_STORAGE_KEY = 'salon_haarmonie_admin_password_v1';

export const DEFAULT_SITE_CONTENT: SiteContent = {
  hero: {
    title: 'Salon Haarmonie',
    subtitle: 'Ihr Friseur in Wiesbaden-Dotzheim',
    description:
      'Persönliche Beratung, typgerechte Schnitte und harmonische Farben in ruhiger Atmosphäre – für Damen, Herren und jeden Anlass.',
    imageSrc: '/src/assets/images/salon_hero_interior_1796358785150.jpg',
    imageAlt:
      'Heller, moderner Friseursalon-Innenraum mit cremefarbenen Styling-Stühlen, goldenen Bogen-Spiegeln und warmem Tageslicht',
  },
  services: [
    {
      number: '01.',
      title: 'Waschen, Schneiden und Föhnen',
      description:
        'Typgerechte Beratung, entspannende Haarwäsche, präziser Haarschnitt und Finish.',
      price: 'ab 35 Euro',
    },
    {
      number: '02.',
      title: 'Farbe / Balayage',
      description:
        'Natürliche Farbverläufe, Ansatzfarbe oder sanfte Reflexe passend zu Ihrem Hautton.',
      price: 'ab 70 Euro',
    },
    {
      number: '03.',
      title: 'Locken / Styling',
      description:
        'Voluminöses Föhnstyling, sanfte Wellen oder klassische Steckfrisuren für besondere Tage.',
      price: 'ab 45 Euro',
    },
    {
      number: '04.',
      title: 'Herrenhaarschnitt',
      description:
        'Klassischer oder moderner Schnitt mit sauberer Konturenarbeit und Styling.',
      price: 'ab 25 Euro',
    },
  ],
  gallery: [
    {
      id: 'langhaar-styling',
      src: '/src/assets/images/gallery_langhaar_styling_1796358785307.jpg',
      alt: 'Elegantes Langhaar-Styling mit sanften honigblonden Wellen von hinten',
      title: 'Langhaar-Styling',
      subtitle: 'Schnitt & Finish',
    },
    {
      id: 'farbe-locken',
      src: '/src/assets/images/gallery_balayage_locken_1796358787475.jpg',
      alt: 'Sanfte Locken mit warmem Karamell- und Gold-Balayage-Farbverlauf von hinten',
      title: 'Farbe und Locken',
      subtitle: 'Balayage & Wellen',
    },
    {
      id: 'damen-haarschnitt',
      src: '/src/assets/images/gallery_damen_haarschnitt_1796358787510.jpg',
      alt: 'Klassischer kinnlanger Damen-Haarschnitt in warmem Kastanienbraun im Profil von hinten',
      title: 'Damen-Haarschnitt',
      subtitle: 'Klassisch & Modern',
    },
    {
      id: 'herren-styling',
      src: '/src/assets/images/gallery_herren_styling_1796358787099.jpg',
      alt: 'Gepflegtes Herren-Styling mit sauberem Übergang in der Rückansicht',
      title: 'Herren-Styling',
      subtitle: 'Schnitt & Konturen',
    },
    {
      id: 'vorher-nachher',
      src: '/src/assets/images/gallery_vorher_nachher_styling_1796358967934.jpg',
      alt: 'Styling-Detail von hinten: Friseurin formt mit Rundbürste und Föhn eine glänzende Welle im langen Haar',
      title: 'Vorher/Nachher-Impression',
      subtitle: 'Styling-Detail · Typveränderung',
    },
    {
      id: 'haar-detail',
      src: '/src/assets/images/gallery_glaenzendes_haar_1796358968701.jpg',
      alt: 'Nahaufnahme von glänzendem, gesundem Haar mit seidigem Honigblond-zu-Karamell-Farbverlauf',
      title: 'Glänzendes Haar-Detail',
      subtitle: 'Pflege & Seidenglanz',
    },
  ],
  directions: {
    imageSrc: '/src/assets/images/salon_storefront_exterior_1796358787743.jpg',
    imageAlt:
      'Charmante, helle Ladenfront eines kleinen Friseursalons mit rundbogenförmigem Schaufenster im warmen Nachmittagslicht',
  },
  contact: {
    phone: '0611 88087957',
    openingHours: [
      { day: 'Dienstag – Freitag', hours: '09:00 – 18:00 Uhr' },
      { day: 'Samstag', hours: '09:00 – 14:00 Uhr' },
      { day: 'Montag & Sonntag', hours: 'Ruhetag' },
    ],
  },
};

export function cloneDefaultSiteContent(): SiteContent {
  return JSON.parse(JSON.stringify(DEFAULT_SITE_CONTENT)) as SiteContent;
}

export function loadSiteContent(): SiteContent {
  try {
    const raw = window.localStorage.getItem(SITE_CONTENT_STORAGE_KEY);
    if (!raw) return cloneDefaultSiteContent();
    const parsed = JSON.parse(raw) as Partial<SiteContent>;

    return {
      hero: {
        ...DEFAULT_SITE_CONTENT.hero,
        ...(parsed.hero ?? {}),
      },
      services:
        Array.isArray(parsed.services) &&
        parsed.services.length === DEFAULT_SITE_CONTENT.services.length
          ? parsed.services.map((item, idx) => ({
              ...DEFAULT_SITE_CONTENT.services[idx],
              ...item,
            }))
          : cloneDefaultSiteContent().services,
      gallery:
        Array.isArray(parsed.gallery) &&
        parsed.gallery.length === DEFAULT_SITE_CONTENT.gallery.length
          ? parsed.gallery.map((item, idx) => ({
              ...DEFAULT_SITE_CONTENT.gallery[idx],
              ...item,
            }))
          : cloneDefaultSiteContent().gallery,
      directions: {
        ...DEFAULT_SITE_CONTENT.directions,
        ...(parsed.directions ?? {}),
      },
      contact: {
        phone:
          typeof parsed.contact?.phone === 'string' && parsed.contact.phone.trim()
            ? parsed.contact.phone
            : DEFAULT_SITE_CONTENT.contact.phone,
        openingHours:
          Array.isArray(parsed.contact?.openingHours) &&
          parsed.contact.openingHours.length ===
            DEFAULT_SITE_CONTENT.contact.openingHours.length
            ? parsed.contact.openingHours.map((entry, idx) => ({
                ...DEFAULT_SITE_CONTENT.contact.openingHours[idx],
                ...entry,
              }))
            : cloneDefaultSiteContent().contact.openingHours,
      },
    };
  } catch {
    return cloneDefaultSiteContent();
  }
}

export function saveSiteContent(content: SiteContent): { ok: true } | { ok: false; error: string } {
  try {
    window.localStorage.setItem(SITE_CONTENT_STORAGE_KEY, JSON.stringify(content));
    return { ok: true };
  } catch {
    return {
      ok: false,
      error:
        'Der Browserspeicher (localStorage) ist voll. Bitte verwenden Sie kleinere Bilddateien.',
    };
  }
}

export function resetSiteContentStorage(): SiteContent {
  try {
    window.localStorage.removeItem(SITE_CONTENT_STORAGE_KEY);
  } catch {
    // Ignore storage removal errors
  }
  return cloneDefaultSiteContent();
}

export function loadAdminPassword(): string {
  try {
    const saved = window.localStorage.getItem(ADMIN_PASSWORD_STORAGE_KEY);
    return saved && saved.length > 0 ? saved : DEFAULT_ADMIN_PASSWORD;
  } catch {
    return DEFAULT_ADMIN_PASSWORD;
  }
}

export function saveAdminPassword(newPassword: string): void {
  try {
    window.localStorage.setItem(ADMIN_PASSWORD_STORAGE_KEY, newPassword);
  } catch {
    // Ignore storage errors
  }
}

export function resetAdminPassword(): void {
  try {
    window.localStorage.removeItem(ADMIN_PASSWORD_STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
}

export function readImageFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    if (!file.type.startsWith('image/')) {
      reject(new Error('Bitte wählen Sie eine gültige Bilddatei (JPG, PNG oder WebP).'));
      return;
    }

    const reader = new FileReader();
    reader.onerror = () => {
      reject(new Error('Die Bilddatei konnte nicht gelesen werden.'));
    };
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      if (!result) {
        reject(new Error('Leere Bilddatei.'));
        return;
      }

      // Resize large images gently so multiple uploads stay well within browser localStorage limits
      const img = new Image();
      img.onload = () => {
        const maxWidth = 1400;
        if (img.width <= maxWidth && file.size <= 350_000) {
          resolve(result);
          return;
        }
        const scale = Math.min(1, maxWidth / img.width);
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(result);
          return;
        }
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', 0.82));
      };
      img.onerror = () => resolve(result);
      img.src = result;
    };
    reader.readAsDataURL(file);
  });
}
