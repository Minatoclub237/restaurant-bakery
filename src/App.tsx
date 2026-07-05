import React, { useState, useEffect, useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Toaster, toast } from 'sonner';

import { Navbar } from './components/Navbar';
import { FloatingNav } from './components/FloatingNav';
import { ProductGallery } from './components/ProductGallery';
import { AboutSection } from './components/AboutSection';
import { PartnerSection } from './components/PartnerSection';
import { Footer } from './components/Footer';
import { SplitText } from './components/SplitText';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [lang, setLang] = useState<'FR' | 'EN'>('FR');
  const [isH1Done, setIsH1Done] = useState(false);

  const heroContainerRef = useRef<HTMLDivElement>(null);
  const slide2Ref = useRef<HTMLDivElement>(null);
  const slide3Ref = useRef<HTMLDivElement>(null);
  const h1DesktopRef = useRef<HTMLHeadingElement>(null);

  // Auto-fit the single-line desktop H1 so it always fills the viewport width
  // without overflowing — the FR title is much longer than the EN one, so a
  // fixed vw size clips it. This scales font-size to ~92vw for either language
  // and re-fits on resize.
  useLayoutEffect(() => {
    const fit = () => {
      const el = h1DesktopRef.current;
      if (!el) return;
      el.style.fontSize = ''; // reset to the class-based (vw) size, then measure
      const width = el.scrollWidth;
      if (!width) return;
      const base = parseFloat(getComputedStyle(el).fontSize);
      const target = window.innerWidth * 0.92;
      el.style.fontSize = `${base * (target / width)}px`;
    };
    fit();
    window.addEventListener('resize', fit);
    // Re-fit once web fonts finish loading (serif metrics change on swap)
    if (document.fonts?.ready) document.fonts.ready.then(fit);
    return () => window.removeEventListener('resize', fit);
  }, [lang]);

  // Scroll to a specific section element
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Set up clip-path scroll driven slider transitions using GSAP ScrollTrigger
  useEffect(() => {
    if (!heroContainerRef.current) return;

    const mainTrigger = ScrollTrigger.create({
      trigger: heroContainerRef.current,
      start: "top top",
      end: "bottom bottom",
      scrub: true,
      onUpdate: (self) => {
        const progress = self.progress; // ranges from 0 to 1

        // Slide 1 to Slide 2 transition: first 50% of overall scroll progress
        let localProgress1 = 0;
        if (progress <= 0.5) {
          localProgress1 = progress / 0.5;
        } else {
          localProgress1 = 1;
        }

        // Slide 2 to Slide 3 transition: second 50% of overall scroll progress
        let localProgress2 = 0;
        if (progress > 0.5) {
          localProgress2 = (progress - 0.5) / 0.5;
        }

        // Easing function (cubic ease-in-out)
        const ease = (p: number) => p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;

        const easedP1 = ease(localProgress1);
        const easedP2 = ease(localProgress2);

        // Map ellipse rx, ry percentages based on: ellipse(${5 + progress * 150}% ${8 + progress * 150}%)
        const rx1 = 5 + easedP1 * 150;
        const ry1 = 8 + easedP1 * 150;
        const rx2 = 5 + easedP2 * 150;
        const ry2 = 8 + easedP2 * 150;

        // Apply clip path to slides (slide 1 is the bottom background layer, slide 2 and 3 overlay it)
        if (slide2Ref.current) {
          slide2Ref.current.style.clipPath = `ellipse(${rx1}% ${ry1}% at 50% 50%)`;
        }
        if (slide3Ref.current) {
          slide3Ref.current.style.clipPath = `ellipse(${rx2}% ${ry2}% at 50% 50%)`;
        }
      }
    });

    return () => {
      mainTrigger.kill();
    };
  }, []);

  // Language toast alert helper
  const handleLangChange = (newLang: 'FR' | 'EN') => {
    setLang(newLang);
    toast.success(newLang === 'FR' ? 'Langue changée en Français' : 'Language switched to English', {
      duration: 2500,
      position: 'bottom-left'
    });
  };

  // Floating CTA triggers
  const handleDownloadBrochure = () => {
    toast.promise(
      new Promise((resolve) => setTimeout(resolve, 1500)),
      {
        loading: lang === 'FR' ? 'Préparation de la brochure Bakery Facilities...' : 'Preparing Bakery Facilities Brochure...',
        success: lang === 'FR' ? 'Brochure téléchargée avec succès !' : 'Brochure downloaded successfully!',
        error: lang === 'FR' ? 'Une erreur est survenue. Veuillez réessayer.' : 'Error occurred. Please try again.',
        position: 'bottom-left'
      }
    );
  };

  const handleChatConsultant = () => {
    toast.info(
      lang === 'FR' 
        ? 'Connexion avec un expert en solutions de boulangerie...' 
        : 'Connecting you with an expert Bakery Solution Specialist...',
      {
        position: 'bottom-left',
        duration: 3000
      }
    );
  };

  return (
    <div className="relative min-h-screen bg-[#171717] selection:bg-[#CB9D06] selection:text-white">
      {/* Sonner Toast system */}
      <Toaster theme="dark" closeButton />

      {/* FIXED NAVBAR */}
      <Navbar 
        currentLang={lang} 
        setLang={handleLangChange} 
        scrollToSection={scrollToSection} 
      />

      {/* RIGHT FLOATING MENU shortcuts (Desktop only) */}
      <FloatingNav 
        currentLang={lang}
        onDownloadClick={handleDownloadBrochure} 
        onChatClick={handleChatConsultant} 
      />

      {/* SECTION 1: HERO CONTAINER (Height: calc(100vh + 300vh)) */}
      <div 
        ref={heroContainerRef} 
        className="relative w-full overflow-visible"
        style={{ height: 'calc(100vh + 300vh)' }}
      >
        {/* Sticky inner viewport (h-screen, overflow hidden) */}
        <div className="sticky top-0 w-full h-screen overflow-hidden bg-black">
          
          {/* SLIDE 1 (Base layer - fully visible) */}
          <div className="absolute inset-0 w-full h-full z-10 bg-black">
            <video 
              className="w-full h-full object-cover select-none" 
              autoPlay 
              loop 
              muted 
              playsInline 
              referrerPolicy="no-referrer"
              src="/videos/hero-1.mp4"
            />
            {/* Dark Mask for legibility */}
            <div className="absolute inset-0 bg-black/40 z-1" />
          </div>

          {/* SLIDE 2 (Middle layer - clipPath animation) */}
          <div 
            ref={slide2Ref} 
            className="absolute inset-0 w-full h-full z-15 bg-black"
            style={{ clipPath: 'ellipse(5% 8% at 50% 50%)' }}
          >
            <video 
              className="w-full h-full object-cover select-none" 
              autoPlay 
              loop 
              muted 
              playsInline 
              referrerPolicy="no-referrer"
              src="/videos/hero-2.mp4"
            />
            <div className="absolute inset-0 bg-black/40 z-1" />
          </div>

          {/* SLIDE 3 (Top layer - clipPath animation) */}
          <div 
            ref={slide3Ref} 
            className="absolute inset-0 w-full h-full z-20 bg-black"
            style={{ clipPath: 'ellipse(5% 8% at 50% 50%)' }}
          >
            <video 
              className="w-full h-full object-cover select-none" 
              autoPlay 
              loop 
              muted 
              playsInline 
              referrerPolicy="no-referrer"
              src="/videos/hero-3.mp4"
            />
            <div className="absolute inset-0 bg-black/40 z-1" />
          </div>

          {/* SHARED TEXT LAYERS (Z-index high, centered overlay) */}
          <div className="absolute inset-0 w-full h-full z-30 pointer-events-none flex flex-col justify-between">
            
            {/* Subtitle: "for Professionals" (cursive gold, at the top) */}
            <div 
              className="absolute inset-x-0 top-0 text-center flex justify-center w-full z-40"
              style={{ paddingTop: 'calc(80px + 60px)' }}
            >
              <SplitText
                text={lang === 'FR' ? 'pour les Professionnels' : 'for Professionals'}
                key={`subtitle-${lang}`}
                className="font-luxurious text-[11vw] md:text-[3vw] text-[#CB9D06] tracking-wide"
                charClassName="split-char inline-block"
                autoStart={isH1Done} // Delay starting this until the main H1 completes
                stagger={0.05}
                duration={0.9}
              />
            </div>

            {/* H1 Text: "THE SMART BAKERY SOLUTION" */}
            <div className="absolute inset-x-0 bottom-0 text-center flex justify-center w-full z-40 pb-12 md:pb-0">
              <div className="relative w-full flex justify-center">
                {/* Desktop Version */}
                <h1 ref={h1DesktopRef} className="hidden md:block font-accent text-[8.5vw] lg:text-[7.5vw] leading-[1] whitespace-nowrap tracking-[-0.04em] text-white absolute bottom-[-26px] left-1/2 -translate-x-1/2">
                  <SplitText
                    text={lang === 'FR' ? 'LA SOLUTION DE BOULANGERIE INTELLIGENTE' : 'THE SMART BAKERY SOLUTION'}
                    key={`h1-desktop-${lang}`}
                    charClassName="split-char font-accent"
                    stagger={0.02}
                    duration={0.8}
                    onComplete={() => setIsH1Done(true)}
                  />
                </h1>
                
                {/* Mobile Version */}
                <h1 className="md:hidden font-accent text-[28px] sm:text-[34px] leading-[1.1] text-center text-white px-4 absolute bottom-[48px] w-full max-w-full">
                  <SplitText
                    text={lang === 'FR' ? 'LA SOLUTION DE BOULANGERIE INTELLIGENTE' : 'THE SMART BAKERY SOLUTION'}
                    key={`h1-mobile-${lang}`}
                    charClassName="split-char font-accent"
                    stagger={0.015}
                    duration={0.7}
                    onComplete={() => setIsH1Done(true)}
                  />
                </h1>
              </div>
            </div>

          </div>

          {/* Mouse Scroll Down Guide Overlay (Subtle) */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-35 flex flex-col items-center gap-1.5 opacity-60">
            <span className="text-[10px] tracking-[0.25em] font-manrope text-white/50 uppercase">
              {lang === 'FR' ? 'Défiler' : 'Scroll down'}
            </span>
            <div className="w-[1px] h-8 bg-white/20 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1/2 bg-[#CB9D06] animate-bounce" />
            </div>
          </div>

        </div>
      </div>

      {/* SECTION 2: PRODUCT GALLERY (Masonry Grid) */}
      <ProductGallery currentLang={lang} />

      {/* SECTION 3: ABOUT US (Scroll Reveal Text & infinite loop) */}
      <AboutSection currentLang={lang} />

      {/* SECTION 4: PARTNERING WITH US (cards grid with overlay content) */}
      <PartnerSection currentLang={lang} />

      {/* SECTION 5: FOOTER (Offices directory and bottom bar) */}
      <Footer currentLang={lang} scrollToSection={scrollToSection} />
    </div>
  );
}
