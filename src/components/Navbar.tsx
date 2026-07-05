import React, { useState, useEffect, useRef } from 'react';
import { Globe, Menu, X, ChevronDown } from 'lucide-react';
import { MenuItem } from '../types';

interface NavbarProps {
  currentLang: 'FR' | 'EN';
  setLang: (lang: 'FR' | 'EN') => void;
  scrollToSection: (id: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentLang, setLang, scrollToSection }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeRegion, setActiveRegion] = useState('France');
  const [regionOpen, setRegionOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileAccordion, setMobileAccordion] = useState<string | null>(null);

  const regionRef = useRef<HTMLDivElement>(null);

  const regions = currentLang === 'FR'
    ? ["France", "Belgique", "Suisse", "Canada"]
    : ["France", "Belgium", "Switzerland", "Canada"];

  useEffect(() => {
    if (currentLang === 'FR') {
      if (activeRegion === 'Belgium') setActiveRegion('Belgique');
      if (activeRegion === 'Switzerland') setActiveRegion('Suisse');
    } else {
      if (activeRegion === 'Belgique') setActiveRegion('Belgium');
      if (activeRegion === 'Suisse') setActiveRegion('Switzerland');
    }
  }, [currentLang]);

  const leftMenu: MenuItem[] = currentLang === 'FR' ? [
    {
      title: "À Propos",
      submenu: [
        { label: "Notre Histoire" },
        { label: "Experts Boulangers" },
        { label: "Expériences culinaires" }
      ]
    },
    {
      title: "Partenariat",
      submenu: [
        { label: "Sourcing de confiance" },
        { label: "Opérations Clients" },
        { label: "Nos Experts" }
      ]
    }
  ] : [
    {
      title: "About Us",
      submenu: [
        { label: "Our History" },
        { label: "Food Service Experts" },
        { label: "Creating unforgettable experiences" }
      ]
    },
    {
      title: "Partnering",
      submenu: [
        { label: "Trusted sourcing..." },
        { label: "Empowering Operations" },
        { label: "Our Experts" }
      ]
    }
  ];

  const rightMenu: MenuItem[] = currentLang === 'FR' ? [
    {
      title: "Nos Produits",
      submenu: [
        { label: "Viennoiserie" },
        { label: "Pain" },
        { label: "Dessert" },
        { label: "Salé" },
        { label: "Pâtisserie" },
        { label: "Aide Culinaire" },
        { label: "Ingrédient" }
      ]
    },
    {
      title: "Contact",
      submenu: [
        { label: "Nous Contacter" },
        { label: "LinkedIn" },
        { label: "WhatsApp" },
        { label: "Newsletter" },
        { label: "Brochure" },
        { label: "Nous Rejoindre" }
      ]
    }
  ] : [
    {
      title: "Our Products",
      submenu: [
        { label: "Viennese Pastry" },
        { label: "Bread" },
        { label: "Dessert" },
        { label: "Savory" },
        { label: "Speciality Pastry" },
        { label: "Culinary Aid" },
        { label: "Ingredient" }
      ]
    },
    {
      title: "Let's Connect",
      submenu: [
        { label: "Contact Us" },
        { label: "LinkedIn" },
        { label: "WhatsApp" },
        { label: "Newsletter" },
        { label: "Brochure" },
        { label: "Join Us" }
      ]
    }
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close region selector on click outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (regionRef.current && !regionRef.current.contains(e.target as Node)) {
        setRegionOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSubmenuClick = (label: string) => {
    setActiveDropdown(null);
    setMobileMenuOpen(false);

    // Scroll mapping
    const labelLower = label.toLowerCase();
    if (labelLower.includes("history") || labelLower.includes("histoire") || labelLower.includes("about") || labelLower.includes("propos") || labelLower.includes("experiences") || labelLower.includes("expériences")) {
      scrollToSection("about-us");
    } else if (labelLower.includes("product") || labelLower.includes("produit") || labelLower.includes("pastry") || labelLower.includes("viennois") || labelLower.includes("bread") || labelLower.includes("pain") || labelLower.includes("dessert") || labelLower.includes("savory") || labelLower.includes("salé") || labelLower.includes("culinary") || labelLower.includes("culinaire") || labelLower.includes("ingredient") || labelLower.includes("ingrédient") || labelLower.includes("patisserie") || labelLower.includes("pâtisserie")) {
      scrollToSection("products");
    } else if (labelLower.includes("partner") || labelLower.includes("parten") || labelLower.includes("sourcing") || labelLower.includes("fournisseur") || labelLower.includes("safety") || labelLower.includes("operations") || labelLower.includes("opérations") || labelLower.includes("experts")) {
      scrollToSection("partnering");
    } else if (labelLower.includes("connect") || labelLower.includes("contact") || labelLower.includes("linkedin") || labelLower.includes("whatsapp") || labelLower.includes("newsletter") || labelLower.includes("brochure") || labelLower.includes("rejoindre") || labelLower.includes("join")) {
      scrollToSection("footer");
    }
  };

  return (
    <>
      <nav
        id="navbar"
        className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 md:px-10 transition-all duration-300 ${
          isScrolled
            ? 'bg-black/90 backdrop-blur-[80px] shadow-md py-2'
            : 'bg-transparent py-5 md:py-6'
        }`}
      >
        {/* Left: Region Selection Dropdown */}
        <div ref={regionRef} className="relative z-50">
          <button
            onClick={() => setRegionOpen(!regionOpen)}
            className="flex items-center gap-1.5 text-xs md:text-sm font-body font-medium text-white/90 hover:text-[#CB9D06] transition-colors py-2 cursor-pointer"
          >
            <Globe className="w-4 h-4 text-white/70" />
            <span className="hidden sm:inline">{activeRegion}</span>
            <ChevronDown className="w-3 h-3 text-white/50" />
          </button>

          {regionOpen && (
            <div className="absolute left-0 mt-1 w-48 bg-white border border-gray-100 shadow-xl rounded-[2px] py-1 animate-in fade-in slide-in-from-top-1 duration-150">
              {regions.map((region) => (
                <button
                  key={region}
                  onClick={() => {
                    setActiveRegion(region);
                    setRegionOpen(false);
                  }}
                  className={`w-full text-left px-4 py-2 text-xs font-manrope transition-colors cursor-pointer ${
                    activeRegion === region
                      ? 'bg-[#CB9D06] text-white font-semibold'
                      : 'text-black hover:bg-gray-100'
                  }`}
                >
                  {region}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Center: Logo and Submenus flanked on Left/Right (Desktop Only) */}
        <div className="hidden lg:flex items-center gap-6 xl:gap-10">
          {/* Left Submenus */}
          {leftMenu.map((item) => (
            <div
              key={item.title}
              className="relative group"
              onMouseEnter={() => setActiveDropdown(item.title)}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button className="text-[13px] tracking-widest font-body uppercase text-white/90 group-hover:text-[#CB9D06] transition-colors py-4 cursor-pointer">
                {item.title}
              </button>
              
              {activeDropdown === item.title && (
                <div className="absolute left-0 top-[100%] w-64 bg-white shadow-xl py-2 z-50 flex flex-col border border-gray-100">
                  {item.submenu.map((sub, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSubmenuClick(sub.label)}
                      className="w-full text-left px-5 py-3 text-[13px] text-black font-manrope font-medium hover:bg-[#CB9D06] hover:text-white transition-colors duration-200 cursor-pointer"
                    >
                      {sub.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}

          {/* Core SVG Logo */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center justify-center transition-all duration-300 transform hover:scale-105 mx-2"
          >
            <svg
              className={`transition-all duration-300 ${
                isScrolled ? 'h-7 w-7 md:h-8 md:w-8' : 'h-10 w-10 md:h-12 md:w-12'
              }`}
              viewBox="0 0 305 304"
              fill="none"
            >
              <path d="M157.135 303.572C157.135 222.53 223.131 156.832 304.174 156.832V303.572H157.135Z" fill="white" />
              <path d="M147.039 303.572C147.039 222.53 81.0425 156.832 0 156.832V303.572H147.039Z" fill="white" />
              <path d="M157.135 0C157.135 81.0426 223.131 146.74 304.174 146.74C304.174 65.698 238.178 0 157.135 0Z" fill="white" />
              <path d="M147.039 0C147.039 81.0426 81.0425 146.74 0 146.74C0 65.698 65.9962 0 147.039 0Z" fill="white" />
            </svg>
          </button>

          {/* Right Submenus */}
          {rightMenu.map((item) => (
            <div
              key={item.title}
              className="relative group"
              onMouseEnter={() => setActiveDropdown(item.title)}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button className="text-[13px] tracking-widest font-body uppercase text-white/90 group-hover:text-[#CB9D06] transition-colors py-4 cursor-pointer">
                {item.title}
              </button>

              {activeDropdown === item.title && (
                <div className="absolute left-0 top-[100%] w-64 bg-white shadow-xl py-2 z-50 flex flex-col border border-gray-100">
                  {item.submenu.map((sub, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSubmenuClick(sub.label)}
                      className="w-full text-left px-5 py-3 text-[13px] text-black font-manrope font-medium hover:bg-[#CB9D06] hover:text-white transition-colors duration-200 cursor-pointer"
                    >
                      {sub.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Logo and Hamburger (Mobile Viewports Only) */}
        <div className="lg:hidden flex items-center justify-center">
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center justify-center cursor-pointer"
          >
            <svg
              className={`transition-all duration-300 ${
                isScrolled ? 'h-6 w-6' : 'h-8 w-8'
              }`}
              viewBox="0 0 305 304"
              fill="none"
            >
              <path d="M157.135 303.572C157.135 222.53 223.131 156.832 304.174 156.832V303.572H157.135Z" fill="white" />
              <path d="M147.039 303.572C147.039 222.53 81.0425 156.832 0 156.832V303.572H147.039Z" fill="white" />
              <path d="M157.135 0C157.135 81.0426 223.131 146.74 304.174 146.74C304.174 65.698 238.178 0 157.135 0Z" fill="white" />
              <path d="M147.039 0C147.039 81.0426 81.0425 146.74 0 146.74C0 65.698 65.9962 0 147.039 0Z" fill="white" />
            </svg>
          </button>
        </div>

        {/* Right Side: Language switcher + Mobile Menu trigger */}
        <div className="flex items-center gap-3">
          {/* Language Switcher */}
          <div className="flex rounded-[2px] overflow-hidden border border-white/20 p-0.5 text-xs">
            <button
              onClick={() => setLang('FR')}
              className={`px-2 py-1 font-body transition-colors rounded-[1px] cursor-pointer ${
                currentLang === 'FR' ? 'bg-[#CB9D06] text-white font-semibold' : 'text-white/60 hover:text-white'
              }`}
            >
              FR
            </button>
            <button
              onClick={() => setLang('EN')}
              className={`px-2 py-1 font-body transition-colors rounded-[1px] cursor-pointer ${
                currentLang === 'EN' ? 'bg-[#CB9D06] text-white font-semibold' : 'text-white/60 hover:text-white'
              }`}
            >
              EN
            </button>
          </div>

          {/* Mobile Menu Hamburger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-1.5 text-white/90 hover:text-[#CB9D06] transition-colors cursor-pointer"
            aria-label="Toggle mobile menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Full-Screen Overlay Navigation */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-black/95 backdrop-blur-md text-white flex flex-col justify-start pt-24 pb-8 px-6 overflow-y-auto animate-in fade-in zoom-in-95 duration-200">
          <div className="flex flex-col gap-4 mt-4">
            {/* About Us Mobile Accordion */}
            <div className="border-b border-white/10 pb-3">
              <button
                onClick={() => setMobileAccordion(mobileAccordion === 'about' ? null : 'about')}
                className="w-full flex items-center justify-between py-2 text-lg font-body uppercase tracking-widest text-left cursor-pointer"
              >
                <span>{currentLang === 'FR' ? 'À Propos' : 'About Us'}</span>
                <ChevronDown className={`w-5 h-5 text-white/60 transition-transform ${mobileAccordion === 'about' ? 'rotate-180' : ''}`} />
              </button>
              {mobileAccordion === 'about' && (
                <div className="mt-2 pl-4 flex flex-col gap-3">
                  {leftMenu[0].submenu.map((sub, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSubmenuClick(sub.label)}
                      className="text-left text-sm font-manrope text-white/70 hover:text-[#CB9D06] py-1"
                    >
                      {sub.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Partnering Mobile Accordion */}
            <div className="border-b border-white/10 pb-3">
              <button
                onClick={() => setMobileAccordion(mobileAccordion === 'partner' ? null : 'partner')}
                className="w-full flex items-center justify-between py-2 text-lg font-body uppercase tracking-widest text-left cursor-pointer"
              >
                <span>{currentLang === 'FR' ? 'Partenariat' : 'Partnering With Us'}</span>
                <ChevronDown className={`w-5 h-5 text-white/60 transition-transform ${mobileAccordion === 'partner' ? 'rotate-180' : ''}`} />
              </button>
              {mobileAccordion === 'partner' && (
                <div className="mt-2 pl-4 flex flex-col gap-3">
                  {leftMenu[1].submenu.map((sub, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSubmenuClick(sub.label)}
                      className="text-left text-sm font-manrope text-white/70 hover:text-[#CB9D06] py-1"
                    >
                      {sub.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Products Mobile Accordion */}
            <div className="border-b border-white/10 pb-3">
              <button
                onClick={() => setMobileAccordion(mobileAccordion === 'products' ? null : 'products')}
                className="w-full flex items-center justify-between py-2 text-lg font-body uppercase tracking-widest text-left cursor-pointer"
              >
                <span>{currentLang === 'FR' ? 'Nos Produits' : 'Our Products'}</span>
                <ChevronDown className={`w-5 h-5 text-white/60 transition-transform ${mobileAccordion === 'products' ? 'rotate-180' : ''}`} />
              </button>
              {mobileAccordion === 'products' && (
                <div className="mt-2 pl-4 flex flex-col gap-3">
                  {rightMenu[0].submenu.map((sub, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSubmenuClick(sub.label)}
                      className="text-left text-sm font-manrope text-white/70 hover:text-[#CB9D06] py-1"
                    >
                      {sub.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Let's Connect Mobile Accordion */}
            <div className="border-b border-white/10 pb-3">
              <button
                onClick={() => setMobileAccordion(mobileAccordion === 'connect' ? null : 'connect')}
                className="w-full flex items-center justify-between py-2 text-lg font-body uppercase tracking-widest text-left cursor-pointer"
              >
                <span>{currentLang === 'FR' ? 'Contact' : "Let's Connect !"}</span>
                <ChevronDown className={`w-5 h-5 text-white/60 transition-transform ${mobileAccordion === 'connect' ? 'rotate-180' : ''}`} />
              </button>
              {mobileAccordion === 'connect' && (
                <div className="mt-2 pl-4 flex flex-col gap-3">
                  {rightMenu[1].submenu.map((sub, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSubmenuClick(sub.label)}
                      className="text-left text-sm font-manrope text-white/70 hover:text-[#CB9D06] py-1"
                    >
                      {sub.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Quick Contact Info */}
            <div className="mt-8 flex flex-col gap-2">
              <p className="text-xs uppercase tracking-wider text-white/40">
                {currentLang === 'FR' ? 'Commandes immédiates' : 'Immediate orders'}
              </p>
              <a href="tel:+33142778840" className="text-base font-bold text-[#CB9D06]">+33 1 42 77 88 40</a>
              <a href="mailto:contact@bakeryfacilities.fr" className="text-sm text-white/70 hover:text-white underline">contact@bakeryfacilities.fr</a>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
