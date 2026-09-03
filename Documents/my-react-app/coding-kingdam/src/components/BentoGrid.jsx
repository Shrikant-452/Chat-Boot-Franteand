import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Smartphone, Terminal as TerminalIcon, Cloud, Layout, Activity, Database, Server } from 'lucide-react';

const BentoGrid = () => {
  return (
    <div className="py-24 max-w-7xl mx-auto px-6">
      <div className="mb-16 text-center">
        <h2 className="text-3xl md:text-5xl font-bold mb-4">Enterprise Engineering Capabilities</h2>
        <p className="text-slate-400 max-w-2xl mx-auto">We don't just write code. We architect scalable solutions designed to handle millions of users.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[320px]">
        
        {/* Card A: Mobile Architecture */}
        <motion.div 
          whileHover={{ y: -5 }}
          className="md:col-span-2 glass-panel rounded-3xl p-8 relative overflow-hidden group glow-border"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-brand-primary/10 rounded-full blur-3xl pointer-events-none" />
          
          <div className="relative z-10 flex flex-col h-full">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 rounded-lg bg-blue-500/10 text-blue-400">
                <Smartphone className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-semibold">Mobile Architecture</h3>
            </div>
            <p className="text-slate-400 max-w-sm mb-auto">Native iOS and Android performance. Build scalable cross-platform apps with fluid 60fps animations.</p>
            
            {/* Visual */}
            <div className="absolute -bottom-10 -right-10 w-96 h-64 bg-brand-surface border border-white/10 rounded-2xl rotate-[-5deg] p-4 flex gap-4 group-hover:rotate-0 transition-transform duration-500">
              <div className="w-1/2 h-full rounded-xl bg-slate-900 border border-white/5 flex flex-col p-3">
                <div className="w-full h-8 bg-white/5 rounded-lg mb-2"></div>
                <div className="flex-1 rounded-lg bg-gradient-to-b from-brand-primary/20 to-transparent"></div>
              </div>
              <div className="w-1/2 h-full rounded-xl bg-slate-900 border border-white/5 flex flex-col p-3 mt-8">
                 <div className="flex gap-2 mb-2">
                   <div className="w-8 h-8 rounded-full bg-white/5"></div>
                   <div className="flex-1 h-8 rounded-lg bg-white/5"></div>
                 </div>
                 <div className="flex-1 rounded-lg bg-gradient-to-b from-brand-accent/20 to-transparent"></div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Card B: Backend Engine */}
        <motion.div 
          whileHover={{ y: -5 }}
          className="glass-panel rounded-3xl p-8 relative overflow-hidden group glow-border"
        >
          <div className="relative z-10 flex flex-col h-full">
            <div className="flex items-center justify-between mb-4">
              <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400">
                <TerminalIcon className="w-6 h-6" />
              </div>
              <div className="flex items-center gap-2 px-2 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-medium">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span> Live
              </div>
            </div>
            <h3 className="text-xl font-semibold mb-2">Backend Engine</h3>
            
            {/* Terminal Visual */}
            <div className="mt-4 flex-1 rounded-xl bg-[#0d1117] border border-white/10 p-3 font-mono text-[10px] text-emerald-400 overflow-hidden relative">
               <div className="absolute top-0 left-0 w-full h-8 bg-gradient-to-b from-[#0d1117] to-transparent z-10"></div>
               <motion.div 
                 animate={{ y: [-100, 0] }}
                 transition={{ repeat: Infinity, duration: 10, ease: "linear" }}
                 className="flex flex-col gap-1 opacity-70"
               >
                 {Array.from({length: 15}).map((_, i) => (
                   <div key={i} className="whitespace-nowrap">
                     <span className="text-slate-500">[2026-09-03]</span> POST /api/v1/data 200 OK - {Math.floor(Math.random() * 50 + 10)}ms
                   </div>
                 ))}
               </motion.div>
            </div>
          </div>
        </motion.div>

        {/* Card C: Cloud Infrastructure */}
        <motion.div 
          whileHover={{ y: -5 }}
          className="glass-panel rounded-3xl p-8 relative overflow-hidden group glow-border"
        >
          <div className="relative z-10 flex flex-col h-full">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 rounded-lg bg-purple-500/10 text-purple-400">
                <Cloud className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-semibold">Cloud Scale</h3>
            </div>
            
            {/* Visual */}
            <div className="flex-1 mt-4 relative flex items-center justify-center">
               <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 20, ease: "linear" }} className="relative w-32 h-32">
                 <div className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-8 rounded-lg bg-brand-surface border border-white/20 flex items-center justify-center"><Database className="w-4 h-4 text-purple-400" /></div>
                 <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-8 rounded-lg bg-brand-surface border border-white/20 flex items-center justify-center"><Server className="w-4 h-4 text-brand-primary" /></div>
                 <div className="absolute left-0 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg bg-brand-surface border border-white/20 flex items-center justify-center"><Server className="w-4 h-4 text-brand-accent" /></div>
                 <div className="absolute right-0 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg bg-brand-surface border border-white/20 flex items-center justify-center"><Server className="w-4 h-4 text-white" /></div>
                 {/* Center node */}
                 <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-xl bg-purple-500/20 border border-purple-500/50 flex items-center justify-center shadow-[0_0_20px_rgba(168,85,247,0.4)]">
                   <Activity className="w-6 h-6 text-purple-400" />
                 </div>
               </motion.div>
            </div>
          </div>
        </motion.div>

        {/* Card D: Web Engineering */}
        <motion.div 
          whileHover={{ y: -5 }}
          className="md:col-span-2 glass-panel rounded-3xl p-8 relative overflow-hidden group glow-border"
        >
          <div className="absolute top-0 left-0 w-64 h-64 bg-brand-accent/10 rounded-full blur-3xl pointer-events-none" />
          
          <div className="relative z-10 flex flex-col h-full w-1/2">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400">
                <Layout className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-semibold">Web Engineering</h3>
            </div>
            <p className="text-slate-400 mb-auto">Blazing fast SEO-optimized React applications with complex dashboard architectures and state management.</p>
          </div>
          
          {/* Visual Dashboard */}
          <div className="absolute -right-10 top-10 w-[450px] h-[300px] bg-brand-bg border border-white/10 rounded-tl-xl p-4 shadow-2xl group-hover:-translate-x-4 group-hover:-translate-y-4 transition-transform duration-500">
            <div className="flex gap-2 mb-4">
              <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500/50"></div>
              <div className="w-3 h-3 rounded-full bg-green-500/50"></div>
            </div>
            <div className="grid grid-cols-3 gap-4 h-full">
              <div className="col-span-1 space-y-4">
                <div className="h-8 bg-white/5 rounded-md"></div>
                <div className="h-8 bg-white/5 rounded-md"></div>
                <div className="h-8 bg-brand-primary/20 rounded-md border border-brand-primary/50"></div>
                <div className="h-8 bg-white/5 rounded-md"></div>
              </div>
              <div className="col-span-2 space-y-4">
                <div className="flex gap-4">
                  <div className="flex-1 h-20 bg-white/5 rounded-xl border border-white/5 flex flex-col justify-end p-2"><div className="w-full h-1/2 bg-brand-accent/20 rounded"></div></div>
                  <div className="flex-1 h-20 bg-white/5 rounded-xl border border-white/5 flex flex-col justify-end p-2"><div className="w-full h-3/4 bg-brand-primary/20 rounded"></div></div>
                </div>
                <div className="h-32 bg-white/5 rounded-xl border border-white/5"></div>
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </div>
  );
};

export default BentoGrid;
