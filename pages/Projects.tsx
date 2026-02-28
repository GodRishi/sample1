
import React, { useState } from 'react';
import { Project, ProjectCategory } from '../types';
import { Search, MapPin } from 'lucide-react';

interface ProjectsProps {
  projects: Project[];
  onProjectClick: (project: Project) => void;
}

const Projects: React.FC<ProjectsProps> = ({ projects, onProjectClick }) => {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProjects = projects.filter(p => {
    const matchesCat = activeCategory === 'All' || p.category === activeCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.location.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const categories = ['All', ...Object.values(ProjectCategory)];

  return (
    <div className="pt-32 pb-24 min-h-screen bg-stone-50 dark:bg-stone-950 transition-colors duration-500">
      <div className="container mx-auto px-6">
        <header className="mb-16">
          <span className="text-amber-600 font-bold uppercase tracking-[0.2em] text-[10px] block mb-4 text-center">Our Portfolio</span>
          <h1 className="text-5xl md:text-6xl font-serif text-stone-900 dark:text-stone-100 text-center mb-12 transition-colors">Landmarks of Tomorrow</h1>
          
          <div className="flex flex-col md:flex-row items-center justify-between space-y-6 md:space-y-0 bg-white dark:bg-stone-900 p-6 shadow-sm rounded-sm transition-colors duration-500">
            <div className="flex flex-wrap items-center justify-center gap-4">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat as any)}
                  className={`px-6 py-2 text-[10px] uppercase tracking-widest font-bold transition-all ${
                    activeCategory === cat 
                      ? 'bg-stone-900 dark:bg-stone-100 text-white dark:text-stone-900 shadow-lg' 
                      : 'text-stone-500 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <div className="relative w-full md:w-80">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400 dark:text-stone-500" size={18} />
              <input 
                type="text" 
                placeholder="Search by name or location..." 
                className="w-full bg-stone-50 dark:bg-stone-800 border-none pl-12 pr-4 py-3 outline-none text-sm font-light text-stone-900 dark:text-stone-100 rounded-sm transition-colors"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {filteredProjects.length > 0 ? (
            filteredProjects.map((project) => (
              <div 
                key={project.id} 
                onClick={() => onProjectClick(project)}
                className="group bg-white dark:bg-stone-900 overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 flex flex-col cursor-pointer border border-transparent dark:border-stone-800"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img 
                    src={project.mainImage} 
                    alt={project.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute top-4 right-4 bg-white/90 dark:bg-stone-900/90 backdrop-blur-sm text-stone-900 dark:text-stone-100 px-3 py-1 text-[10px] font-bold uppercase tracking-widest transition-colors">
                    {project.status}
                  </div>
                </div>
                <div className="p-8 flex flex-col flex-grow">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-amber-600">
                      {project.category}
                    </span>
                    <span className="text-stone-300 dark:text-stone-600 text-xs font-light">#{project.id.padStart(3, '0')}</span>
                  </div>
                  <h3 className="text-2xl font-serif text-stone-900 dark:text-stone-100 mb-4 group-hover:text-amber-600 transition-colors">
                    {project.name}
                  </h3>
                  <div className="flex items-center text-stone-500 dark:text-stone-400 space-x-2 mb-6">
                    <MapPin size={14} className="flex-shrink-0" />
                    <span className="text-xs font-light uppercase tracking-widest truncate">{project.location}</span>
                  </div>
                  <div className="mt-auto pt-6 border-t border-stone-100 dark:border-stone-800 flex items-center justify-between transition-colors">
                    <span className="text-sm font-bold text-stone-900 dark:text-stone-100">{project.pricing}</span>
                    <span className="text-[10px] uppercase tracking-widest font-bold text-stone-400 group-hover:text-stone-900 dark:group-hover:text-stone-100 transition-colors">Details &rarr;</span>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full py-24 text-center">
              <div className="w-20 h-20 bg-stone-100 dark:bg-stone-900 rounded-full flex items-center justify-center mx-auto mb-6 text-stone-400 dark:text-stone-600 transition-colors">
                <Search size={32} />
              </div>
              <h3 className="text-2xl font-serif text-stone-900 dark:text-stone-100 mb-2 transition-colors">No projects found</h3>
              <p className="text-stone-500 dark:text-stone-400 transition-colors">Try adjusting your filters or search query.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Projects;
