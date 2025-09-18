"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import PageContainer from '../components/PageContainer';
import UISection from '../components/UISection';
import UICard from '../components/UICard';
import UIButton from '../components/UIButton';

const BRAND_POSTERS = [
  { src: "/brands/vogue.svg", alt: "Vogue Eyewear" },
  { src: "/brands/rayban.svg", alt: "Ray-Ban" },
  { src: "/brands/versace.svg", alt: "Versace" },
  { src: "/brands/burberry.svg", alt: "Burberry" },
  { src: "/brands/oakley.svg", alt: "Oakley" },
  { src: "/brands/essilor.svg", alt: "Essilor" },
  { src: "/brands/crizal.svg", alt: "Crizal" },
  { src: "/brands/zeiss.svg", alt: "Zeiss" },
  { src: "/brands/tommy.svg", alt: "Tommy Hilfiger" },
  { src: "/brands/calvinklein.svg", alt: "Calvin Klein" }
];

export default function Home() {
  const [currentPoster, setCurrentPoster] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentPoster((prev) => (prev + 1) % BRAND_POSTERS.length);
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  const goToPoster = (idx: number) => setCurrentPoster(idx);

  return (
    <PageContainer>
      <UISection>
      {/* Subtle decorative background - removed flashy gradients for an elegant feel */}
      <div className="pointer-events-none fixed z-0 inset-0 overflow-hidden">
        <div className="absolute left-0 top-0 w-full h-40 bg-gradient-to-b from-transparent to-neutral-100" />
      </div>
      {/* Hero Section with background image overlay */}
      <section className="relative w-full flex flex-col items-center justify-center min-h-[60vh] mb-12">
        <div className="absolute inset-0 z-0 opacity-60">
          <Image src="/images/07_Sunglasses_Page_Hero_Banner_Desktop_-_1920x800px.jpg" alt="Hero banner" fill style={{ objectFit: 'cover' }} priority draggable={false} />
        </div>
        <div className="relative z-10 flex flex-col items-center justify-center py-20 px-4">
          <h1 className="text-4xl md:text-5xl font-semibold mb-2 text-center">Sachdeva Opticals</h1>
          <p className="mb-2 text-lg text-center font-normal max-w-2xl">Since 1989</p>
          <p className="mb-6 text-base text-center font-light max-w-2xl">Your trusted optical shop for quality eyewear, eye care, and personalized service in Rudrapur, Uttarakhand.</p>
          <nav className="flex flex-wrap justify-center gap-4 mb-6">
            <Link href="/products" className="px-6 py-2 rounded-md font-medium border border-neutral-200 text-sm hover:bg-neutral-100">Products & Services</Link>
            <Link href="/about" className="px-6 py-2 rounded-md font-medium border border-neutral-200 text-sm hover:bg-neutral-100">About Us</Link>
            <Link href="/contact" className="px-6 py-2 rounded-md font-medium border border-neutral-200 text-sm hover:bg-neutral-100">Contact</Link>
          </nav>
        </div>
      </section>

  {/* Brand Poster Slideshow Carousel */}
  <section className="w-full max-w-5xl mx-auto mb-12">
        <div className="relative w-full h-[220px] md:h-[260px] rounded-xl overflow-hidden border border-neutral-200 bg-white flex items-center justify-center">
          {BRAND_POSTERS.map((poster, idx) => (
            <div key={poster.alt} className={`absolute inset-0 transition-opacity duration-700 ${idx === currentPoster ? 'opacity-100 z-10' : 'opacity-0 z-0'} flex items-center justify-center p-6`} style={{backgroundColor: 'transparent'}}>
            <Image src={poster.src} alt={poster.alt} width={480} height={240} sizes="(max-width: 640px) 240px, (max-width: 1024px) 360px, 480px" style={{ objectFit: 'contain' }} draggable={false} />
            </div>
          ))}
          {/* Carousel dots */}
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2 z-20">
            {BRAND_POSTERS.map((_, idx) => (
              <button
                key={idx}
                className={`w-3 h-3 rounded-full border border-neutral-300 bg-neutral-200 transition ${idx === currentPoster ? 'bg-neutral-700 scale-110' : ''}`}
                onClick={() => goToPoster(idx)}
                aria-label={`Go to poster ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Brands Slider */}
      <section className="z-10 w-full max-w-5xl mx-auto mb-12">
        <h2 className="text-2xl font-semibold text-center mb-4 tracking-tight text-[var(--brand)]">Featured Brands</h2>
        <div className="flex gap-6 items-center justify-center overflow-x-auto py-4 px-2 scrollbar-thin">
          <Image src="/brands/rayban.svg" alt="Ray-Ban" width={120} height={40} sizes="(max-width: 640px) 60px, 120px" className="opacity-90" />
          <Image src="/brands/vogue.svg" alt="Vogue Eyewear" width={120} height={40} sizes="(max-width: 640px) 60px, 120px" className="opacity-90" />
          <Image src="/brands/essilor.svg" alt="Essilor" width={120} height={40} sizes="(max-width: 640px) 60px, 120px" className="opacity-90" />
          <Image src="/brands/crizal.svg" alt="Crizal" width={120} height={40} sizes="(max-width: 640px) 60px, 120px" className="opacity-90" />
          <Image src="/brands/zeiss.svg" alt="Zeiss" width={120} height={40} sizes="(max-width: 640px) 60px, 120px" className="opacity-90" />
        </div>
      </section>

      {/* Premium Product Showcase */}
      <section className="z-10 w-full max-w-6xl mx-auto mb-12">
        <h2 className="text-2xl font-semibold text-center mb-6 tracking-tight text-[var(--brand)]">Discover Our Collection</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          <UICard>
            <Image src="/images/Spotlight_VE_Frame.webp" alt="Designer Frames" width={256} height={192} sizes="(max-width: 640px) 128px, 192px" className="rounded mb-4 object-cover" />
            <h3 className="font-semibold text-lg mb-1">Designer Frames</h3>
            <p className="text-sm text-[var(--brand-light)] mb-3">Curated frames from top brands.</p>
            <Link href="/products"><UIButton variant="outline">Shop Frames</UIButton></Link>
          </UICard>
          <UICard>
            <Image src="/images/Spotlight_BE_frame.webp" alt="Sunglasses" width={256} height={192} sizes="(max-width: 640px) 128px, 192px" className="rounded mb-4 object-cover" />
            <h3 className="font-semibold text-lg mb-1">Sunglasses</h3>
            <p className="text-sm text-[var(--brand-light)] mb-3">Stylish protection with UV filtering.</p>
            <Link href="/products"><UIButton variant="outline">Shop Sunglasses</UIButton></Link>
          </UICard>
          <UICard>
            <Image src="/images/Spotlight_DG_Frame.webp" alt="Prescription Lenses" width={256} height={192} sizes="(max-width: 640px) 128px, 192px" className="rounded mb-4 object-cover" />
            <h3 className="font-semibold text-lg mb-1">Lenses & Coatings</h3>
            <p className="text-sm text-[var(--brand-light)] mb-3">Precision lenses and anti-reflective coatings.</p>
            <Link href="/products"><UIButton variant="outline">Shop Lenses</UIButton></Link>
          </UICard>
        </div>
      </section>
      <nav className="z-10 flex flex-wrap justify-center gap-4 mb-12">
        <Link href="/products"><UIButton variant="ghost">Products & Services</UIButton></Link>
        <Link href="/about"><UIButton variant="ghost">About Us</UIButton></Link>
        <Link href="/contact"><UIButton variant="ghost">Contact</UIButton></Link>
      </nav>

      <UICard className="max-w-lg w-full text-center mx-auto">
        <h2 className="text-xl font-semibold mb-2">Visit Us</h2>
        <p className="mb-2 text-[var(--brand-light)]">Address: <span className="font-medium">s.g.a.d complex, Rudrapur, Uttarakhand</span></p>
        <p className="mb-2 text-[var(--brand-light)]">Phone: <span className="font-medium">9927375074</span></p>
        <p className="mb-2 text-[var(--brand-light)]">Email: <a href="mailto:sachdevaopticals2368@gmail.com" className="underline">sachdevaopticals2368@gmail.com</a></p>
        <div className="flex justify-center gap-4 mt-4">
          <a href="https://www.instagram.com/sachdevaopticals/" target="_blank" rel="noopener noreferrer" className="text-[var(--brand-light)] underline">Instagram</a>
          <a href="https://share.google/cDIwaRhpLPTZwde7s" target="_blank" rel="noopener noreferrer" className="text-[var(--brand-light)] underline">Google Page</a>
          <a href="https://www.google.com/maps/dir//Sachdeva+Opticals,+shop+no.+2,+SGAD+COMPLEX,+Rudrapur,+Uttarakhand+263153,+India/@28.9813509,79.3166066,12z/data=!4m8!4m7!1m0!1m5!1m1!1s0x39a07fe96f60e411:0x79d4e536b26e8f7a!2m2!1d79.399008!2d28.981376?entry=ttu&g_ep=EgoyMDI1MDkxNC4wIKXMDSoASAFQAw%3D%3D" target="_blank" rel="noopener noreferrer" className="text-[var(--brand-light)] underline">Google Maps</a>
        </div>
        <div className="mt-4">
          <UIButton onClick={() => window.open('https://wa.me/919927375074','_blank')}>WhatsApp Us</UIButton>
        </div>
      </UICard>
      {/* Custom Animations */}
      <style jsx global>{`
        /* Minimal local animations kept for subtlety */
        @keyframes fade-in { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
        .animate-fade-in { animation: fade-in 600ms ease-in-out both; }
      `}</style>
      </UISection>
    </PageContainer>
  );
}
