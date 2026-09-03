import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Star, ShieldCheck, Award, Activity, Code2, Server, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Hero = () => {
  // Premium Staggered Animations
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { type: "spring", stiffness: 80, damping: 20 }
    },
  };

  return (
    <div className="relative min-h-[90vh] md:min-h-[80vh] flex flex-col justify-center mt-20 md:mt-[4.3%] pt-12 md:pt-20 pb-16 md:pb-24 overflow-hidden isolate bg-slate-950">
      
      {/* Background Video Layer */}
      <video 
        autoPlay 
        loop 
        muted 
        playsInline
        className="absolute inset-0 w-full h-full object-cover object-center -z-20"
      >
        <source src="/hero-bg.mp4" type="video/mp4" />
      </video>

      {/* Cinematic High-Contrast Overlay */}
      <div className="absolute inset-0 bg-slate-950/10 -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10 w-full flex-1 flex flex-col justify-center">
        
        {/* Main Content Grid with Staggered Reveal */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid lg:grid-cols-12 gap-12 items-center relative"
        >
          
          {/* Left: Conversion Engine */}
          <div className="lg:col-span-8 max-w-3xl relative z-20">
            {/* Category Tag */}
            <motion.div variants={itemVariants} className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 backdrop-blur-md">
              <div className="w-2.5 h-2.5 rounded-full bg-brand-accent animate-pulse" />
              <span className="text-xs sm:text-sm font-bold tracking-widest text-brand-accent uppercase">
                Premium IT Services & Development
              </span>
            </motion.div>
            
            <motion.h1 variants={itemVariants} className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight mb-6 leading-[1.15] text-slate-900 drop-shadow-sm">
              We Build Elite <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary via-blue-600 to-brand-accent block sm:inline">Mobile, Web & Cloud</span> Solutions.
            </motion.h1>
            
            <motion.p variants={itemVariants} className="text-base sm:text-lg md:text-xl text-slate-700 mb-10 leading-relaxed max-w-2xl font-medium drop-shadow-sm">
              Delivering high-performance digital products. End-to-end expertise in mobile app development, custom web platforms, backend architecture, and cloud infrastructure.
            </motion.p>
            
            {/* Dual CTAs for better UX */}
            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 mb-12 lg:mb-16">
              {/* Primary CTA */}
              <Link to="/book-call" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="bg-amber-600 hover:bg-amber-500 text-white font-bold px-6 sm:px-8 py-4 rounded-xl shadow-lg shadow-amber-600/25 transition-all duration-300 flex items-center justify-center gap-2 active:scale-95 hover:-translate-y-0.5 group w-full sm:w-auto">
                Start Your Project
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              
              {/* Secondary Ghost CTA */}
              <Link to="/portfolio" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="backdrop-blur-md bg-slate-900/5 hover:bg-slate-900/10 border border-slate-900/20 text-slate-800 font-semibold px-6 sm:px-8 py-4 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 active:scale-95 group shadow-sm w-full sm:w-auto">
                View Case Studies
                <ChevronRight className="w-5 h-5 text-slate-500 group-hover:text-slate-900 transition-colors" />
              </Link>
            </motion.div>
          </div>
        </motion.div>

        {/* Bottom Bar: Unified Trust Badges */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="mt-auto pt-8 md:pt-12 pb-6 relative z-20 flex flex-col xl:flex-row items-center xl:items-end justify-start gap-6 w-full"
        >
          {/* Trust Badges */}
          <div className="flex flex-wrap justify-center sm:justify-start items-center gap-4 sm:gap-6 px-6 py-4 rounded-2xl backdrop-blur-md bg-white/40 border border-slate-900/10 shadow-lg w-full sm:w-auto">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider hidden sm:block pr-4 border-r border-slate-900/10">Trusted By</span>
            
            <div className="flex items-center gap-2 group cursor-default">
              <div className="flex text-amber-500">
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
              </div>
              <span className="text-sm font-medium text-slate-700 group-hover:text-slate-900 transition-colors whitespace-nowrap">4.9 on Clutch</span>
            </div>

            <div className="flex items-center gap-2 group cursor-default">
              <Award className="w-4 h-4 text-brand-primary group-hover:scale-110 transition-transform hidden xs:block" />
              <span className="text-sm font-medium text-slate-700 group-hover:text-slate-900 transition-colors whitespace-nowrap">Top Developers</span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Hero;
