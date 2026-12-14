import {
  Cormorant_Garamond,
  Noto_Sans_Devanagari,
  Plus_Jakarta_Sans,
} from 'next/font/google';
import { CONFIG } from '../data/chikkiData';
import './globals.css';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-jakarta',
  display: 'swap',
});

const notoDevanagari = Noto_Sans_Devanagari({
  subsets: ['devanagari', 'latin'],
  weight: ['500', '600', '700'],
  variable: '--font-devanagari',
  display: 'swap',
});

export const metadata = {
  metadataBase: new URL('https://chikkighar.in'),
  title: `Chikki Ghar — ${CONFIG.slogan} | Artisanal Jaggery Chikki, Ahmedabad`,
  description: `${CONFIG.slogan} Handcrafted small-batch peanut, sesame & dry-fruit chikki in Narol, Ahmedabad. 100% Pure Jaggery, Zero Maida. Explore in 3D & order in 1 click on WhatsApp.`,
  icons: {
    icon: CONFIG.logoPath,
    apple: CONFIG.logoPath,
  },
  openGraph: {
    title: `Chikki Ghar — ${CONFIG.slogan} | Artisanal Jaggery Chikki, Ahmedabad`,
    description:
      'Handcrafted small-batch peanut, sesame & dry-fruit chikki in Narol, Ahmedabad. 100% Pure Jaggery, Zero Maida.',
    type: 'website',
    locale: 'en_IN',
    images: [
      {
        url: CONFIG.logoPath,
        alt: 'Chikki Ghar Logo',
      },
    ],
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FoodEstablishment',
  name: 'Chikki Ghar (House of Chikki)',
  logo: CONFIG.logoPath,
  slogan: CONFIG.slogan,
  description:
    'Handcrafted small-batch jaggery chikki in Narol, Ahmedabad — Classic Sing, Royal Til, Crushed Sing & Premium Dry-Fruit Chikki.',
  servesCuisine: 'Indian Sweets, Artisanal Chikki',
  priceRange: '₹90 - ₹499',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Near Narol Circle, Narol',
    addressLocality: 'Ahmedabad',
    addressRegion: 'Gujarat',
    postalCode: '382405',
    addressCountry: 'IN',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: CONFIG.lat,
    longitude: CONFIG.lng,
  },
  openingHours: 'Mo-Su 17:30-22:00',
  telephone: '+91-9876543210',
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${plusJakarta.variable} ${notoDevanagari.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
