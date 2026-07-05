import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface GalleryItem {
  id: string;
  name: string;
  image: string;
  yOffset: number; // For the entry offset y parameter
  colSpanDesktop?: string;
  aspectDesktop?: string;
}

interface ProductGalleryProps {
  currentLang: 'FR' | 'EN';
}

export const ProductGallery: React.FC<ProductGalleryProps> = ({ currentLang }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<(HTMLDivElement | null)[]>([]);

  const items: GalleryItem[] = [
    {
      id: "viennese-pastry",
      name: currentLang === 'FR' ? "Viennoiserie" : "Viennese Pastry",
      image: "/images/gallery-1.jpg",
      yOffset: 0
    },
    {
      id: "bread",
      name: currentLang === 'FR' ? "Pain" : "Bread",
      image: "/images/gallery-2.jpg",
      yOffset: 30
    },
    {
      id: "dessert",
      name: currentLang === 'FR' ? "Dessert" : "Dessert",
      image: "/images/gallery-3.jpg",
      yOffset: -15
    },
    {
      id: "savory",
      name: currentLang === 'FR' ? "Salé" : "Savory",
      image: "/images/gallery-4.jpg",
      yOffset: 45
    },
    {
      id: "sweet-treats",
      name: currentLang === 'FR' ? "Douceurs Sucrées" : "Sweet Treats",
      image: "/images/gallery-5.jpg",
      yOffset: 10
    },
    {
      id: "culinary-aid",
      name: currentLang === 'FR' ? "Aide Culinaire" : "Culinary Aid",
      image: "/images/gallery-6.jpg",
      yOffset: 0,
      colSpanDesktop: "lg:col-span-2",
      aspectDesktop: "lg:aspect-[3/2]" // Adjust aspect ratio for double span
    },
    {
      id: "ingredient",
      name: currentLang === 'FR' ? "Ingrédients" : "Ingredient",
      image: "/images/gallery-7.jpg",
      yOffset: 25
    }
  ];

  useEffect(() => {
    if (!containerRef.current) return;

    // Filter out any null entries in our array ref
    const validElements = itemsRef.current.filter((el): el is HTMLDivElement => el !== null);

    // Set initial state
    validElements.forEach((el, index) => {
      const itemY = items[index].yOffset;
      gsap.set(el, {
        opacity: 0,
        y: itemY + 120,
        filter: 'blur(10px)',
      });
    });

    // Trigger animation
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 85%",
        once: true,
      }
    });

    tl.to(validElements, {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      duration: 0.8,
      ease: "power3.out",
      stagger: 0.05
    });

    return () => {
      ScrollTrigger.getAll().forEach(trigger => {
        if (trigger.vars.trigger === containerRef.current) {
          trigger.kill();
        }
      });
    };
  }, [currentLang]); // Re-run when language changes

  return (
    <section id="products" className="bg-white py-12 md:py-24 flex justify-center overflow-hidden">
      <div ref={containerRef} className="w-[90%] md:w-[65%]">
        {/* Section title (Subtle) */}
        <div className="mb-12 text-center md:text-left">
          <p className="text-xs uppercase tracking-[0.25em] text-[#CB9D06] font-manrope font-semibold mb-2">
            {currentLang === 'FR' ? "Nos Offres" : "Our Offerings"}
          </p>
          <h2 className="font-accent text-3xl md:text-5xl text-black">
            {currentLang === 'FR' ? "Gamme de Produits" : "Product Portfolio"}
          </h2>
        </div>

        {/* Masonry Grid Layout */}
        <div 
          className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-10 lg:gap-y-[40px] items-start"
          style={{ padding: '4px' }}
        >
          {items.map((item, index) => {
            const isDoubleSpan = item.colSpanDesktop ? true : false;
            
            return (
              <div
                key={item.id}
                ref={(el) => { itemsRef.current[index] = el; }}
                className={`flex flex-col group ${item.colSpanDesktop || 'col-span-1'}`}
              >
                {/* Image Container with precise aspect-ratio mapping */}
                <div 
                  className={`relative w-full overflow-hidden bg-gray-50 rounded-[2px] shadow-sm cursor-pointer aspect-[3/4] ${
                    isDoubleSpan ? 'lg:aspect-[8/5]' : ''
                  }`}
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transform scale-100 group-hover:scale-125"
                    style={{
                      transition: 'transform 6s cubic-bezier(0.22, 0.61, 0.36, 1)'
                    }}
                  />
                  {/* Subtle Elegant Overlay */}
                  <div className="absolute inset-0 bg-black/5 opacity-100 group-hover:opacity-0 transition-opacity duration-500" />
                </div>
                
                {/* Labels: Left aligned, black text, manrope font */}
                <span className="text-left text-black text-sm mt-3 font-manrope font-semibold tracking-wide">
                  {item.name}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
