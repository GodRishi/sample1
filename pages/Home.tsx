
import React from 'react';
import { ArrowRight, Star, Award, Building, Users, MapPin, Phone, ShieldCheck, CheckCircle, ExternalLink, FileText, CalendarCheck } from 'lucide-react';
import { Project, ProjectStatus } from '../types';
import { TRUST_INDICATORS } from '../constants';
import EnquiryForm from '../components/EnquiryForm';

interface HomeProps {
  projects: Project[];
  onProjectClick: (project: Project) => void;
  onNavigate: (page: string) => void;
}

const Home: React.FC<HomeProps> = ({ projects, onProjectClick, onNavigate }) => {
  const featuredProjects = projects.filter(p => p.status !== ProjectStatus.COMPLETED);
  const completedProjects = projects.filter(p => p.status === ProjectStatus.COMPLETED);

  return (
    <div className="flex flex-col min-h-screen transition-colors duration-500">
      {/* Cinematic Hero Section */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1920&q=90" 
            alt="Premium Architectural View" 
            className="w-full h-full object-cover animate-pan"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-stone-950/90 via-stone-950/60 to-stone-950/20"></div>
        </div>
        
        <div className="container mx-auto px-6 relative z-10 pt-32 pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            <div className="lg:col-span-7 animate-in slide-in-from-left duration-1000">
              <span className="inline-block text-amber-500 font-bold tracking-ultra-wide uppercase text-[10px] mb-8 border-l-2 border-amber-500 pl-4">
                Established 1999 • Over 25 Years of Luxury
              </span>
              <h1 className="text-5xl md:text-7xl lg:text-8xl text-white font-serif mb-8 leading-[1.05] tracking-tight text-glow">
                Architecture <br/><span className="italic font-normal text-amber-400">Beyond</span> Time
              </h1>
              <p className="text-stone-300 text-lg md:text-xl mb-12 max-w-lg leading-relaxed font-light">
                Crafting iconic urban landmarks that blend innovative engineering with the sophistication of modern luxury.
              </p>
              <div className="flex flex-wrap gap-6">
                <button 
                  onClick={() => onNavigate('projects')}
                  className="bg-amber-600 text-white px-12 py-5 text-[11px] font-bold uppercase tracking-widest hover:bg-amber-500 transition-all flex items-center justify-center space-x-3 shadow-2xl shadow-amber-900/40 group"
                >
                  <span>Explore Portfolio</span>
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </button>
                <button 
                  onClick={() => {
                    const el = document.getElementById('contact');
                    el?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="glass-dark text-white px-12 py-5 text-[11px] font-bold uppercase tracking-widest hover:bg-white hover:text-stone-900 transition-all"
                >
                  Book Site Visit
                </button>
              </div>
            </div>

            {/* Above the fold Lead Capture Form */}
            <div className="lg:col-span-5 animate-in slide-in-from-right duration-1000 delay-300 hidden md:block">
              <div className="glass-dark p-10 md:p-12 rounded-sm shadow-2xl border-white/5 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-amber-600/10 blur-3xl -mr-16 -mt-16 rounded-full"></div>
                <h3 className="text-2xl font-serif text-white mb-3">Request a Callback</h3>
                <p className="text-stone-400 text-[10px] uppercase tracking-ultra-wide mb-10 font-bold">Priority Private Access</p>
                <EnquiryForm variant="dark" />
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-12 left-6 hidden lg:flex items-center space-x-4 opacity-50">
          <div className="w-12 h-px bg-white"></div>
          <span className="text-[10px] text-white uppercase tracking-ultra-wide font-medium">Scroll to Discover</span>
        </div>
      </section>

      {/* Trust Counters */}
      <section className="bg-white dark:bg-stone-950 py-32 border-b border-stone-100 dark:border-stone-900 transition-colors duration-500">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-16">
            {TRUST_INDICATORS.map((indicator, idx) => (
              <div key={idx} className="flex flex-col items-center text-center group cursor-default">
                <span className="text-5xl md:text-7xl font-serif text-stone-900 dark:text-stone-100 mb-4 transition-transform duration-500 group-hover:-translate-y-2">
                  {indicator.value}
                </span>
                <div className="w-12 h-px bg-amber-500 mb-4 opacity-40 group-hover:opacity-100 group-hover:w-20 transition-all duration-500"></div>
                <p className="text-stone-500 dark:text-stone-400 uppercase tracking-ultra-wide text-[9px] font-bold leading-relaxed max-w-[120px]">
                  {indicator.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects - Luxury Carousel */}
      <section className="py-40 bg-stone-50 dark:bg-stone-900 transition-colors duration-500 overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_right,rgba(212,175,55,0.03),transparent)] pointer-events-none"></div>
        <div className="container mx-auto px-6 mb-20 flex flex-col md:flex-row md:items-end justify-between gap-10">
          <div className="max-w-2xl">
            <span className="text-amber-600 font-bold uppercase tracking-ultra-wide text-[10px] block mb-6">Current Portfolio</span>
            <h2 className="text-4xl md:text-6xl font-serif text-stone-900 dark:text-stone-100 mb-8 leading-tight">
              Landmarks of <br/><span className="italic font-normal">Progressive Urbanism</span>
            </h2>
            <p className="text-stone-500 dark:text-stone-400 font-light text-lg">
              Explore our collection of RERA-certified developments that define modern luxury living in Mumbai.
            </p>
          </div>
          <button 
            onClick={() => onNavigate('projects')}
            className="group flex items-center space-x-4 text-stone-900 dark:text-stone-100 font-bold uppercase tracking-ultra-wide text-[10px] border-b border-stone-300 dark:border-stone-700 pb-2 hover:border-amber-600 transition-all"
          >
            <span>View All Landmarks</span>
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="flex space-x-12 px-6 overflow-x-auto scrollbar-hide pb-20 snap-x">
          {featuredProjects.map((project) => (
            <div 
              key={project.id}
              onClick={() => onProjectClick(project)}
              className="flex-shrink-0 w-[85vw] md:w-[540px] group cursor-pointer snap-center"
            >
              <div className="relative aspect-[16/10] md:aspect-[4/5] overflow-hidden mb-10 shadow-3xl">
                <img 
                  src={project.mainImage} 
                  alt={project.name}
                  className="w-full h-full object-cover transition-transform duration-[1.5s] group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-stone-950/20 group-hover:bg-transparent transition-colors duration-700"></div>
                
                <div className="absolute top-8 left-8 flex flex-col space-y-3 z-20">
                  <span className="bg-stone-950/80 backdrop-blur-xl text-white px-5 py-2 text-[10px] font-bold uppercase tracking-ultra-wide border border-white/10">
                    {project.status}
                  </span>
                </div>

                <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                
                <div className="absolute bottom-10 left-10 right-10 translate-y-6 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-700 ease-out">
                   <div className="flex flex-col space-y-6">
                      <div className="flex items-center space-x-4 text-white">
                         <MapPin size={18} className="text-amber-500" />
                         <span className="text-xs uppercase tracking-ultra-wide font-medium">{project.location}</span>
                      </div>
                      <div className="bg-white p-6 flex items-center justify-between group/btn">
                         <span className="text-[11px] font-bold uppercase tracking-widest text-stone-900">Discover More</span>
                         <div className="w-10 h-10 bg-amber-600 text-white flex items-center justify-center rounded-full group-hover/btn:scale-110 transition-transform">
                            <ArrowRight size={18} />
                         </div>
                      </div>
                   </div>
                </div>
              </div>
              <div className="pl-2">
                <div className="flex items-center space-x-4 mb-4">
                  <span className="text-amber-600 font-bold uppercase tracking-widest text-[10px]">{project.category}</span>
                  <div className="w-8 h-px bg-stone-300 dark:bg-stone-700"></div>
                  <span className="text-stone-400 text-[10px] font-medium uppercase tracking-widest">RERA: {project.reraNumber}</span>
                </div>
                <h3 className="text-3xl md:text-4xl font-serif text-stone-900 dark:text-stone-100 transition-colors mb-4">{project.name}</h3>
                <p className="text-stone-500 dark:text-stone-400 font-light line-clamp-2 max-w-md">
                  {project.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Accreditations / Partners Logos - New Section for Trust */}
      <section className="py-24 bg-white dark:bg-stone-950 border-y border-stone-100 dark:border-stone-900">
        <div className="container mx-auto px-6">
          <div className="flex flex-wrap items-center justify-between gap-12 opacity-40 grayscale hover:grayscale-0 transition-all duration-700">
             {['HDFC BANK', 'TATA PROJECTS', 'CREDAI', 'RERA REGISTERED', 'IGBC GREEN'].map(brand => (
               <span key={brand} className="text-xl font-serif font-bold text-stone-900 dark:text-stone-100 tracking-ultra-wide">{brand}</span>
             ))}
          </div>
        </div>
      </section>

      {/* Past Completed Projects - Authority Section */}
      <section className="py-40 bg-white dark:bg-stone-950 transition-colors duration-500">
        <div className="container mx-auto px-6">
           <div className="max-w-2xl mx-auto text-center mb-24">
              <span className="text-amber-600 font-bold uppercase tracking-ultra-wide text-[10px] block mb-6">Historical Excellence</span>
              <h2 className="text-4xl md:text-6xl font-serif text-stone-900 dark:text-stone-100 mb-8 leading-tight">Heritage of Delivery</h2>
              <p className="text-stone-500 dark:text-stone-400 font-light text-lg">
                Our legacy is built on the structures we have already delivered—on time, every time.
              </p>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
              {completedProjects.map((project) => (
                <div key={project.id} className="group relative overflow-hidden bg-stone-900 aspect-video rounded-sm cursor-pointer shadow-xl" onClick={() => onProjectClick(project)}>
                   <img src={project.mainImage} className="w-full h-full object-cover opacity-70 group-hover:opacity-40 transition-all duration-1000 scale-100 group-hover:scale-110" alt={project.name} />
                   <div className="absolute inset-0 p-10 flex flex-col justify-between">
                      <div className="flex justify-end">
                         <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity">
                            <ArrowRight size={20} />
                         </div>
                      </div>
                      <div>
                        <span className="text-amber-400 text-[10px] font-bold uppercase tracking-widest mb-2 block">Handed Over 2023</span>
                        <h4 className="text-3xl font-serif text-white mb-2">{project.name}</h4>
                        <div className="flex items-center text-stone-300 text-xs font-light uppercase tracking-widest">
                           <MapPin size={12} className="mr-2" /> {project.location}
                        </div>
                      </div>
                   </div>
                </div>
              ))}
           </div>
        </div>
      </section>

      {/* Leadership & Credibility */}
      <section id="about" className="py-40 bg-stone-100 dark:bg-stone-900/50 transition-colors duration-500 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-stone-200 dark:bg-stone-800/30 skew-x-12 translate-x-20"></div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-24 items-center">
            <div className="lg:col-span-5 relative">
              <div className="absolute -top-16 -left-16 w-80 h-80 bg-amber-600/5 rounded-full blur-3xl"></div>
              <img 
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80" 
                alt="Mehta Developers Leadership" 
                className="relative z-10 w-full aspect-[3/4] object-cover shadow-3xl grayscale hover:grayscale-0 transition-all duration-[1.5s]"
              />
              <div className="absolute -bottom-10 -right-10 glass-dark p-12 z-20 shadow-3xl border-l-4 border-amber-600 max-w-xs">
                <p className="text-white italic font-serif text-xl leading-relaxed mb-6">
                  "We don't build projects; we create the physical foundations for generational wealth."
                </p>
                <div className="h-px w-10 bg-amber-600 mb-4"></div>
                <h4 className="text-white font-bold uppercase tracking-widest text-[11px]">Arjun Mehta</h4>
                <p className="text-amber-500 text-[9px] uppercase tracking-ultra-wide mt-1">Founding Chairman</p>
              </div>
            </div>
            
            <div className="lg:col-span-7 lg:pl-16">
              <span className="text-amber-600 font-bold uppercase tracking-ultra-wide text-[10px] block mb-8">Structural Integrity</span>
              <h2 className="text-5xl md:text-6xl lg:text-7xl font-serif text-stone-900 dark:text-stone-100 mb-12 leading-tight">Authority in <br/>Urban Development</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                {[
                  { icon: <ShieldCheck size={32}/>, title: 'Legal Authority', desc: '100% RERA compliant with clear, transparent titling and digital delivery tracking.' },
                  { icon: <Award size={32}/>, title: 'Awarded Design', desc: 'Winner of 12+ international architectural excellence awards in the last decade.' },
                  { icon: <FileText size={32}/>, title: 'Financial Strength', desc: 'Zero debt architecture with 100% internal project funding for guaranteed completion.' },
                  { icon: <CalendarCheck size={32}/>, title: 'On-Time Track', desc: 'A proven track record of possession delivery 6 months ahead of RERA deadline.' }
                ].map((item, i) => (
                  <div key={i} className="flex flex-col space-y-4 p-8 bg-white/50 dark:bg-stone-800/50 backdrop-blur-sm border border-stone-200 dark:border-stone-700 hover:border-amber-600 transition-colors">
                    <div className="text-amber-600">{item.icon}</div>
                    <h4 className="text-base font-bold text-stone-900 dark:text-stone-100 uppercase tracking-widest">{item.title}</h4>
                    <p className="text-stone-500 dark:text-stone-400 font-light leading-relaxed text-sm">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Conversion Focused Contact Section */}
      <section id="contact" className="py-40 bg-stone-950 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-15 bg-[url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1920&q=80')] bg-cover bg-center"></div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-6xl mx-auto">
             <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-start">
                <div>
                   <span className="text-amber-500 font-bold uppercase tracking-ultra-wide text-[11px] block mb-8">Enquire Now</span>
                   <h2 className="text-5xl md:text-6xl font-serif mb-10 leading-tight">Elevate Your Lifestyle <br/><span className="italic font-normal">Starting Today.</span></h2>
                   <p className="text-stone-400 font-light text-lg mb-16 max-w-md leading-relaxed">
                      Our relationship managers are available for private site tours and portfolio consultations.
                   </p>
                   
                   <div className="space-y-12">
                      <div className="flex items-center space-x-8 group">
                         <div className="w-16 h-16 rounded-full border border-amber-600/30 flex items-center justify-center text-amber-500 group-hover:bg-amber-600 group-hover:text-white transition-all">
                            <Phone size={24} />
                         </div>
                         <div>
                            <p className="text-[10px] uppercase tracking-ultra-wide text-stone-500 font-bold mb-2">Concierge Line</p>
                            <p className="text-2xl font-serif">+91 22 1234 5678</p>
                         </div>
                      </div>
                      <div className="flex items-center space-x-8 group">
                         <div className="w-16 h-16 rounded-full border border-amber-600/30 flex items-center justify-center text-amber-500 group-hover:bg-amber-600 group-hover:text-white transition-all">
                            <ShieldCheck size={24} />
                         </div>
                         <div>
                            <p className="text-[10px] uppercase tracking-ultra-wide text-stone-500 font-bold mb-2">RERA Registered</p>
                            <p className="text-sm font-medium text-stone-300">ISO 9001:2015 Certified Developer</p>
                         </div>
                      </div>
                   </div>
                </div>

                <div className="bg-white p-12 md:p-16 rounded-sm shadow-3xl w-full text-stone-900">
                   <div className="mb-10 text-center">
                     <h3 className="text-3xl font-serif mb-3">Priority Registration</h3>
                     <p className="text-stone-400 text-[10px] uppercase tracking-ultra-wide font-bold">Guaranteed Response within 24 Hours</p>
                   </div>
                   <EnquiryForm />
                </div>
             </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
