import React from 'react';
import { motion } from 'framer-motion';
import { Eye, Target, Compass, Sparkles, Code2, Rocket } from 'lucide-react';

const MissionVision = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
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

  const values = [
    {
      icon: <Sparkles className="w-6 h-6 text-brand-primary" />,
      title: "Excellence First",
      desc: "We refuse to settle for 'good enough'. Every line of code, every pixel, and every architecture decision is executed to the highest standard.",
    },
    {
      icon: <Compass className="w-6 h-6 text-brand-accent" />,
      title: "True Partnership",
      desc: "We are not just vendors; we act as an extension of your team, deeply aligning with your business goals to ensure long-term success.",
    },
    {
      icon: <Target className="w-6 h-6 text-emerald-500" />,
      title: "Radical Transparency",
      desc: "Clear communication, honest timelines, and completely transparent development processes from day one.",
    }
  ];

  return (
    <div className="pt-32 pb-24 min-h-screen bg-brand-bg relative overflow-hidden">
      
      {/* Background Gradients */}
      <div className="absolute top-0 right-0 w-[800px] h-[500px] bg-brand-accent/5 rounded-full blur-[100px] pointer-events-none -z-10" />
      <div className="absolute top-1/2 left-0 w-[600px] h-[600px] bg-brand-primary/10 rounded-full blur-[120px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-4xl mx-auto mb-24"
        >
          <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 backdrop-blur-md">
            <span className="text-xs font-bold tracking-widest text-brand-accent uppercase">
              Who We Are
            </span>
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-8 leading-tight text-slate-900 drop-shadow-sm">
            Engineering The Future <br/>Of <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-brand-accent">Digital Experiences.</span>
          </h1>
        </motion.div>

        {/* Mission & Vision Split */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-32">
          
          {/* Mission */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-[2.5rem] p-10 md:p-14 border border-slate-200/80 shadow-lg shadow-slate-200/20 relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 w-48 h-48 bg-brand-primary/5 rounded-bl-full -z-10 group-hover:scale-110 transition-transform duration-700" />
            <div className="w-16 h-16 rounded-2xl bg-blue-50 text-brand-primary flex items-center justify-center mb-8 border border-blue-100 shadow-inner group-hover:rotate-6 transition-transform">
              <Target className="w-8 h-8" />
            </div>
            <h2 className="text-3xl font-bold text-slate-900 mb-6">Our Mission</h2>
            <p className="text-lg text-slate-600 leading-relaxed">
              To empower ambitious enterprises and startups with world-class software engineering. We strive to abstract away technical complexity so that our partners can focus entirely on scaling their vision and dominating their markets.
            </p>
          </motion.div>

          {/* Vision */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-slate-900 rounded-[2.5rem] p-10 md:p-14 border border-slate-800 shadow-2xl relative overflow-hidden group isolate"
          >
            <div className="absolute top-0 right-0 w-48 h-48 bg-brand-accent/20 rounded-bl-full -z-10 group-hover:scale-110 transition-transform duration-700" />
            <div className="absolute inset-0 bg-[url('/noise.png')] opacity-10 mix-blend-overlay pointer-events-none" />
            
            <div className="w-16 h-16 rounded-2xl bg-white/10 text-brand-accent flex items-center justify-center mb-8 border border-white/10 shadow-inner group-hover:-rotate-6 transition-transform backdrop-blur-md">
              <Eye className="w-8 h-8" />
            </div>
            <h2 className="text-3xl font-bold text-white mb-6">Our Vision</h2>
            <p className="text-lg text-slate-300 leading-relaxed">
              To become the definitive standard for digital product architecture. We envision a world where flawless, lightning-fast digital experiences are the absolute baseline, engineered by teams that care deeply about the craft.
            </p>
          </motion.div>

        </div>

        {/* Core Values */}
        <div className="mb-20">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">The Values That Drive Us</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">This is the DNA of Coding Kingdam. It's how we hire, how we work, and how we deliver success.</p>
          </div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {values.map((value, index) => (
              <motion.div 
                key={index}
                variants={itemVariants}
                whileHover={{ y: -5 }}
                className="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-sm hover:shadow-xl transition-all duration-300 relative group overflow-hidden"
              >
                <div className="absolute -right-4 -top-4 w-24 h-24 bg-slate-50 rounded-full -z-10 group-hover:scale-150 transition-transform duration-500" />
                <div className="w-12 h-12 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center mb-6 shadow-inner">
                  {value.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{value.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {value.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* CTA Section */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-brand-surface rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden isolate shadow-lg border border-slate-200"
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-[600px] bg-brand-primary/10 rounded-full blur-[100px] pointer-events-none -z-10" />
          
          <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6">Ready to build the future?</h2>
          <p className="text-slate-600 text-lg max-w-2xl mx-auto mb-10">
            Join the ranks of modern enterprises relying on our architecture to scale globally.
          </p>
          <button className="bg-slate-900 hover:bg-brand-primary text-white font-bold px-8 py-4 rounded-xl shadow-lg transition-all duration-300 active:scale-95 hover:-translate-y-1 text-lg flex items-center gap-2 mx-auto">
            Book Architecture Call <Rocket className="w-5 h-5" />
          </button>
        </motion.div>

      </div>
    </div>
  );
};

export default MissionVision;
