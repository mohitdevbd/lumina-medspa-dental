import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-serif",
  weight: ["500", "600", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Lumina Aesthetics & Cosmetic Dental | Med Spa, Veneers, Dermatology & Plastic Surgery",
  description:
    "Luxury cosmetic dentistry, board-certified dermatology, BBL/Moxi laser resurfacing, and facial aesthetics in Beverly Hills & Miami. Book a 3D consultation online.",
};

const clinicSchema = {
  "@context": "https://schema.org",
  "@type": "MedicalClinic",
  name: "Lumina Aesthetics & Cosmetic Dental",
  medicalSpecialty: ["Dentistry", "Dermatology", "PlasticSurgery"],
  telephone: "+1-310-555-0182",
  address: {
    "@type": "PostalAddress",
    streetAddress: "436 N Bedford Dr",
    addressLocality: "Beverly Hills",
    addressRegion: "CA",
    postalCode: "90210",
    addressCountry: "US",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable} scroll-smooth`}>
      <body className="font-sans antialiased bg-[#FDFCFB] text-slate-900">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(clinicSchema) }}
        />
        {children}
      </body>
    </html>
  );
}
