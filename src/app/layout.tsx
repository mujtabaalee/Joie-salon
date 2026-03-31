import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Joie Salon & Spa | Luxury Beauty & Wellness in DHA Karachi",
  description: "Experience the pinnacle of luxury at Joie Salon & Spa. Located in Phase 6 Bukhari Commercial, Karachi. Experts in Hair styling, Skincare, and Spa treatments.",
  keywords: ["Joie Salon Karachi", "Luxury Spa Phase 6 DHA", "Best beauty salon Bukhari Commercial", "Hair styling Karachi", "Facials and Skincare Karachi"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans bg-ivory text-charcoal">
        {children}
      </body>
    </html>
  );
}
