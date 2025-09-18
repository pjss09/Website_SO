import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Sachdeva Opticals | Rudrapur&apos;s Trusted Optical Shop Since 1989",
  description: "Sachdeva Opticals in Rudrapur, Uttarakhand offers quality eyewear, eye testing, frame fitting, and the latest in optical fashion since 1989. Visit us for the best in frames, lenses, and sunglasses.",
  keywords: [
    "Sachdeva Opticals",
    "Optical Shop Rudrapur",
    "Eyewear Rudrapur",
    "Eye Testing Rudrapur",
    "Frames Rudrapur",
    "Lenses Rudrapur",
    "Sunglasses Rudrapur",
    "Optician Rudrapur",
    "Best Optical Shop Rudrapur"
  ],
  openGraph: {
  title: "Sachdeva Opticals | Rudrapur&apos;s Trusted Optical Shop Since 1989",
    description: "Quality eyewear, eye care, and personalized service in Rudrapur, Uttarakhand.",
    url: "https://sachdevaopticals.vercel.app/",
    siteName: "Sachdeva Opticals",
    locale: "en_IN",
    type: "website"
  }
};

import Link from "next/link";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[var(--background)] text-[var(--foreground)]`}>
        {/* Header */}
        <header className="w-full px-0 md:px-8 py-0 bg-white/90 shadow-lg sticky top-0 z-40 border-b border-[var(--accent)] backdrop-blur-xl">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-2 py-2">
            <Link href="/" className="flex items-center gap-3 group">
              <span className="text-2xl md:text-3xl font-black tracking-tight text-[var(--brand)] group-hover:text-[var(--brand-gold)] transition">Sachdeva Opticals</span>
              <span className="hidden md:inline-block text-xs font-bold bg-[var(--brand-gold)] text-[var(--brand)] px-2 py-1 rounded ml-2">Since 1989</span>
            </Link>
            <nav className="flex gap-2 md:gap-6 mt-2 md:mt-0">
              <Link href="/" className="px-4 py-2 rounded-full font-semibold text-[var(--brand)] hover:bg-[var(--brand-gold)] hover:text-[var(--brand)] transition">Home</Link>
              <Link href="/products" className="px-4 py-2 rounded-full font-semibold text-[var(--brand)] hover:bg-[var(--brand-gold)] hover:text-[var(--brand)] transition">Products</Link>
              <Link href="/about" className="px-4 py-2 rounded-full font-semibold text-[var(--brand)] hover:bg-[var(--brand-gold)] hover:text-[var(--brand)] transition">About</Link>
              <Link href="/contact" className="px-4 py-2 rounded-full font-semibold text-[var(--brand)] hover:bg-[var(--brand-gold)] hover:text-[var(--brand)] transition">Contact</Link>
            </nav>
            <a
              href="https://wa.me/919927375074?text=Hi%20Sachdeva%20Opticals!%20I%20have%20a%20query."
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:flex items-center gap-2 px-4 py-2 bg-[var(--brand-green)] hover:bg-green-700 text-white rounded-full font-bold shadow transition"
              aria-label="Chat on WhatsApp"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 12.75l2.25 2.25 4.75-4.75" />
                <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.5" fill="none" />
              </svg>
              WhatsApp
            </a>
          </div>
        </header>
        {/* Main Content */}
        <main className="min-h-[80vh] pt-4">{children}</main>
        {/* Footer */}
        <footer className="w-full bg-[var(--brand)] text-white py-8 px-4 mt-12 border-t border-[var(--accent)]">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex flex-col items-center md:items-start">
              <span className="text-2xl font-black tracking-tight text-[var(--brand-gold)] mb-1">Sachdeva Opticals</span>
              <span className="text-sm font-semibold mb-2">Since 1989 | Rudrapur, Uttarakhand</span>
              <span className="text-xs text-[var(--brand-gold)]">Quality Eyewear & Eye Care</span>
            </div>
            <div className="flex flex-col items-center md:items-end gap-2">
              <div className="flex gap-4 mb-2">
                <a href="https://www.instagram.com/sachdevaopticals/" target="_blank" rel="noopener noreferrer" className="hover:text-[var(--brand-gold)] transition">Instagram</a>
                <a href="https://share.google/cDIwaRhpLPTZwde7s" target="_blank" rel="noopener noreferrer" className="hover:text-[var(--brand-gold)] transition">Google Page</a>
                <a href="https://www.google.com/maps/dir//Sachdeva+Opticals,+shop+no.+2,+SGAD+COMPLEX,+Rudrapur,+Uttarakhand+263153,+India/@28.9813509,79.3166066,12z/data=!4m8!4m7!1m0!1m5!1m1!1s0x39a07fe96f60e411:0x79d4e536b26e8f7a!2m2!1d79.399008!2d28.981376?entry=ttu&g_ep=EgoyMDI1MDkxNC4wIKXMDSoASAFQAw%3D%3D" target="_blank" rel="noopener noreferrer" className="hover:text-[var(--brand-gold)] transition">Google Maps</a>
                <a href="https://wa.me/919927375074" target="_blank" rel="noopener noreferrer" className="hover:text-[var(--brand-gold)] transition">WhatsApp</a>
              </div>
              <div className="text-xs text-[var(--brand-gold)]">Contact: <a href="tel:9927375074" className="underline">9927375074</a> | <a href="mailto:sachdevaopticals2368@gmail.com" className="underline">sachdevaopticals2368@gmail.com</a></div>
              <div className="text-xs text-white/60 mt-1">&copy; {new Date().getFullYear()} Sachdeva Opticals. All rights reserved.</div>
            </div>
          </div>
        </footer>
        {/* Floating WhatsApp Button (Mobile) */}
        <a
          href="https://wa.me/919927375074?text=Hi%20Sachdeva%20Opticals!%20I%20have%20a%20query."
          target="_blank"
          rel="noopener noreferrer"
          className="fixed bottom-6 right-6 z-50 bg-[var(--brand-green)] hover:bg-green-700 text-white rounded-full shadow-lg p-4 flex items-center justify-center transition-all md:hidden"
          style={{ boxShadow: '0 4px 16px rgba(0,0,0,0.15)' }}
          aria-label="Chat on WhatsApp"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-7 h-7">
            <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 12.75l2.25 2.25 4.75-4.75" />
            <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.5" fill="none" />
          </svg>
        </a>
      </body>
    </html>
  );
}
