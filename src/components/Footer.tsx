import React from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';

interface FooterProps {
  currentLang: 'FR' | 'EN';
  scrollToSection: (id: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ currentLang, scrollToSection }) => {
  const offices = currentLang === 'FR' ? [
    {
      region: "Siège Social (France)",
      companyName: "Bakery Facilities (France) SAS",
      address: "12 Rue de l'Arsenal, 75004 Paris, France",
      phone: "+33 1 42 77 88 40",
      email: "contact@bakeryfacilities.fr"
    },
    {
      region: "Belgique (Bruxelles)",
      companyName: "Bakery Facilities (Belgique) SA",
      address: "Rue de la Loi 15, 1000 Bruxelles, Belgique",
      phone: "+32 2 511 88 40",
      email: "belgique@bakeryfacilities.com"
    },
    {
      region: "Suisse (Lausanne)",
      companyName: "Bakery Facilities (Suisse) Sàrl",
      address: "Avenue de la Gare 10, 1003 Lausanne, Suisse",
      phone: "+41 21 312 88 40",
      email: "suisse@bakeryfacilities.com"
    },
    {
      region: "Canada (Montréal)",
      companyName: "Bakery Facilities (Canada) Inc.",
      address: "240 Rue Saint-Jacques, Montréal, QC H2Y 1L9, Canada",
      phone: "+1 514 842 88 40",
      email: "canada@bakeryfacilities.com"
    }
  ] : [
    {
      region: "Corporate Headquarters (France)",
      companyName: "Bakery Facilities (France) SAS",
      address: "12 Rue de l'Arsenal, 75004 Paris, France",
      phone: "+33 1 42 77 88 40",
      email: "contact@bakeryfacilities.fr"
    },
    {
      region: "Belgium (Brussels)",
      companyName: "Bakery Facilities (Belgique) SA",
      address: "Rue de la Loi 15, 1000 Brussels, Belgium",
      phone: "+32 2 511 88 40",
      email: "belgique@bakeryfacilities.com"
    },
    {
      region: "Switzerland (Lausanne)",
      companyName: "Bakery Facilities (Suisse) Sàrl",
      address: "Avenue de la Gare 10, 1003 Lausanne, Switzerland",
      phone: "+41 21 312 88 40",
      email: "suisse@bakeryfacilities.com"
    },
    {
      region: "Canada (Montreal)",
      companyName: "Bakery Facilities (Canada) Inc.",
      address: "240 Rue Saint-Jacques, Montreal, QC H2Y 1L9, Canada",
      phone: "+1 514 842 88 40",
      email: "canada@bakeryfacilities.com"
    }
  ];

  return (
    <footer id="footer" className="bg-white text-black w-full overflow-hidden">
      {/* Top Section */}
      <div className="px-6 md:px-10 lg:px-16 pt-16 md:pt-24 pb-12 md:pb-16 border-b border-gray-100">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-6 items-start">
          
          {/* Contact shortcuts on Left */}
          <div className="md:col-span-5 flex flex-col gap-4">
            <div className="flex items-center gap-2 text-xs text-black/40 uppercase tracking-[0.2em] font-manrope font-semibold">
              <Phone className="w-4.5 h-4.5 text-[#CB9D06]" />
              <span>{currentLang === 'FR' ? "Commandes Immédiates & Support" : "Immediate Orders & Support"}</span>
            </div>
            <a 
              href="tel:+33142778840" 
              className="text-2xl md:text-3xl font-accent tracking-tight text-black hover:text-[#CB9D06] transition-colors duration-200"
            >
              +33 1 42 77 88 40
            </a>
            
            <div className="flex items-center gap-2 text-xs text-black/40 uppercase tracking-[0.2em] font-manrope font-semibold mt-4">
              <Mail className="w-4.5 h-4.5 text-[#CB9D06]" />
              <span>{currentLang === 'FR' ? "Commandes Générales & Demandes" : "General Orders & Inquiries"}</span>
            </div>
            <a 
              href="mailto:contact@bakeryfacilities.fr" 
              className="text-lg font-bold text-black hover:text-[#CB9D06] transition-colors duration-200"
            >
              contact@bakeryfacilities.fr
            </a>
          </div>

          {/* Right Section containing Columns */}
          <div className="md:col-span-7 grid grid-cols-2 gap-8 md:pl-12">
            
            {/* Navigate column */}
            <div className="flex flex-col gap-4">
              <h4 className="text-xs uppercase tracking-[0.2em] text-black/40 font-manrope font-bold">
                {currentLang === 'FR' ? "Navigation" : "Navigate"}
              </h4>
              <ul className="flex flex-col gap-2.5">
                <li>
                  <button 
                    onClick={() => scrollToSection('about-us')} 
                    className="text-[15px] font-manrope font-medium text-black hover:text-[#CB9D06] transition-colors duration-200 text-left cursor-pointer"
                  >
                    {currentLang === 'FR' ? "À Propos de Nous" : "About Us"}
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => scrollToSection('partnering')} 
                    className="text-[15px] font-manrope font-medium text-black hover:text-[#CB9D06] transition-colors duration-200 text-left cursor-pointer"
                  >
                    {currentLang === 'FR' ? "Devenir Partenaire" : "Partnering With Us"}
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => scrollToSection('products')} 
                    className="text-[15px] font-manrope font-medium text-black hover:text-[#CB9D06] transition-colors duration-200 text-left cursor-pointer"
                  >
                    {currentLang === 'FR' ? "Nos Produits" : "Our Products"}
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => scrollToSection('footer')} 
                    className="text-[15px] font-manrope font-medium text-black hover:text-[#CB9D06] transition-colors duration-200 text-left cursor-pointer"
                  >
                    {currentLang === 'FR' ? "Contactez-nous !" : "Let's Connect!"}
                  </button>
                </li>
              </ul>
            </div>

            {/* Social column */}
            <div className="flex flex-col gap-4">
              <h4 className="text-xs uppercase tracking-[0.2em] text-black/40 font-manrope font-bold">
                {currentLang === 'FR' ? "Réseaux & Actualités" : "Social & News"}
              </h4>
              <ul className="flex flex-col gap-2.5">
                <li>
                  <a 
                    href="https://wa.me/33142778840" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="text-[15px] font-manrope font-medium text-black hover:text-[#CB9D06] transition-colors duration-200"
                  >
                    {currentLang === 'FR' ? "Chat WhatsApp" : "WhatsApp Chat"}
                  </a>
                </li>
                <li>
                  <a 
                    href="https://www.linkedin.com" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="text-[15px] font-manrope font-medium text-black hover:text-[#CB9D06] transition-colors duration-200"
                  >
                    {currentLang === 'FR' ? "Profil LinkedIn" : "LinkedIn Profile"}
                  </a>
                </li>
                <li>
                  <a 
                    href="https://www.bridordefrance.com" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="text-[15px] font-manrope font-medium text-black hover:text-[#CB9D06] transition-colors duration-200"
                  >
                    {currentLang === 'FR' ? "S'abonner à la Newsletter" : "Newsletter Subscription"}
                  </a>
                </li>
              </ul>
            </div>

          </div>
        </div>
      </div>

      {/* Office Locations */}
      <div className="px-6 md:px-10 lg:px-16 py-12 bg-gray-50/50">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-6">
          {offices.map((office, idx) => (
            <div key={idx} className="flex flex-col gap-2.5">
              {/* Region Label: 12px uppercase tracking-wider text-black/40 */}
              <p className="text-[12px] uppercase tracking-wider text-black/40 font-manrope font-bold">
                {office.region}
              </p>
              {/* Company Name: 13px font-semibold */}
              <h5 className="text-[13px] font-semibold text-black font-manrope">
                {office.companyName}
              </h5>
              {/* Address: 12px text-black/60 */}
              <p className="text-[12px] text-black/60 leading-relaxed font-body">
                {office.address}
              </p>
              {/* Phone + Email details with icons */}
              <div className="flex flex-col gap-1 mt-1 text-[11px] font-manrope text-black/70">
                <span className="flex items-center gap-1.5 hover:text-[#CB9D06] transition-colors">
                  <Phone className="w-3.5 h-3.5 text-[#CB9D06]" />
                  {office.phone}
                </span>
                <span className="flex items-center gap-1.5 hover:text-[#CB9D06] transition-colors break-all">
                  <Mail className="w-3.5 h-3.5 text-[#CB9D06]" />
                  {office.email}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Bar: solid black */}
      <div className="bg-black text-white px-6 md:px-10 lg:px-16 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-[12px] text-white/40 font-manrope">
        <div>
          © {new Date().getFullYear()} Bakery Facilities. {currentLang === 'FR' ? "Tous droits réservés." : "All rights reserved."}
        </div>
        <div className="flex gap-6">
          <a href="#privacy" className="hover:text-white transition-colors duration-200">
            {currentLang === 'FR' ? "Politique de Confidentialité" : "Privacy Policy"}
          </a>
          <a href="#terms" className="hover:text-white transition-colors duration-200">
            {currentLang === 'FR' ? "Conditions d'Utilisation" : "Terms of Service"}
          </a>
        </div>
      </div>
    </footer>
  );
};
