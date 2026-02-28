
import React from 'react';
import { Mail, Phone, MapPin, Instagram, Linkedin, Facebook, ArrowUp } from 'lucide-react';

const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-stone-950 text-white pt-24 pb-12">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          <div className="lg:col-span-1">
            <div className="flex flex-col mb-8">
              <span className="text-3xl font-serif font-bold tracking-tight text-white">MEHTA</span>
              <span className="text-[10px] uppercase tracking-[0.4em] font-medium text-stone-500">Urban Developers</span>
            </div>
            <p className="text-stone-400 font-light leading-relaxed mb-8">
              Redefining premium living with architectural integrity and future-focused urban solutions.
            </p>
            <div className="flex space-x-6 text-stone-500">
              <a href="#" className="hover:text-amber-500 transition-colors"><Instagram size={20} /></a>
              <a href="#" className="hover:text-amber-500 transition-colors"><Linkedin size={20} /></a>
              <a href="#" className="hover:text-amber-500 transition-colors"><Facebook size={20} /></a>
            </div>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-[0.3em] font-bold text-amber-500 mb-8">Quick Navigation</h4>
            <ul className="space-y-4 text-stone-400 font-light text-sm uppercase tracking-widest">
              <li><a href="#" className="hover:text-white transition-colors">Flagship Projects</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Residential Portfolios</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Commercial Space</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Investor Desk</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Career Opportunities</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-[0.3em] font-bold text-amber-500 mb-8">Legal & Policy</h4>
            <ul className="space-y-4 text-stone-400 font-light text-sm uppercase tracking-widest">
              <li><a href="#" className="hover:text-white transition-colors">RERA Disclosures</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms of Use</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Disclaimer</a></li>
              <li><a href="#" className="hover:text-white transition-colors">CSR Policy</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-[0.3em] font-bold text-amber-500 mb-8">Direct Contact</h4>
            <ul className="space-y-6">
              <li className="flex items-start space-x-4">
                <MapPin size={18} className="text-stone-600 mt-1 shrink-0" />
                <span className="text-stone-400 font-light text-sm">Imperial Towers, Lower Parel, Mumbai - 400013</span>
              </li>
              <li className="flex items-center space-x-4">
                <Phone size={18} className="text-stone-600 shrink-0" />
                <span className="text-stone-400 font-light text-sm">+91 22 1234 5678</span>
              </li>
              <li className="flex items-center space-x-4">
                <Mail size={18} className="text-stone-600 shrink-0" />
                <span className="text-stone-400 font-light text-sm">info@mehtadevelopers.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-12 border-t border-stone-900 flex flex-col md:flex-row items-center justify-between">
          <p className="text-stone-600 text-[10px] uppercase tracking-widest mb-6 md:mb-0">
            © 2024 MEHTA URBAN DEVELOPERS PVT LTD. ALL RIGHTS RESERVED.
          </p>
          <button 
            onClick={scrollToTop}
            className="flex items-center space-x-3 text-stone-400 hover:text-white transition-colors uppercase text-[10px] font-bold tracking-[0.3em]"
          >
            <span>Back to Top</span>
            <div className="w-8 h-8 rounded-full border border-stone-800 flex items-center justify-center">
              <ArrowUp size={14} />
            </div>
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
