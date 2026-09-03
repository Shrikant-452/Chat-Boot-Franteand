import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Globe, Smartphone, Apple, X, CheckCircle2, ChevronRight, ExternalLink } from 'lucide-react';
import { portfolioData } from '../../Portfolio/data';

// iOS Spring physics
const springTransition = { type: "spring", stiffness: 350, damping: 25 };

const PortfolioPreview = () => {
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

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { type: "spring", stiffness: 80, damping: 20 }
    }
  };

  const renderIcons = (icons) => {
    return icons.map((iconStr, idx) => {
      if (iconStr === 'web') return <Globe key={idx} className="w-4 h-4 text-slate-400" />;
      if (iconStr === 'android') return <Smartphone key={idx} className="w-4 h-4 text-slate-400" />;
      if (iconStr === 'apple') return <Apple key={idx} className="w-4 h-4 text-slate-400" />;
      return null;
    });
  };

  // Only show the first 3 projects on the home page
  const featuredProjects = portfolioData.slice(0, 3);
  const selectedProject = portfolioData.find(p => p.id === selectedId);

  return (
    <section className="py-24 bg-brand-bg relative overflow-hidden isolate">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-primary/5 rounded-full blur-[100px] -z-10 translate-x-1/3 -translate-y-1/3" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-emerald-500/5 rounded-full blur-[100px] -z-10 -translate-x-1/3 translate-y-1/3" />

      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 mb-4 px-3 py-1.5 rounded-full bg-brand-primary/10 border border-brand-primary/20">
              <span className="text-xs font-bold tracking-widest text-brand-primary uppercase">Our Work</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
              Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-indigo-600">Projects.</span>
            </h2>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <Link 
              to="/portfolio" 
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-flex items-center gap-2 px-6 py-3 bg-white border border-slate-200 hover:border-brand-primary/30 text-slate-700 hover:text-brand-primary rounded-xl font-bold transition-all shadow-sm hover:shadow-md group"
            >
              View All Work <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>

        {/* Portfolio Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {featuredProjects.map((project) => (
            <motion.div 
              key={project.id}
              layoutId={`card-container-${project.id}`}
              variants={itemVariants}
              onClick={() => setSelectedId(project.id)}
              className="group bg-white rounded-3xl border border-slate-200/80 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden relative cursor-pointer"
            >
              {/* Project Badge */}
              <div className="absolute top-4 left-4 z-10 pointer-events-none">
                <motion.span layoutId={`card-category-${project.id}`} className="inline-block px-3 py-1 bg-brand-primary text-white text-[10px] font-bold tracking-widest uppercase rounded">
                  Project
                </motion.span>
              </div>

              {/* Image Thumbnail */}
              <motion.div layoutId={`card-image-${project.id}`} className="h-48 w-full overflow-hidden relative bg-slate-100">
                <img 
                  src={project.thumbnail} 
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-slate-900/10 group-hover:bg-transparent transition-colors duration-300" />
              </motion.div>
              
              {/* Card Content */}
              <div className="p-6 flex flex-col flex-grow pointer-events-none">
                <motion.h3 layoutId={`card-title-${project.id}`} className="text-2xl font-bold text-slate-900 mb-3">{project.title}</motion.h3>
                <motion.p layoutId={`card-desc-${project.id}`} className="text-slate-600 text-sm leading-relaxed mb-6 flex-grow line-clamp-3">
                  {project.shortDescription}
                </motion.p>
                
                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-8">
                  {project.tags.map((tag, idx) => (
                    <span key={idx} className="px-3 py-1 bg-slate-100 text-slate-500 text-[10px] font-semibold uppercase rounded-full border border-slate-200">
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Card Footer */}
                <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                  <div className="flex items-center gap-3">
                    {renderIcons(project.icons)}
                  </div>
                  
                  <span 
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-primary group-hover:text-blue-700 transition-colors uppercase tracking-wide"
                  >
                    View Project <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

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
                        className="w-full bg-slate-900 text-white rounded-2xl py-4 font-bold flex items-center justify-center gap-2 mb-12 shadow-lg hover:bg-brand-primary transition-colors"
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
    </section>
  );
};

export default PortfolioPreview;
