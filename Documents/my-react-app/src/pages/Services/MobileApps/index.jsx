import React from 'react';
import { motion } from 'framer-motion';
import { Smartphone, Zap, ShieldCheck, Cpu, ArrowRight, CheckCircle2, Layers, WifiOff } from 'lucide-react';
import { Link } from 'react-router-dom';

const MobileApps = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100, damping: 20 } }
  };

  const features = [
    { icon: <Zap className="w-6 h-6" />, title: "60 FPS Performance", desc: "Fluid, native-like animations and zero-lag interactions built for premium user experiences." },
    { icon: <Layers className="w-6 h-6" />, title: "Cross-Platform", desc: "A single codebase for iOS and Android using React Native, reducing time-to-market by 40%." },
    { icon: <WifiOff className="w-6 h-6" />, title: "Offline-First", desc: "Robust local caching ensures your app works seamlessly even without an internet connection." },
    { icon: <Cpu className="w-6 h-6" />, title: "Native APIs", desc: "Deep integration with device hardware including Camera, GPS, Biometrics, and Bluetooth." }
  ];

  const process = [
    { step: "01", title: "Discovery & Strategy", desc: "We map out user journeys, define core features, and establish the technical architecture." },
    { step: "02", title: "UI/UX Design", desc: "Crafting beautiful, intuitive interfaces adhering to Apple Human Interface and Material Design guidelines." },
    { step: "03", title: "Development", desc: "Agile sprints of native or cross-platform engineering with continuous testing and delivery." },
    { step: "04", title: "Launch & Scale", desc: "App Store & Google Play deployment, followed by performance monitoring and iterative updates." }
  ];

  return (
    <div className="pt-32 pb-32 min-h-screen bg-white text-slate-900 relative overflow-hidden">
      
      {/* Background Ambience */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-[150px]" />
        <div className="absolute top-[40%] left-[-10%] w-[500px] h-[500px] bg-brand-primary/5 rounded-full blur-[120px]" />
        
        {/* Subtle grid pattern */}
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] mix-blend-overlay" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.02)_1px,transparent_1px)] bg-[size:64px_64px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Hero Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-32">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full bg-slate-50 border border-slate-200">
              <Smartphone className="w-4 h-4 text-brand-primary" />
              <span className="text-xs font-bold tracking-widest text-slate-700 uppercase">Mobile App Engineering</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8 leading-tight">
              Build <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-blue-600">World-Class</span> <br/>
              Mobile Apps.
            </h1>
            <p className="text-lg md:text-xl text-slate-600 mb-10 max-w-xl leading-relaxed">
              From disruptive startups to Fortune 500 enterprises, we architect, design, and engineer native and cross-platform mobile applications that scale globally.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/book-call" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="px-8 py-4 bg-slate-900 text-white font-bold rounded-xl hover:bg-brand-primary transition-colors shadow-lg shadow-slate-900/20 flex items-center gap-2">
                Start Your Project <ArrowRight className="w-5 h-5" />
              </Link>
              <Link to="/portfolio" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="px-8 py-4 bg-white text-slate-900 font-bold rounded-xl border border-slate-200 hover:border-brand-primary hover:text-brand-primary transition-colors">
                View Mobile Portfolio
              </Link>
            </div>
          </motion.div>
          
          {/* Hero Visual / Bento Grid */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="grid grid-cols-2 gap-4 relative"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-brand-primary/20 to-blue-400/20 blur-[100px] -z-10 rounded-full" />
            
            <div className="col-span-2 bg-slate-900 rounded-[2rem] p-8 text-white relative overflow-hidden shadow-2xl">
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-primary/20 rounded-full blur-3xl" />
              <h3 className="text-2xl font-bold mb-2">React Native</h3>
              <p className="text-slate-400 text-sm mb-6 max-w-xs">Our framework of choice for building beautiful, high-performance apps for both iOS and Android simultaneously.</p>
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 bg-white/10 rounded-lg text-xs font-semibold">TypeScript</span>
                <span className="px-3 py-1 bg-white/10 rounded-lg text-xs font-semibold">Expo</span>
                <span className="px-3 py-1 bg-white/10 rounded-lg text-xs font-semibold">Reanimated</span>
              </div>
            </div>
            
            <div className="bg-white border border-slate-200 rounded-[2rem] p-6 shadow-xl">
              <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center mb-4">
                <span className="font-bold text-blue-600">iOS</span>
              </div>
              <h4 className="font-bold text-slate-900">Swift & Native</h4>
              <p className="text-xs text-slate-500 mt-2">Deep native integrations for the Apple ecosystem.</p>
            </div>
            
            <div className="bg-white border border-slate-200 rounded-[2rem] p-6 shadow-xl">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center mb-4">
                <span className="font-bold text-emerald-600">And</span>
              </div>
              <h4 className="font-bold text-slate-900">Kotlin & Android</h4>
              <p className="text-xs text-slate-500 mt-2">Robust performance for the global Android market.</p>
            </div>
            
            <div className="col-span-2 bg-gradient-to-br from-sky-50 to-blue-50 border border-slate-200 rounded-[2rem] p-8 relative overflow-hidden shadow-xl">
              <div className="absolute top-0 right-0 w-32 h-32 bg-sky-500/10 rounded-full blur-3xl" />
              <h3 className="text-2xl font-bold text-slate-900 mb-2">Flutter</h3>
              <p className="text-slate-600 text-sm mb-6 max-w-xs">Building natively compiled applications for mobile from a single Dart codebase with 120Hz UI rendering.</p>
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 bg-white border border-slate-200 text-slate-700 rounded-lg text-xs font-semibold">Dart</span>
                <span className="px-3 py-1 bg-white border border-slate-200 text-slate-700 rounded-lg text-xs font-semibold">Skia Engine</span>
                <span className="px-3 py-1 bg-white border border-slate-200 text-slate-700 rounded-lg text-xs font-semibold">Material 3</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Features Section */}
        <div className="mb-32">
          <div className="text-center mb-16 max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6">Engineered for Excellence</h2>
            <p className="text-slate-600 text-lg">We don't just build apps; we engineer digital products that dominate the App Store charts.</p>
          </div>
          
          <motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feat, idx) => (
              <motion.div key={idx} variants={itemVariants} className="bg-slate-50 rounded-3xl p-8 border border-slate-100 hover:border-brand-primary/30 transition-colors">
                <div className="w-12 h-12 rounded-xl bg-white border border-slate-200 text-brand-primary flex items-center justify-center mb-6 shadow-sm">
                  {feat.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{feat.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{feat.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Process Section */}
        <div className="mb-32 bg-slate-900 rounded-[3rem] p-8 md:p-16 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-primary/10 rounded-full blur-[100px]" />
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[100px]" />
          
          <div className="relative z-10">
            <h2 className="text-3xl md:text-5xl font-bold mb-16 text-center">Our Development Process</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {process.map((step, idx) => (
                <div key={idx} className="relative">
                  <div className="text-6xl font-extrabold text-white/5 mb-4">{step.step}</div>
                  <h3 className="text-xl font-bold mb-3 flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-brand-primary" />
                    {step.title}
                  </h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default MobileApps;
