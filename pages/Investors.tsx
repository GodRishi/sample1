
import React from 'react';
import { TrendingUp, Award, Landmark, FileText, Download } from 'lucide-react';

const Investors: React.FC = () => {
  return (
    <div className="pt-32 pb-24 bg-stone-50 dark:bg-stone-950 min-h-screen transition-colors duration-500">
      <div className="container mx-auto px-6">
        <header className="mb-20 text-center max-w-3xl mx-auto">
          <span className="text-amber-600 font-bold uppercase tracking-[0.2em] text-[10px] block mb-4">Investor Relations</span>
          <h1 className="text-5xl md:text-6xl font-serif text-stone-900 dark:text-stone-100 mb-8 transition-colors">Sustainable Growth & Financial Fortitude</h1>
          <p className="text-stone-500 dark:text-stone-400 text-lg font-light leading-relaxed transition-colors">
            For over two decades, Mehta Urban Developers has been a beacon of trust for stakeholders, delivering consistent returns through strategic asset development and prudent risk management.
          </p>
        </header>

        {/* Milestone Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-32">
          {[
            { icon: <Landmark />, title: 'Financial Integrity', text: 'Zero default history with a credit rating of AA+ from leading national agencies.' },
            { icon: <TrendingUp />, title: 'Asset Portfolio', text: 'Over ₹2,500 Cr in current under-construction asset value across prime urban nodes.' },
            { icon: <Award />, title: 'Award Winning', text: 'Voted "Most Ethical Developer of the Year" for 3 consecutive years since 2021.' }
          ].map((card, i) => (
            <div key={i} className="bg-white dark:bg-stone-900 p-12 shadow-sm dark:shadow-stone-950/40 rounded-sm hover:shadow-xl transition-all duration-500 border-t-4 border-amber-600 border-x border-b border-transparent dark:border-stone-800">
              <div className="w-16 h-16 bg-stone-50 dark:bg-stone-800 rounded-full flex items-center justify-center text-amber-600 mb-8 transition-colors">
                {React.cloneElement(card.icon as React.ReactElement, { size: 32 })}
              </div>
              <h3 className="text-2xl font-serif text-stone-900 dark:text-stone-100 mb-4 transition-colors">{card.title}</h3>
              <p className="text-stone-500 dark:text-stone-400 leading-relaxed font-light transition-colors">{card.text}</p>
            </div>
          ))}
        </div>

        {/* Downloads / Resources */}
        <section className="bg-stone-900 dark:bg-stone-900 p-12 md:p-20 rounded-sm text-white mb-32 transition-colors duration-500">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-12">
            <div>
              <h2 className="text-4xl font-serif mb-4">Investor Resources</h2>
              <p className="text-stone-400 font-light max-w-md">Download our latest financial reports, corporate presentations, and strategic roadmaps.</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { title: 'Annual Report FY23-24', size: '12.4 MB' },
                { title: 'Investor Presentation', size: '4.8 MB' },
                { title: 'Quarterly Audit Q3', size: '2.1 MB' },
                { title: 'ESG Roadmap 2030', size: '6.5 MB' }
              ].map((doc, i) => (
                <a 
                  key={i} 
                  href="#" 
                  className="flex items-center space-x-4 p-5 border border-stone-800 dark:border-stone-700 hover:bg-stone-800 dark:hover:bg-stone-800 transition-all rounded-sm"
                >
                  <div className="w-10 h-10 bg-amber-600/20 text-amber-500 rounded flex items-center justify-center">
                    <FileText size={20} />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold uppercase tracking-widest leading-none mb-1">{doc.title}</h4>
                    <span className="text-[10px] text-stone-500 font-bold">{doc.size}</span>
                  </div>
                  <Download size={14} className="ml-auto text-stone-600" />
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Milestone Timeline (Visual) */}
        <div className="max-w-4xl mx-auto">
          <h2 className="text-center font-serif text-3xl mb-16 dark:text-stone-100 transition-colors">Evolution of Mehta Urban Developers</h2>
          <div className="relative space-y-20 before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-amber-600 before:via-stone-300 dark:before:via-stone-700 before:to-stone-50 dark:before:to-stone-950">
            {[
              { year: '1999', event: 'Founded as Mehta Structural Engineering with a focus on core infrastructure.' },
              { year: '2005', event: 'Pivoted to luxury residential development with the flagship "Mehta Manor".' },
              { year: '2012', event: 'Reached the milestone of 5 Million Sq. Ft. of delivered carpet area.' },
              { year: '2019', event: 'Expansion into high-yield commercial REIT assets and retail hubs.' },
              { year: '2024', event: 'Unveiling Mehta Aranya, our first net-zero emission residential park.' }
            ].map((item, i) => (
              <div key={i} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
                <div className="flex items-center justify-center w-10 h-10 rounded-full border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900 group-hover:bg-amber-600 group-hover:border-amber-600 text-stone-300 group-hover:text-white transition-all shadow-md shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2">
                  <Landmark size={14} />
                </div>
                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-8 bg-white dark:bg-stone-900 shadow-sm border border-stone-100 dark:border-stone-800 rounded-sm hover:shadow-lg transition-all">
                  <div className="flex items-center justify-between space-x-2 mb-1">
                    <div className="font-serif font-bold text-amber-600 text-2xl">{item.year}</div>
                  </div>
                  <div className="text-stone-500 dark:text-stone-400 font-light transition-colors">{item.event}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Investors;
