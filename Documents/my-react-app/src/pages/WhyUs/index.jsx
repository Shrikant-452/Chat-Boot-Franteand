import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Target, Users, Zap, ShieldCheck, Rocket } from 'lucide-react';

const WhyUs = () => {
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

  const features = [
    {
      icon: <Code2 className="w-6 h-6 text-brand-primary" />,
      title: "Clean Architecture",
      desc: "We write maintainable, highly documented code that scales natively with your business without requiring costly rewrites.",
    },
    {
      icon: <Zap className="w-6 h-6 text-brand-accent" />,
      title: "Extreme Performance",
      desc: "Sub-second load times and 60fps animations are our baseline. We optimize every asset and database query.",
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-emerald-500" />,
      title: "Enterprise Security",
      desc: "Bank-grade encryption, zero-trust architectures, and regular penetration testing to keep your data safe.",
    },
    {
      icon: <Target className="w-6 h-6 text-amber-500" />,
      title: "Pixel-Perfect UI",
      desc: "Our frontend engineering ensures exactly what was designed in Figma translates perfectly to the browser and device.",
    },
    {
      icon: <Rocket className="w-6 h-6 text-purple-500" />,
      title: "Rapid Deployment",
      desc: "Automated CI/CD pipelines mean you can ship features faster, safer, and without downtime.",
    },
    {
      icon: <Users className="w-6 h-6 text-indigo-500" />,
      title: "Dedicated Squads",
      desc: "You get a senior engineering team fully integrated into your workflow, working as an extension of your own company.",
    },
  ];

  return (
    <div className="pt-32 pb-24 min-h-screen bg-brand-bg relative overflow-hidden">
      
      {/* Background Gradients */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-brand-primary/10 rounded-full blur-[100px] pointer-events-none -z-10" />
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-brand-accent/5 rounded-full blur-[100px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 backdrop-blur-md">
            <span className="text-xs font-bold tracking-widest text-brand-accent uppercase">
              Engineering Culture
            </span>
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6 leading-tight text-slate-900 drop-shadow-sm">
            Why Partner With <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-brand-accent">Coding Kingdam?</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-600 leading-relaxed">
            We are not just a development agency. We are an elite squad of software engineers, architects, and designers dedicated to building digital products that dominate their markets.
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {features.map((feature, index) => (
            <motion.div 
              key={index}
              variants={itemVariants}
              whileHover={{ y: -5 }}
              className="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-sm hover:shadow-xl transition-all duration-300 relative group overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-slate-50 rounded-bl-full -z-10 group-hover:scale-110 transition-transform duration-500" />
              <div className="w-14 h-14 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center mb-6 shadow-inner group-hover:rotate-6 transition-transform">
                {feature.icon}
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-3">{feature.title}</h3>
              <p className="text-slate-600 leading-relaxed">
                {feature.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Section */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mt-32 bg-slate-900 rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden isolate shadow-2xl"
        >
          <div className="absolute inset-0 bg-[url('/noise.png')] opacity-20 mix-blend-overlay pointer-events-none" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-[600px] bg-brand-primary/20 rounded-full blur-[100px] pointer-events-none -z-10" />
          
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Ready to scale your vision?</h2>
          <p className="text-slate-300 text-lg max-w-2xl mx-auto mb-10">
            Stop worrying about technical debt and start focusing on growth. Let our engineering team handle the heavy lifting.
          </p>
          <button className="bg-amber-500 hover:bg-amber-400 text-slate-900 font-bold px-8 py-4 rounded-xl shadow-lg transition-all duration-300 active:scale-95 hover:-translate-y-1 text-lg">
            Talk to an Architect
          </button>
        </motion.div>

      </div>
    </div>
  );
};

export default WhyUs;
