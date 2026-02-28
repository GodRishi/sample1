
import React from 'react';
import { MessageSquare, PhoneCall } from 'lucide-react';

const StickyContactBar: React.FC = () => {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-[60] md:bottom-12 md:right-12 md:left-auto flex flex-row md:flex-col gap-px md:gap-6 shadow-3xl">
      <a 
        href="https://wa.me/912212345678" 
        target="_blank" 
        rel="noopener noreferrer"
        className="flex-1 md:w-20 md:h-20 bg-[#25D366] text-white flex items-center justify-center py-5 md:rounded-full hover:scale-110 transition-transform duration-500 shadow-2xl relative group"
        title="WhatsApp Concierge"
      >
        <MessageSquare size={28} />
        <span className="ml-3 md:hidden font-bold uppercase tracking-ultra-wide text-[9px]">Connect WhatsApp</span>
        <div className="hidden md:block absolute right-full mr-4 bg-stone-900 text-white px-4 py-2 rounded-sm text-[9px] uppercase tracking-ultra-wide font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity translate-y-0 group-hover:-translate-y-1">
          WhatsApp Concierge
        </div>
      </a>
      <button 
        onClick={() => {
          const el = document.getElementById('contact');
          el?.scrollIntoView({ behavior: 'smooth' });
        }}
        className="flex-1 md:w-20 md:h-20 bg-amber-600 text-white flex items-center justify-center py-5 md:rounded-full hover:scale-110 transition-transform duration-500 shadow-2xl relative group"
        title="Book Site Visit"
      >
        <PhoneCall size={28} />
        <span className="ml-3 md:hidden font-bold uppercase tracking-ultra-wide text-[9px]">Book Site Visit</span>
        <div className="hidden md:block absolute right-full mr-4 bg-stone-900 text-white px-4 py-2 rounded-sm text-[9px] uppercase tracking-ultra-wide font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity translate-y-0 group-hover:-translate-y-1">
          Schedule Tour
        </div>
      </button>
    </div>
  );
};

export default StickyContactBar;
