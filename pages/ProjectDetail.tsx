
import React, { useEffect, useState } from 'react';
import { Project } from '../types';
import { ArrowLeft, Download, MapPin, CheckCircle, Share2, PhoneCall, Shield, Calendar, Compass, TrainFront, Layout, ArrowRight, Star, Layers, Zap } from 'lucide-react';
import EnquiryForm from '../components/EnquiryForm';

interface ProjectDetailProps {
  project: Project;
  onBack: () => void;
}

const ProjectDetail: React.FC<ProjectDetailProps> = ({ project, onBack }) => {
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [project]);

  const galleryImages = [project.mainImage, ...project.gallery];

  return (
    <div className="min-h-screen bg-white dark:bg-stone-950 transition-colors duration-500 overflow-x-hidden">
      {/* Interactive Navigation Bar */}
      <div className="sticky top-0 z-50 bg-white/95 dark:bg-stone-950/95 backdrop-blur-xl border-b border-stone-100 dark:border-stone-900 py-4">
        <div className="container mx-auto px-6 flex items-center justify-between">
          <button 
            onClick={onBack}
            className="flex items-center space-x-3 text-stone-500 dark:text-stone-400 hover:text-amber-600 transition-colors group"
          >
            <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
            <span className="text-[10px] font-bold uppercase tracking-ultra-wide">Back</span>
          </button>
          
          <div className="hidden lg:flex items-center space-x-12">
            {['Overview', 'Amenities', 'Connectivity', 'Register'].map(link => (
              <a 
                key={link}
                href={`#${link.toLowerCase()}`} 
                className="text-[10px] uppercase tracking-ultra-wide font-bold text-stone-400 hover:text-amber-600 transition-colors"
              >
                {link}
              </a>
            ))}
          </div>

          <div className="flex items-center space-x-6">
            <button className="text-stone-400 hover:text-amber-600 transition-colors"><Share2 size={18}/></button>
            <a href={project.brochureUrl} className="bg-stone-900 dark:bg-stone-50 text-white dark:text-stone-950 px-8 py-3 text-[10px] font-bold uppercase tracking-ultra-wide hover:scale-105 transition-all shadow-xl">
              Download Brochure
            </a>
          </div>
        </div>
      </div>

      {/* Immersive Gallery Header */}
      <section className="relative h-[85vh] md:h-[90vh] w-full bg-stone-950 group overflow-hidden">
        <img 
          src={galleryImages[activeImage]} 
          alt={project.name} 
          className="w-full h-full object-cover transition-all duration-[2000ms] animate-pan"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/10 to-stone-950/30"></div>
        
        {/* Gallery Thumbnails */}
        <div className="absolute bottom-12 right-12 z-20 flex space-x-4">
          {galleryImages.map((img, idx) => (
            <button 
              key={idx}
              onClick={() => setActiveImage(idx)}
              className={`w-20 h-14 border-2 transition-all duration-500 overflow-hidden ${activeImage === idx ? 'border-amber-600 scale-110 shadow-2xl' : 'border-white/20 opacity-50 hover:opacity-100'}`}
            >
              <img src={img} className="w-full h-full object-cover" alt="" />
            </button>
          ))}
        </div>

        <div className="absolute bottom-12 left-0 right-0 z-10 pointer-events-none">
          <div className="container mx-auto px-6">
            <div className="max-w-5xl animate-in slide-in-from-bottom duration-1000">
              <div className="flex flex-wrap gap-4 mb-8">
                <span className="bg-amber-600 text-white px-6 py-2 text-[10px] font-bold uppercase tracking-ultra-wide shadow-2xl">
                  {project.status}
                </span>
                <span className="glass-dark text-white border border-white/10 px-6 py-2 text-[10px] font-bold uppercase tracking-ultra-wide flex items-center">
                  <Shield size={14} className="mr-3 text-amber-500" /> RERA: {project.reraNumber}
                </span>
              </div>
              <h1 className="text-6xl md:text-8xl lg:text-9xl font-serif text-white mb-8 leading-[0.9] tracking-tighter text-glow">
                {project.name}
              </h1>
              <div className="flex flex-wrap items-center gap-8 text-stone-300">
                <div className="flex items-center space-x-3">
                  <MapPin size={20} className="text-amber-500" />
                  <span className="text-sm font-light uppercase tracking-ultra-wide">{project.location}</span>
                </div>
                <div className="w-px h-8 bg-white/20 hidden md:block"></div>
                <div className="flex items-center space-x-3">
                  <Layers size={20} className="text-amber-500" />
                  <span className="text-sm font-light uppercase tracking-ultra-wide">{project.category} Excellence</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Overview & Key Indicators */}
      <section id="overview" className="py-40 bg-white dark:bg-stone-950 transition-colors duration-500">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-24">
            <div className="lg:col-span-8">
               <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24 border-y border-stone-100 dark:border-stone-900 py-16">
                  <div className="flex flex-col space-y-3">
                     <span className="text-[10px] uppercase tracking-ultra-wide text-stone-400 font-bold">Investment Starting From</span>
                     <p className="text-3xl font-serif text-stone-900 dark:text-stone-50">{project.pricing}</p>
                     <span className="text-[9px] text-amber-600 font-bold uppercase tracking-widest flex items-center">
                        <Zap size={10} className="mr-1" /> Capital Appreciation: +12% p.a.
                     </span>
                  </div>
                  <div className="flex flex-col space-y-3">
                     <span className="text-[10px] uppercase tracking-ultra-wide text-stone-400 font-bold">Config & Layout</span>
                     <p className="text-3xl font-serif text-stone-900 dark:text-stone-50">3 & 4 BHK Suits</p>
                     <span className="text-[9px] text-stone-400 font-bold uppercase tracking-widest">Sky-Villas Available</span>
                  </div>
                  <div className="flex flex-col space-y-3">
                     <span className="text-[10px] uppercase tracking-ultra-wide text-stone-400 font-bold">Sustainability</span>
                     <p className="text-3xl font-serif text-stone-900 dark:text-stone-50">IGBC Platinum</p>
                     <span className="text-[9px] text-stone-400 font-bold uppercase tracking-widest">Net Zero Ready</span>
                  </div>
               </div>

               <div className="mb-20">
                  <span className="text-amber-600 font-bold uppercase tracking-ultra-wide text-[10px] block mb-8">Architectural Narrative</span>
                  <h2 className="text-4xl md:text-5xl font-serif text-stone-900 dark:text-stone-100 mb-10 leading-relaxed max-w-3xl">
                     A bespoke sanctuary where <br/><span className="italic font-normal">engineering meets elegance.</span>
                  </h2>
                  <p className="text-xl font-light text-stone-500 dark:text-stone-400 leading-relaxed mb-12 first-letter:text-5xl first-letter:font-serif first-letter:mr-3 first-letter:float-left first-letter:text-stone-900 dark:first-letter:text-stone-100">
                     {project.description}
                  </p>
               </div>

               <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-10">
                  {project.highlights.map((h, i) => (
                    <div key={i} className="flex items-start space-x-6 group">
                      <div className="w-12 h-12 rounded-full bg-stone-50 dark:bg-stone-900 flex items-center justify-center text-amber-600 flex-shrink-0 group-hover:bg-amber-600 group-hover:text-white transition-all duration-500">
                        <CheckCircle size={24} />
                      </div>
                      <div className="pt-2">
                        <h4 className="text-sm font-bold text-stone-800 dark:text-stone-100 uppercase tracking-widest mb-1">{h}</h4>
                        <p className="text-[10px] text-stone-400 uppercase tracking-widest">Project Landmark Feature</p>
                      </div>
                    </div>
                  ))}
               </div>
            </div>

            <div className="lg:col-span-4" id="register">
               <div className="sticky top-32">
                  <div className="bg-stone-950 p-12 shadow-3xl rounded-sm border-t-8 border-amber-600 relative overflow-hidden">
                     <div className="absolute top-0 right-0 w-24 h-24 bg-amber-600/10 blur-2xl rounded-full"></div>
                     <h3 className="text-3xl font-serif text-white mb-3">Book Site Tour</h3>
                     <p className="text-amber-500 text-[10px] uppercase tracking-ultra-wide mb-10 font-bold">Limited Priority Slots</p>
                     <EnquiryForm projectName={project.name} variant="dark" />
                     
                     <div className="mt-12 pt-12 border-t border-white/5 flex flex-col space-y-6">
                        <div className="flex items-center space-x-4">
                           <Calendar size={18} className="text-stone-500" />
                           <span className="text-[10px] uppercase tracking-ultra-wide text-stone-400 font-bold">Available: Mon-Sun, 9AM-8PM</span>
                        </div>
                        <button className="flex items-center justify-between w-full text-white text-[10px] font-bold uppercase tracking-ultra-wide hover:text-amber-500 transition-colors group">
                           <span>Request Floor Plans</span>
                           <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                        </button>
                     </div>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bespoke Amenities Grid */}
      <section id="amenities" className="py-40 bg-stone-50 dark:bg-stone-900 transition-colors duration-500 overflow-hidden">
        <div className="container mx-auto px-6">
           <div className="flex flex-col md:flex-row md:items-end justify-between mb-24 gap-12">
              <div className="max-w-2xl">
                 <span className="text-amber-600 font-bold uppercase tracking-ultra-wide text-[10px] block mb-6">The Lifestyle Collective</span>
                 <h2 className="text-4xl md:text-6xl font-serif text-stone-900 dark:text-stone-100 mb-6 leading-tight">Elite Amenities <br/>for Global Citizens</h2>
              </div>
              <p className="text-stone-500 dark:text-stone-400 font-light text-lg max-w-sm">
                 Every square foot is curated to provide a holistic environment that balances work, wellness, and play.
              </p>
           </div>
           
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {project.amenities.map((a, i) => (
                <div key={i} className="group p-12 bg-white dark:bg-stone-950 border border-stone-200 dark:border-stone-800 hover:border-amber-600 transition-all duration-700 flex flex-col items-center justify-center text-center shadow-sm hover:shadow-2xl">
                   <div className="w-20 h-20 rounded-full bg-stone-50 dark:bg-stone-900 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-700">
                      <Star size={32} className="text-stone-300 dark:text-stone-700 group-hover:text-amber-600 transition-colors" />
                   </div>
                   <h4 className="text-sm font-bold uppercase tracking-widest text-stone-900 dark:text-stone-100 mb-2">{a}</h4>
                   <p className="text-[9px] text-stone-400 uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">Premium Level Experience</p>
                </div>
              ))}
           </div>
        </div>
      </section>

      {/* Immersive Connectivity Marker Section */}
      <section id="connectivity" className="py-40 bg-white dark:bg-stone-950 transition-colors duration-500 relative">
         <div className="container mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-24 items-center">
               <div className="lg:col-span-5 order-2 lg:order-1">
                  <span className="text-amber-600 font-bold uppercase tracking-ultra-wide text-[10px] block mb-8">Centralized Living</span>
                  <h2 className="text-4xl md:text-6xl font-serif text-stone-900 dark:text-stone-100 mb-12 leading-tight">Mastering <br/>Urban Connectivity</h2>
                  
                  <div className="space-y-6">
                     {project.connectivity?.map((item, i) => (
                        <div key={i} className="flex items-center justify-between p-8 bg-stone-50 dark:bg-stone-900 group hover:bg-stone-900 dark:hover:bg-amber-600 transition-all duration-500 border-l-4 border-transparent hover:border-amber-600 dark:hover:border-white">
                           <div className="flex items-center space-x-6">
                              <div className="w-12 h-12 flex items-center justify-center text-amber-600 group-hover:text-white transition-colors">
                                 <TrainFront size={28} />
                              </div>
                              <div>
                                 <span className="text-stone-900 dark:text-stone-100 font-bold uppercase tracking-widest text-sm group-hover:text-white transition-colors">{item.label}</span>
                                 <p className="text-[9px] text-stone-400 uppercase tracking-widest group-hover:text-white/60">Transit Landmark</p>
                              </div>
                           </div>
                           <span className="text-2xl font-serif italic text-stone-300 dark:text-stone-700 group-hover:text-white transition-colors">{item.distance}</span>
                        </div>
                     ))}
                  </div>

                  <div className="mt-16 flex items-center space-x-12">
                     <div className="flex flex-col">
                        <span className="text-5xl font-serif text-stone-900 dark:text-white mb-2">98/100</span>
                        <span className="text-[10px] uppercase tracking-ultra-wide text-stone-400 font-bold">Transit Score</span>
                     </div>
                     <div className="w-px h-16 bg-stone-200 dark:bg-stone-800"></div>
                     <div className="flex flex-col">
                        <span className="text-5xl font-serif text-stone-900 dark:text-white mb-2">A+</span>
                        <span className="text-[10px] uppercase tracking-ultra-wide text-stone-400 font-bold">Location Grade</span>
                     </div>
                  </div>
               </div>

               <div className="lg:col-span-7 order-1 lg:order-2 relative aspect-[4/5] md:aspect-video rounded-sm overflow-hidden shadow-3xl">
                  <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=1200&q=80" className="w-full h-full object-cover grayscale opacity-40 mix-blend-multiply" alt="Strategic Location Map" />
                  <div className="absolute inset-0 flex items-center justify-center">
                     <div className="relative">
                        <div className="absolute inset-0 w-32 h-32 bg-amber-600/30 rounded-full animate-ping -translate-x-1/2 -translate-y-1/2 left-1/2 top-1/2"></div>
                        <div className="w-10 h-10 bg-amber-600 rounded-full border-4 border-white shadow-3xl relative z-10 flex items-center justify-center text-white">
                           <Layout size={16} />
                        </div>
                        <div className="absolute top-12 left-1/2 -translate-x-1/2 bg-white dark:bg-stone-900 px-6 py-3 shadow-3xl border border-stone-100 dark:border-stone-800 whitespace-nowrap rounded-sm">
                           <p className="text-[10px] uppercase tracking-ultra-wide font-bold text-stone-900 dark:text-white">{project.name}</p>
                        </div>
                     </div>
                  </div>
                  
                  {/* Floating Nearby Markers */}
                  <div className="absolute top-1/4 right-1/4 animate-bounce">
                     <div className="w-3 h-3 bg-stone-900 dark:bg-white rounded-full"></div>
                  </div>
                  <div className="absolute bottom-1/3 left-1/3 animate-pulse">
                     <div className="w-3 h-3 bg-stone-900 dark:bg-white rounded-full"></div>
                  </div>
               </div>
            </div>
         </div>
      </section>

      {/* Authority Disclosure Footer Bar */}
      <section className="bg-stone-50 dark:bg-stone-950 py-16 border-t border-stone-100 dark:border-stone-900">
         <div className="container mx-auto px-6 flex flex-col items-center text-center">
            <Shield className="text-amber-600 mb-6" size={32} />
            <p className="text-stone-900 dark:text-stone-100 text-[11px] uppercase tracking-ultra-wide font-bold mb-4">
               RERA Registration ID: {project.reraNumber}
            </p>
            <div className="w-20 h-px bg-stone-200 dark:bg-stone-800 mb-6"></div>
            <p className="text-stone-400 text-[10px] max-w-3xl leading-relaxed uppercase tracking-widest font-light">
               The information provided is for representative purposes only. This is not an offer or invitation to offer any sale or buy. Mehta Urban Developers reserves the right to modify specifications without prior notice. Subject to competent authority guidelines.
            </p>
         </div>
      </section>
    </div>
  );
};

export default ProjectDetail;
