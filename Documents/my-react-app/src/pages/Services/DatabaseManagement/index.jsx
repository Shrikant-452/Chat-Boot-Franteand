import React from 'react';
import { motion } from 'framer-motion';
import { Database, Zap, Lock, ShieldCheck, ArrowRight, LayoutGrid, HardDrive, Filter } from 'lucide-react';
import { Link } from 'react-router-dom';

const DatabaseManagement = () => {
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
    { icon: <Lock className="w-6 h-6" />, title: "ACID Compliance", desc: "Ensuring atomic, consistent, isolated, and durable transactions for absolute data integrity." },
    { icon: <HardDrive className="w-6 h-6" />, title: "Data Sharding", desc: "Horizontally partitioning your database across multiple servers to handle massive scaling." },
    { icon: <ShieldCheck className="w-6 h-6" />, title: "Automated Backups", desc: "Point-in-time recovery and continuous archiving for zero-data-loss disaster recovery." },
    { icon: <Filter className="w-6 h-6" />, title: "Index Optimization", desc: "Advanced query tuning and index creation to eliminate bottlenecks and reduce latency." }
  ];

  const process = [
    { step: "01", title: "Schema Design", desc: "Architecting normalized relational structures or highly flexible NoSQL document stores." },
    { step: "02", title: "Security & Compliance", desc: "Implementing encryption at rest, IAM roles, and strict network isolation protocols." },
    { step: "03", title: "Migration", desc: "Zero-downtime data migration strategies using robust ETL (Extract, Transform, Load) pipelines." },
    { step: "04", title: "Monitoring", desc: "24/7 telemetry tracking query performance, CPU loads, and active connections." }
  ];

  return (
    <div className="pt-32 pb-32 min-h-screen bg-white text-slate-900 relative overflow-hidden">
      
      {/* Background Ambience */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-indigo-500/5 rounded-full blur-[150px]" />
        <div className="absolute top-[40%] left-[-10%] w-[500px] h-[500px] bg-purple-500/5 rounded-full blur-[120px]" />
        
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
              <Database className="w-4 h-4 text-indigo-600" />
              <span className="text-xs font-bold tracking-widest text-slate-700 uppercase">Database Architecture</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8 leading-tight">
              Data is the <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-500">Foundation.</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-600 mb-10 max-w-xl leading-relaxed">
              We design, deploy, and scale high-availability database clusters built for uncompromising speed and bulletproof integrity.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/book-call" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="px-8 py-4 bg-slate-900 text-white font-bold rounded-xl hover:bg-indigo-600 transition-colors shadow-lg shadow-slate-900/20 flex items-center gap-2">
                Discuss Architecture <ArrowRight className="w-5 h-5" />
              </Link>
              <Link to="/portfolio" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="px-8 py-4 bg-white text-slate-900 font-bold rounded-xl border border-slate-200 hover:border-indigo-600 hover:text-indigo-600 transition-colors">
                View DB Case Studies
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
            <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500/20 to-purple-400/20 blur-[100px] -z-10 rounded-full" />
            
            <div className="col-span-2 bg-slate-900 rounded-[2rem] p-8 text-white relative overflow-hidden shadow-2xl border border-slate-800">
              <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/20 rounded-full blur-3xl" />
              <div className="flex items-center gap-4 mb-4">
                 <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center border border-slate-700 text-indigo-600 shadow-sm">
                   <Database className="w-6 h-6" />
                 </div>
                 <h3 className="text-3xl font-bold">PostgreSQL</h3>
              </div>
              <p className="text-slate-400 text-sm mb-6 max-w-sm">The industry standard for advanced, open-source object-relational database management systems.</p>
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 bg-white/10 rounded-lg text-xs font-semibold">Relational</span>
                <span className="px-3 py-1 bg-white/10 rounded-lg text-xs font-semibold">ACID</span>
                <span className="px-3 py-1 bg-white/10 rounded-lg text-xs font-semibold">PostGIS</span>
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-red-50 to-orange-50 border border-slate-200 rounded-[2rem] p-6 shadow-xl">
              <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center mb-4 text-red-600 shadow-sm">
                <Zap className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-slate-900">Redis</h4>
              <p className="text-xs text-slate-600 mt-2">In-memory data structures for sub-millisecond caching.</p>
            </div>
            
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 border border-slate-200 rounded-[2rem] p-6 shadow-xl">
              <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center mb-4 text-green-600 shadow-sm">
                <LayoutGrid className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-slate-900">MongoDB</h4>
              <p className="text-xs text-slate-600 mt-2">Highly scalable, document-oriented NoSQL databases.</p>
            </div>
          </motion.div>
        </div>

        {/* Features Section */}
        <div className="mb-32">
          <div className="text-center mb-16 max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6">Engineered for Resilience</h2>
            <p className="text-slate-600 text-lg">We architect database solutions that are impervious to data loss, unauthorized access, and extreme traffic spikes.</p>
          </div>
          
          <motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feat, idx) => (
              <motion.div key={idx} variants={itemVariants} className="bg-slate-50 rounded-3xl p-8 border border-slate-100 hover:border-indigo-500/30 transition-colors group">
                <div className="w-12 h-12 rounded-xl bg-white border border-slate-200 text-indigo-600 flex items-center justify-center mb-6 shadow-sm group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                  {feat.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{feat.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{feat.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Process Section - Dark Mode Anchor */}
        <div className="mb-32 bg-slate-900 rounded-[3rem] p-8 md:p-16 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-500/10 rounded-full blur-[100px]" />
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-[100px]" />
          
          <div className="relative z-10">
            <h2 className="text-3xl md:text-5xl font-bold mb-16 text-center">Our Database Engineering Process</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {process.map((step, idx) => (
                <div key={idx} className="relative">
                  <div className="text-6xl font-extrabold text-white/5 mb-4">{step.step}</div>
                  <h3 className="text-xl font-bold mb-3 flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-indigo-500" />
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

export default DatabaseManagement;
