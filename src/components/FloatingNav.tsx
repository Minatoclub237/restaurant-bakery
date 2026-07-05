import React from 'react';
import { Download, MessageCircle } from 'lucide-react';

interface FloatingNavProps {
  currentLang: 'FR' | 'EN';
  onChatClick?: () => void;
  onDownloadClick?: () => void;
}

export const FloatingNav: React.FC<FloatingNavProps> = ({ currentLang, onChatClick, onDownloadClick }) => {
  return (
    <div
      id="floating-nav"
      className="fixed right-4 md:right-6 top-1/2 -translate-y-1/2 z-45 hidden md:flex flex-col gap-4"
    >
      {/* Button 1: Download Brochure */}
      <button
        onClick={onDownloadClick}
        className="group relative flex items-center justify-end h-12 rounded-full bg-black text-white hover:bg-[#CB9D06] transition-all duration-300 border border-white/10 shadow-lg cursor-pointer overflow-hidden p-3"
        style={{ width: '48px' }}
      >
        <div className="absolute right-3 top-1/2 -translate-y-1/2">
          <Download className="w-5 h-5" />
        </div>
        <span className="opacity-0 group-hover:opacity-100 mr-8 whitespace-nowrap text-xs font-manrope font-semibold tracking-wider uppercase transition-opacity duration-300">
          {currentLang === 'FR' ? 'Brochure' : 'Download Brochure'}
        </span>
      </button>

      {/* Button 2: LinkedIn */}
      <a
        href="https://www.linkedin.com"
        target="_blank"
        rel="noopener noreferrer"
        className="group relative flex items-center justify-end h-12 rounded-full bg-black text-white hover:bg-[#CB9D06] transition-all duration-300 border border-white/10 shadow-lg cursor-pointer overflow-hidden p-3"
        style={{ width: '48px' }}
      >
        <div className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 flex items-center justify-center">
          <svg className="w-5 h-5" viewBox="0 0 32 32">
            <path d="M12.6186 9.69215C12.6186 10.6267 11.8085 11.3843 10.8093 11.3843C9.81004 11.3843 9 10.6267 9 9.69215C9 8.7576 9.81004 8 10.8093 8C11.8085 8 12.6186 8.7576 12.6186 9.69215Z" fill="currentColor"/>
            <path d="M9.24742 12.6281H12.3402V22H9.24742V12.6281Z" fill="currentColor"/>
            <path d="M17.3196 12.6281H14.2268V22H17.3196C17.3196 22 17.3196 19.0496 17.3196 17.2049C17.3196 16.0976 17.6977 14.9855 19.2062 14.9855C20.911 14.9855 20.9008 16.4345 20.8928 17.5571C20.8824 19.0244 20.9072 20.5219 20.9072 22H24V17.0537C23.9738 13.8954 23.1508 12.4401 20.4433 12.4401C18.8354 12.4401 17.8387 13.1701 17.3196 13.8305V12.6281Z" fill="currentColor"/>
          </svg>
        </div>
        <span className="opacity-0 group-hover:opacity-100 mr-8 whitespace-nowrap text-xs font-manrope font-semibold tracking-wider uppercase transition-opacity duration-300">
          LinkedIn
        </span>
      </a>

      {/* Button 3: Chat With Us */}
      <button
        onClick={onChatClick}
        className="group relative flex items-center justify-end h-12 rounded-full bg-black text-white hover:bg-[#CB9D06] transition-all duration-300 border border-white/10 shadow-lg cursor-pointer overflow-hidden p-3"
        style={{ width: '48px' }}
      >
        <div className="absolute right-3 top-1/2 -translate-y-1/2">
          <MessageCircle className="w-5 h-5" />
        </div>
        <span className="opacity-0 group-hover:opacity-100 mr-8 whitespace-nowrap text-xs font-manrope font-semibold tracking-wider uppercase transition-opacity duration-300">
          {currentLang === 'FR' ? 'Nous contacter' : 'Chat With Us'}
        </span>
      </button>

      {/* Inline styles to handle hover width expansion cleanly and smoothly */}
      <style>{`
        #floating-nav button:hover, #floating-nav a:hover {
          width: 220px !important;
        }
      `}</style>
    </div>
  );
};
