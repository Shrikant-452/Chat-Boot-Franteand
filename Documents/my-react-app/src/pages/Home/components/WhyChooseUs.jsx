import React from 'react';
import { motion } from 'framer-motion';
import { Terminal, Database, Rocket } from 'lucide-react';

const WhyChooseUs = () => {
  const benefits = [
    {
      num: "01",
      title: "Native Mobile Precision",
      desc: "Swift & Kotlin architectures",
      icon: <Terminal className="w-5 h-5 text-brand-primary" />,
      color: "bg-blue-100"
    },
    {
      num: "02",
      title: "Resilient Cloud & Databases",
      desc: "PostgreSQL, distributed caching, auto-scaling",
      icon: <Database className="w-5 h-5 text-brand-accent" />,
      color: "bg-cyan-100"
    },
    {
      num: "03",
      title: "End-to-End Execution",
      desc: "From Figma design to CI/CD production pipelines",
      icon: <Rocket className="w-5 h-5 text-emerald-500" />,
      color: "bg-emerald-100"
    }
  ];

  return (
    <div className="py-24 bg-brand-bg relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        
        {/* Left Column: Visual Card */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          {/* Architectural Curvature Frame */}
          <div className="relative w-full aspect-square max-w-md mx-auto bg-slate-50 rounded-tl-[100px] rounded-br-[100px] rounded-tr-3xl rounded-bl-3xl border border-slate-200/80 shadow-2xl p-8 flex flex-col justify-center">
            
            {/* Terminal Window */}
            <div className="w-full bg-slate-900 rounded-2xl overflow-hidden shadow-2xl border border-slate-700/50 transform -rotate-2 hover:rotate-0 transition-transform duration-500">
              {/* Header */}
              <div className="h-10 bg-slate-800/80 flex items-center px-4 border-b border-slate-700/50">
                <div className="flex gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-400"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-yellow-400"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-400"></div>
                </div>
              </div>
              {/* Body */}
              <div className="p-4 font-mono text-[11px] sm:text-xs text-slate-300 leading-relaxed overflow-hidden h-64 relative">
                <motion.div
                  animate={{ y: [0, -100] }}
                  transition={{ repeat: Infinity, duration: 15, ease: "linear" }}
                  className="space-y-1 opacity-80"
                >
                  <p><span className="text-emerald-400">➜</span> <span className="text-brand-accent">~</span> deploying architecture...</p>
                  <p className="text-slate-500">[1/3] Compiling Swift binaries... DONE</p>
                  <p className="text-slate-500">[2/3] Provisioning RDS Postgres... DONE</p>
                  <p className="text-slate-500">[3/3] Warming Redis Cache... DONE</p>
                  <p><span className="text-brand-primary">Info</span> Server cluster active at region us-east-1.</p>
                  <br/>
                  <p><span className="text-emerald-400">➜</span> <span className="text-brand-accent">~</span> running integration tests...</p>
                  <p className="text-slate-500">✓ API latency &lt; 40ms</p>
                  <p className="text-slate-500">✓ 0 downtime deployment verified</p>
                  <p className="text-emerald-400 font-bold">SYSTEM ONLINE.</p>
                </motion.div>
                <div className="absolute bottom-0 left-0 w-full h-12 bg-gradient-to-t from-slate-900 to-transparent"></div>
              </div>
            </div>
            
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-brand-accent/10 rounded-full blur-2xl pointer-events-none" />
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-brand-primary/10 rounded-full blur-2xl pointer-events-none" />
          </div>
        </motion.div>

        {/* Right Column: Benefits */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-sm font-bold tracking-widest text-brand-primary uppercase mb-3">Why Choose Our Engineering</h2>
          <h3 className="text-3xl md:text-5xl font-bold text-slate-900 mb-12 leading-tight">
            We Build Software That <br/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-brand-accent">Scales Elegantly.</span>
          </h3>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: { staggerChildren: 0.2 }
              }
            }}
            className="space-y-8"
          >
            {benefits.map((benefit, index) => (
              <motion.div 
                key={index}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100 } }
                }}
                className="flex items-start gap-6 group"
              >
                <div className="flex-shrink-0 mt-1">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${benefit.color} border border-white shadow-sm transition-transform group-hover:scale-110`}>
                    {benefit.icon}
                  </div>
                </div>
                <div>
                  <div className="flex items-center gap-3 mb-1">
                    <span className="text-xs font-bold text-slate-400 font-mono">{benefit.num}</span>
                    <h4 className="text-xl font-semibold text-slate-900">{benefit.title}</h4>
                  </div>
                  <p className="text-slate-600 pl-8">{benefit.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

      </div>
    </div>
  );
};

export default WhyChooseUs;
