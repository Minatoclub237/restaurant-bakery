import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from './SplitText';
import { LottieIcon } from './LottieIcons';

gsap.registerPlugin(ScrollTrigger);

interface PartnerCard {
  id: string;
  label: string;
  iconType: 'sourcing' | 'safety' | 'efficiency' | 'support';
}

interface PartnerSectionProps {
  currentLang: 'FR' | 'EN';
}

export const PartnerSection: React.FC<PartnerSectionProps> = ({ currentLang }) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsContainerRef = useRef<HTMLDivElement>(null);

  const cards: PartnerCard[] = [
    { 
      id: "trusted-sourcing", 
      label: currentLang === 'FR' ? "Sourcing de Confiance" : "Trusted Sourcing", 
      iconType: "sourcing" 
    },
    { 
      id: "food-safety", 
      label: currentLang === 'FR' ? "Normes de Sécurité" : "Food Safety Standards", 
      iconType: "safety" 
    },
    { 
      id: "operational-efficiency", 
      label: currentLang === 'FR' ? "Efficacité Opérationnelle" : "Operational Efficiency", 
      iconType: "efficiency" 
    },
    { 
      id: "expert-support", 
      label: currentLang === 'FR' ? "Accompagnement d'Experts" : "Expert Support", 
      iconType: "support" 
    }
  ];

  useEffect(() => {
    if (!cardsContainerRef.current) return;

    const cardsElements = cardsContainerRef.current.querySelectorAll('.partner-card');

    // Set initial hidden state
    gsap.set(cardsElements, {
      opacity: 0,
      y: 80,
    });

    // Animate cards on scroll
    const trigger = gsap.to(cardsElements, {
      opacity: 1,
      y: 0,
      duration: 0.7,
      stagger: 0.15,
      ease: "power3.out",
      scrollTrigger: {
        trigger: cardsContainerRef.current,
        start: "top 90%",
        once: true,
      }
    });

    return () => {
      trigger.kill();
      ScrollTrigger.getAll().forEach(t => {
        if (t.vars.trigger === cardsContainerRef.current) {
          t.kill();
        }
      });
    };
  }, [currentLang]); // Re-bind on language switch

  return (
    <section 
      id="partnering" 
      ref={sectionRef}
      className="relative w-full min-h-[85vh] py-16 md:py-28 flex flex-col items-center justify-center overflow-hidden bg-cover bg-center"
      style={{
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.75), rgba(0, 0, 0, 0.75)), url('/images/partner-bg.jpg')`
      }}
    >
      {/* Scroll-triggered Title */}
      <div className="mb-12 md:mb-16 text-center px-4">
        <SplitText
          text={currentLang === 'FR' ? "Collaborer Avec Nous" : "Partnering With Us"}
          key={`partner-title-${currentLang}`}
          className="font-accent uppercase text-[30px] md:text-[46px] leading-[1.3] text-white tracking-wide"
          charClassName="split-char inline-block"
          scrollTriggerSelector="#partnering"
          stagger={0.03}
          duration={0.8}
        />
      </div>

      {/* Grid container spanning 64% on desktop */}
      <div 
        ref={cardsContainerRef}
        className="w-[90%] md:w-[64%] grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-[8px]"
      >
        {cards.map((card) => (
          <div
            key={card.id}
            className="partner-card bg-black border border-white/5 px-4 md:px-6 py-8 md:py-10 flex flex-col items-center justify-center text-center gap-4 group hover:border-[#CB9D06]/30 transition-colors duration-300 rounded-[2px]"
          >
            {/* Interactive Vector Icon */}
            <div className="transform group-hover:scale-110 transition-transform duration-300">
              <LottieIcon type={card.iconType} className="w-10 h-10 md:w-12 md:h-12" />
            </div>

            {/* Label: text-primary, body font, capitalized */}
            <span className="text-white font-body text-[12px] md:text-[14px] font-medium tracking-wide capitalize group-hover:text-[#CB9D06] transition-colors duration-200 mt-2">
              {card.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};
