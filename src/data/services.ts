export type ServiceId =
  | 'nif'
  | 'niss'
  | 'change-address'
  | 'update-social-security'
  | 'self-employment'
  | 'other';

export interface ServiceDefinition {
  id: ServiceId;
  priceEur: number | null;
  iconName: 'FileText' | 'ShieldCheck' | 'MapPin' | 'RefreshCw' | 'Briefcase' | 'Compass';
  featured?: boolean;
}

export const CONTACT_INFO = {
  brandName: 'Portugal Made Easy',
  phoneDisplay: '+351 924 440 447',
  phoneTel: '+351924440447',
  whatsappDigits: '351924440447',
} as const;

export const SITE_IMAGES = {
  heroLisbon: '/src/assets/images/hero_lisbon_panorama_1797600812766.jpg',
  aboutLisbon: '/src/assets/images/about_lisbon_architecture_1797600813844.jpg',
  ctaWaterfront: '/src/assets/images/cta_lisbon_waterfront_1797600816791.jpg',
} as const;

export const SERVICES: readonly ServiceDefinition[] = [
  {
    id: 'nif',
    priceEur: 40,
    iconName: 'FileText',
    featured: true,
  },
  {
    id: 'niss',
    priceEur: 130,
    iconName: 'ShieldCheck',
    featured: true,
  },
  {
    id: 'change-address',
    priceEur: 40,
    iconName: 'MapPin',
  },
  {
    id: 'update-social-security',
    priceEur: 20,
    iconName: 'RefreshCw',
  },
  {
    id: 'self-employment',
    priceEur: 40,
    iconName: 'Briefcase',
  },
  {
    id: 'other',
    priceEur: null,
    iconName: 'Compass',
  },
] as const;

export function getServiceById(id: ServiceId): ServiceDefinition {
  const found = SERVICES.find((s) => s.id === id);
  return found ?? SERVICES[0];
}

export function formatEuroPrice(priceEur: number): string {
  return `€${priceEur}`;
}
