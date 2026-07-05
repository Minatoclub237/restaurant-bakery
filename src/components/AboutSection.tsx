import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface AboutSectionProps {
  currentLang: 'FR' | 'EN';
}

export const AboutSection: React.FC<AboutSectionProps> = ({ currentLang }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);

  const rawText = currentLang === 'FR'
    ? "En 1976, M. Louis Le Duff a ouvert le premier restaurant de restauration rapide à la française, établissant un héritage culinaire fondé sur la qualité et la passion. Au fil des décennies, ce dévouement a évolué pour donner naissance à Bakery Facilities, un leader mondial des solutions de boulangerie B2B de premier choix. Nous collaborons avec des acteurs d'élite de la restauration, en nous approvisionnant uniquement auprès de fournisseurs artisanaux hautement qualifiés, pour inspirer les chefs et boulangers du monde entier. Aujourd'hui, nous créons des expériences culinaires inoubliables grâce à une gamme qui allie traditions boulangères ancestrales et efficacité technologique de pointe, garantissant que chaque croissant, baguette et dessert incarne le summum de la gastronomie française."
    : "In 1976, Mr Louis Le Duff Opened The First French Casual Food Restaurant, establishing a culinary legacy built on quality and passion. Over the decades, this dedication has evolved into Bakery Facilities, a global leader in premium B2B bakery solutions. We partner with elite foodservice operations, sourcing only from the most trusted artisanal suppliers, to empower chefs and bakeries worldwide. Today, we craft unforgettable culinary experiences with a portfolio that marries time-honored baking traditions with state-of-the-art technological efficiency, ensuring that every croissant, baguette, and dessert represents the pinnacle of French gastronomic art.";
  
  const words = rawText.split(" ");

  const partners = [
    "Bridor de France",
    "Traiteur de Paris",
    "Panidor",
    "Boncolac",
    "Mademoiselle Desserts",
    "Mountry",
    "Pfalzgraf",
    "Dolceria Alba",
    "St Michel",
    "Poppies Bakeries",
    "Alysse Food",
    "Les Delices du Chef"
  ];

  useEffect(() => {
    if (!textRef.current || !containerRef.current) return;

    const revealWords = textRef.current.querySelectorAll('.reveal-word');

    // Container rotation scrub animation
    const rotateTween = gsap.fromTo(textRef.current,
      { rotation: 3 },
      {
        rotation: 0,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top bottom",
          end: "bottom bottom",
          scrub: true,
        }
      }
    );

    // Word opacity & blur scrub animation
    const wordsTween = gsap.fromTo(revealWords,
      { opacity: 0.1, filter: "blur(4px)" },
      {
        opacity: 1,
        filter: "blur(0px)",
        stagger: 0.05,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top bottom-=20%",
          end: "bottom bottom",
          scrub: true,
        }
      }
    );

    return () => {
      rotateTween.kill();
      wordsTween.kill();
      ScrollTrigger.getAll().forEach(t => {
        if (t.vars.trigger === containerRef.current) {
          t.kill();
        }
      });
    };
  }, [currentLang]); // Re-bind on language switch

  return (
    <section 
      id="about-us" 
      ref={containerRef}
      className="bg-white py-16 md:py-32 flex flex-col items-center justify-center px-6 md:px-[18%] overflow-hidden"
    >
      {/* Script Section Title */}
      <h3 className="font-luxurious text-[36px] md:text-[44px] text-center text-black mb-[24px]">
        {currentLang === 'FR' ? "À propos de nous" : "About us"}
      </h3>

      {/* Narrative block with GSAP word scrub animation */}
      <p 
        ref={textRef}
        className="font-accent uppercase text-[20px] leading-[30px] md:text-[34px] md:leading-[50px] text-center text-black tracking-wide origin-center mb-10 transition-transform duration-100"
      >
        {words.map((word, i) => (
          <span 
            key={`${currentLang}-${i}`} 
            className="reveal-word inline-block mr-2 md:mr-3 transition-all duration-150 select-none"
          >
            {word}
          </span>
        ))}
      </p>

      {/* Premium Read More Button */}
      <button 
        className="px-10 py-3.5 bg-black text-white font-manrope text-xs font-semibold tracking-[0.2em] uppercase hover:bg-[#CB9D06] transition-colors duration-300 rounded-[2px] shadow-sm cursor-pointer hover:shadow-md"
        onClick={() => window.open('https://www.bridordefrance.com', '_blank')}
      >
        {currentLang === 'FR' ? "En savoir plus" : "Read more"}
      </button>

      {/* Partners Infinite Scrolling Logo Loop */}
      <div className="relative w-full mt-16 md:mt-[140px] select-none">
        {/* Left white overlay gradient */}
        <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
        
        {/* Right white overlay gradient */}
        <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

        {/* Scrolling Track Container */}
        <div className="w-full overflow-hidden flex gap-12 py-4">
          {/* Main Track */}
          <div className="flex gap-12 animate-marquee shrink-0">
            {partners.map((partner, index) => (
              <span 
                key={index} 
                className="font-body text-[13px] md:text-[14px] tracking-[0.2em] uppercase text-black/40 whitespace-nowrap font-medium"
              >
                {partner}
              </span>
            ))}
          </div>
          {/* Duplicate Track for Seamlessness */}
          <div className="flex gap-12 animate-marquee shrink-0" aria-hidden="true">
            {partners.map((partner, index) => (
              <span 
                key={`dup-${index}`} 
                className="font-body text-[13px] md:text-[14px] tracking-[0.2em] uppercase text-black/40 whitespace-nowrap font-medium"
              >
                {partner}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
