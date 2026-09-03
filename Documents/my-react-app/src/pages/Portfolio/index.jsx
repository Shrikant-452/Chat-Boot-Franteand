import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Globe, Smartphone, Apple, X, CheckCircle2, ChevronRight, MapPin, ExternalLink, Briefcase } from 'lucide-react';
import { portfolioData } from './data';

// iOS Spring physics
const springTransition = { type: "spring", stiffness: 350, damping: 25 };

const Portfolio = () => {
  const [selectedId, setSelectedId] = useState(null);

  useEffect(() => {
    if (selectedId) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [selectedId]);

  const renderIcons = (icons) => {
    return icons.map((iconStr, idx) => {
      if (iconStr === 'web') return <Globe key={idx} className="w-4 h-4 text-slate-500" />;
      if (iconStr === 'android') return <Smartphone key={idx} className="w-4 h-4 text-slate-500" />;
      if (iconStr === 'apple') return <Apple key={idx} className="w-4 h-4 text-slate-500" />;
      return null;
    });
  };

  const selectedProject = portfolioData.find(p => p.id === selectedId);

  return (
    <div className="pt-24 pb-32 min-h-screen bg-slate-50 relative overflow-hidden">
      
      <div className="max-w-5xl mx-auto px-4 md:px-6 relative z-10">
        
        {/* Profile Header (iOS Contact Style) */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center text-center mb-16 pt-10"
        >
          <div className="w-32 h-32 rounded-full bg-gradient-to-br from-brand-primary to-indigo-600 mb-6 flex items-center justify-center shadow-lg border-4 border-white relative overflow-hidden">
             {/* Abstract avatar placeholder */}
             <div className="absolute inset-0 bg-white/20 backdrop-blur-sm" />
             <Briefcase className="w-12 h-12 text-white relative z-10 drop-shadow-md" />
          </div>
          <h1 className="text-3xl font-bold text-slate-900 mb-1">Coding Kingdam</h1>
          <p className="text-slate-500 font-medium text-sm flex items-center gap-1.5 mb-4">
             <MapPin className="w-3.5 h-3.5" /> Silicon Valley, CA
          </p>
          <p className="text-slate-600 max-w-md mx-auto leading-relaxed">
            Elite engineering studio specializing in high-performance React Native and Next.js digital platforms.
          </p>
        </motion.div>

        {/* iOS Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {portfolioData.map((project) => (
            <motion.div 
              key={project.id}
              layoutId={`card-container-${project.id}`}
              transition={springTransition}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setSelectedId(project.id)}
              className="bg-white rounded-3xl overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 cursor-pointer relative"
            >
              <motion.div layoutId={`card-image-${project.id}`} className="h-48 w-full overflow-hidden bg-slate-100">
                <img 
                  src={project.thumbnail} 
                  alt={project.title}
                  className="w-full h-full object-cover"
                />
              </motion.div>
              
              <div className="p-6">
                <motion.span layoutId={`card-category-${project.id}`} className="inline-block px-3 py-1 bg-slate-100 text-slate-500 text-[10px] font-bold uppercase tracking-wider rounded-full mb-3">
                  {project.category}
                </motion.span>
                
                <motion.h3 layoutId={`card-title-${project.id}`} className="text-xl font-bold text-slate-900 mb-2">
                  {project.title}
                </motion.h3>
                
                <motion.p layoutId={`card-desc-${project.id}`} className="text-slate-500 text-sm line-clamp-2 leading-relaxed">
                  {project.shortDescription}
                </motion.p>
                
                {/* Footer Icons */}
                <div className="flex items-center gap-2 mt-6 pt-4 border-t border-slate-50">
                   {renderIcons(project.icons)}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Shared Element Modal Overlay */}
      <AnimatePresence>
        {selectedId && selectedProject && (
          <>
            {/* Blurred Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-40"
              onClick={() => setSelectedId(null)}
            />
            
            {/* Modal Sheet */}
            <div className="fixed inset-0 z-50 flex items-end md:items-center justify-center pt-[7.5%] pb-4 md:pb-6 pointer-events-none">
              <motion.div
                layoutId={`card-container-${selectedProject.id}`}
                transition={springTransition}
                className="bg-slate-50 w-[94%] max-w-3xl h-[92.5%] md:h-[90vh] rounded-[2rem] md:rounded-[2.5rem] overflow-hidden flex flex-col pointer-events-auto relative shadow-2xl"
              >
                {/* Frosted Glass Header */}
                <div className="absolute top-0 left-0 right-0 h-16 bg-white/70 backdrop-blur-xl z-20 border-b border-slate-200/50 flex items-center justify-between px-4">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-slate-200 overflow-hidden ml-2">
                      <img src={selectedProject.thumbnail} className="w-full h-full object-cover" />
                    </div>
                    <span className="font-semibold text-sm text-slate-900">{selectedProject.title}</span>
                  </div>
                  <button 
                    onClick={() => setSelectedId(null)}
                    className="w-8 h-8 rounded-full bg-slate-200 hover:bg-slate-300 flex items-center justify-center transition-colors mr-2"
                  >
                    <X className="w-4 h-4 text-slate-600" />
                  </button>
                </div>

                {/* Scrollable Content */}
                <div className="overflow-y-auto w-full h-full pb-20">
                  <motion.div layoutId={`card-image-${selectedProject.id}`} className="w-full h-[300px] md:h-[400px] bg-slate-100 relative">
                    <img 
                      src={selectedProject.image} 
                      alt={selectedProject.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent" />
                  </motion.div>
                  
                  <div className="max-w-3xl mx-auto px-6 md:px-12 py-10">
                    <div className="mb-10">
                      <motion.span layoutId={`card-category-${selectedProject.id}`} className="inline-block px-3 py-1 bg-brand-primary/10 text-brand-primary text-[10px] font-bold uppercase tracking-wider rounded-full mb-4">
                        {selectedProject.category}
                      </motion.span>
                      <motion.h3 layoutId={`card-title-${selectedProject.id}`} className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-6">
                        {selectedProject.title}
                      </motion.h3>
                      <motion.p layoutId={`card-desc-${selectedProject.id}`} className="text-slate-600 text-lg leading-relaxed font-medium">
                        {selectedProject.shortDescription}
                      </motion.p>
                    </div>

                    {/* Visit Website Button */}
                    {selectedProject.websiteUrl && (
                      <motion.a
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        whileTap={{ scale: 0.96 }}
                        href={selectedProject.websiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full bg-slate-900 text-white rounded-2xl py-4 font-bold flex items-center justify-center gap-2 mb-12 shadow-lg"
                      >
                        Visit Live Platform <ExternalLink className="w-5 h-5" />
                      </motion.a>
                    )}

                    {/* Detail Sections in iOS rounded style */}
                    <div className="space-y-6">
                      <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-slate-100"
                      >
                        <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">The Challenge</h4>
                        <p className="text-slate-700 leading-relaxed">{selectedProject.challenge}</p>
                      </motion.div>

                      <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-slate-100"
                      >
                        <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">Project Impact</h4>
                        <p className="text-slate-700 leading-relaxed">{selectedProject.impact}</p>
                      </motion.div>

                      <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                        className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-slate-100"
                      >
                        <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-6">Deliverables</h4>
                        <ul className="space-y-4">
                          {selectedProject.deliverables.map((item, i) => (
                            <li key={i} className="flex items-start gap-3">
                              <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                              <span className="text-slate-700">{item}</span>
                            </li>
                          ))}
                        </ul>
                      </motion.div>

                      {/* iOS Settings-style Service List */}
                      <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6 }}
                      >
                        <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4 pl-4">Services Provided</h4>
                        <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-100">
                          {selectedProject.services.map((service, i) => (
                            <div key={i} className={`flex items-center justify-between p-4 px-6 bg-white ${i !== selectedProject.services.length - 1 ? 'border-b border-slate-100' : ''}`}>
                              <span className="text-slate-700 font-medium">{service}</span>
                              <ChevronRight className="w-5 h-5 text-slate-300" />
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    </div>

                  </div>
                </div>
              </motion.div>
            </div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Portfolio;
