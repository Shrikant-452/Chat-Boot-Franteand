import React from 'react';
import { motion } from 'framer-motion';
import { Smartphone, Globe, Terminal as TerminalIcon, Cloud, Layout, Activity, Database, Server, Component } from 'lucide-react';
import { Link } from 'react-router-dom';

const BentoGrid = () => {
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

  return (
    <div className="py-24 max-w-7xl mx-auto px-6 bg-white relative z-10">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mb-16 text-center"
      >
        <h2 className="text-3xl md:text-5xl font-bold mb-4 text-slate-900">Core Capabilities & Services</h2>
        <p className="text-slate-600 max-w-2xl mx-auto text-lg">We don't just write code. We architect scalable solutions designed to handle millions of users.</p>
      </motion.div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-auto md:auto-rows-[320px]"
      >
        
        {/* Card 1: Mobile App Development (Span 2) */}
        <motion.div 
          variants={itemVariants}
          whileHover={{ y: -5 }}
          className="md:col-span-2 bg-slate-50 border border-slate-200/80 rounded-3xl p-8 relative overflow-hidden group shadow-sm hover:shadow-md transition-shadow cursor-pointer"
        >
          <Link to="/services/mobile-apps" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="absolute inset-0 z-30" aria-label="Mobile App Development" />
          <div className="absolute top-0 right-0 w-64 h-64 bg-brand-primary/5 rounded-full blur-3xl pointer-events-none" />
          
          <div className="relative z-10 flex flex-col h-full w-full md:w-2/3">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 rounded-lg bg-blue-100 text-blue-600">
                <Smartphone className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900">Mobile App Development</h3>
            </div>
            <p className="text-slate-600 mb-auto leading-relaxed">
              Native iOS (Swift), native Android (Kotlin), and high-performance cross-platform applications (Flutter / React Native).
            </p>
          </div>
          
          {/* Visual Dashboard */}
          <div className="absolute -bottom-10 -right-10 w-96 h-64 bg-white border border-slate-200 rounded-2xl rotate-[-5deg] p-4 flex gap-4 group-hover:rotate-0 transition-transform duration-500 shadow-xl shadow-slate-200/50 hidden md:flex">
            <div className="w-1/2 h-full rounded-xl bg-slate-50 border border-slate-100 flex flex-col p-3 shadow-sm">
              <div className="w-full h-8 bg-slate-200/60 rounded-lg mb-2"></div>
              <div className="flex-1 rounded-lg bg-gradient-to-b from-blue-500/10 to-transparent"></div>
            </div>
            <div className="w-1/2 h-full rounded-xl bg-slate-50 border border-slate-100 flex flex-col p-3 mt-8 shadow-sm">
               <div className="flex gap-2 mb-2">
                 <div className="w-8 h-8 rounded-full bg-slate-200/60"></div>
                 <div className="flex-1 h-8 rounded-lg bg-slate-200/60"></div>
               </div>
               <div className="flex-1 rounded-lg bg-gradient-to-b from-cyan-500/10 to-transparent"></div>
            </div>
          </div>
        </motion.div>

        {/* Card 2: Modern Web Engineering (Span 1) */}
        <motion.div 
          variants={itemVariants}
          whileHover={{ y: -5 }}
          className="bg-slate-50 border border-slate-200/80 rounded-3xl p-8 relative overflow-hidden group shadow-sm hover:shadow-md transition-shadow cursor-pointer"
        >
          <Link to="/services/modern-web" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="absolute inset-0 z-30" aria-label="Modern Web Engineering" />
          <div className="relative z-10 flex flex-col h-full">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 rounded-lg bg-cyan-100 text-cyan-600">
                <Globe className="w-6 h-6" />
              </div>
            </div>
            <h3 className="text-xl font-bold mb-2 text-slate-900 leading-tight">Modern Web Engineering</h3>
            <p className="text-sm text-slate-600 mb-auto">Scalable Next.js, React, and custom responsive web platforms engineered for sub-second load times.</p>
            
            {/* Visual */}
            <div className="h-24 mt-4 bg-white border border-slate-200 rounded-xl p-3 flex flex-col gap-2 shadow-inner group-hover:-translate-y-2 transition-transform duration-300">
              <div className="w-full h-2 bg-slate-100 rounded-full"></div>
              <div className="w-3/4 h-2 bg-slate-100 rounded-full"></div>
              <div className="flex gap-2 mt-auto">
                <div className="flex-1 h-8 bg-cyan-50 rounded-lg border border-cyan-100"></div>
                <div className="flex-1 h-8 bg-blue-50 rounded-lg border border-blue-100"></div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Card 3: Backend & API Architecture (Span 1) */}
        <motion.div 
          variants={itemVariants}
          whileHover={{ y: -5 }}
          className="bg-slate-50 border border-slate-200/80 rounded-3xl p-8 relative overflow-hidden group shadow-sm hover:shadow-md transition-shadow cursor-pointer"
        >
          <Link to="/services/backend-api" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="absolute inset-0 z-30" aria-label="Backend & API Architecture" />
          <div className="relative z-10 flex flex-col h-full">
            <div className="flex items-center justify-between mb-4">
              <div className="p-2 rounded-lg bg-emerald-100 text-emerald-600">
                <TerminalIcon className="w-6 h-6" />
              </div>
            </div>
            <h3 className="text-xl font-bold mb-2 text-slate-900 leading-tight">Backend & API Architecture</h3>
            <p className="text-sm text-slate-600 mb-4">High-throughput microservices, Node.js, Python, and REST/GraphQL API systems.</p>
            
            {/* Terminal Visual */}
            <div className="flex-1 rounded-xl bg-slate-900 border border-slate-800 p-3 font-mono text-[9px] text-emerald-400 overflow-hidden relative shadow-inner">
               <div className="absolute top-0 left-0 w-full h-8 bg-gradient-to-b from-slate-900 to-transparent z-10"></div>
               <motion.div 
                 animate={{ y: [-100, 0] }}
                 transition={{ repeat: Infinity, duration: 8, ease: "linear" }}
                 className="flex flex-col gap-1 opacity-90"
               >
                 {Array.from({length: 15}).map((_, i) => (
                   <div key={i} className="whitespace-nowrap">
                     <span className="text-slate-500">[{new Date().toISOString().split('T')[0]}]</span> GET /api/v1/users 200 OK - {Math.floor(Math.random() * 20 + 5)}ms
                   </div>
                 ))}
               </motion.div>
            </div>
          </div>
        </motion.div>

        {/* Card 4: Database Management (Span 1) */}
        <motion.div 
          variants={itemVariants}
          whileHover={{ y: -5 }}
          className="bg-slate-50 border border-slate-200/80 rounded-3xl p-8 relative overflow-hidden group shadow-sm hover:shadow-md transition-shadow cursor-pointer"
        >
          <Link to="/services/database-management" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="absolute inset-0 z-30" aria-label="Database Management" />
          <div className="relative z-10 flex flex-col h-full">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 rounded-lg bg-indigo-100 text-indigo-600">
                <Database className="w-6 h-6" />
              </div>
            </div>
            <h3 className="text-xl font-bold mb-2 text-slate-900 leading-tight">Database Management</h3>
            <p className="text-sm text-slate-600 mb-auto">Relational and in-memory databases (PostgreSQL, MySQL, Redis) with high-availability clustering and automated failover.</p>
            
            {/* Visual */}
            <div className="h-24 mt-4 relative flex items-center justify-center gap-4">
              <div className="w-12 h-12 bg-white rounded-xl border border-slate-200 shadow-sm flex items-center justify-center group-hover:-translate-y-2 transition-transform duration-300">
                <Database className="w-5 h-5 text-indigo-500" />
              </div>
              <div className="flex flex-col gap-1">
                <div className="w-8 h-1 bg-slate-200 rounded-full"></div>
                <div className="w-8 h-1 bg-slate-200 rounded-full"></div>
              </div>
              <div className="w-12 h-12 bg-white rounded-xl border border-slate-200 shadow-sm flex items-center justify-center group-hover:-translate-y-2 transition-transform duration-300 delay-75">
                <Database className="w-5 h-5 text-indigo-400" />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Card 5: Cloud & Server Operations (Span 1) */}
        <motion.div 
          variants={itemVariants}
          whileHover={{ y: -5 }}
          className="bg-slate-50 border border-slate-200/80 rounded-3xl p-8 relative overflow-hidden group shadow-sm hover:shadow-md transition-shadow cursor-pointer"
        >
          <Link to="/services/cloud-operations" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="absolute inset-0 z-30" aria-label="Cloud & Server Operations" />
          <div className="relative z-10 flex flex-col h-full">
            <div className="flex items-center justify-between mb-4">
              <div className="p-2 rounded-lg bg-purple-100 text-purple-600">
                <Cloud className="w-6 h-6" />
              </div>
              <div className="flex items-center gap-2 px-2 py-1 rounded-full bg-emerald-100 text-emerald-700 text-[10px] font-bold tracking-widest uppercase border border-emerald-200">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span> Online
              </div>
            </div>
            <h3 className="text-xl font-bold mb-2 text-slate-900 leading-tight">Cloud & Server Operations</h3>
            <p className="text-sm text-slate-600">24/7 DevOps, server infrastructure management, Docker containerization, and AWS cloud hosting.</p>
            
            {/* Visual */}
            <div className="flex-1 mt-4 relative flex items-center justify-center">
               <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 25, ease: "linear" }} className="relative w-24 h-24">
                 <div className="absolute top-0 left-1/2 -translate-x-1/2 w-6 h-6 rounded-lg bg-white border border-slate-200 flex items-center justify-center shadow-sm"><Server className="w-3 h-3 text-purple-500" /></div>
                 <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-6 h-6 rounded-lg bg-white border border-slate-200 flex items-center justify-center shadow-sm"><Server className="w-3 h-3 text-blue-500" /></div>
                 <div className="absolute left-0 top-1/2 -translate-y-1/2 w-6 h-6 rounded-lg bg-white border border-slate-200 flex items-center justify-center shadow-sm"><Component className="w-3 h-3 text-cyan-500" /></div>
                 <div className="absolute right-0 top-1/2 -translate-y-1/2 w-6 h-6 rounded-lg bg-white border border-slate-200 flex items-center justify-center shadow-sm"><Component className="w-3 h-3 text-slate-400" /></div>
                 {/* Center node */}
                 <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-xl bg-purple-100 border border-purple-200 flex items-center justify-center shadow-[0_0_20px_rgba(168,85,247,0.15)]">
                   <Activity className="w-5 h-5 text-purple-600" />
                 </div>
               </motion.div>
            </div>
          </div>
        </motion.div>

      </motion.div>
    </div>
  );
};

export default BentoGrid;
