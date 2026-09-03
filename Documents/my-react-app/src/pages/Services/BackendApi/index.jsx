import React from 'react';
import { motion } from 'framer-motion';
import { Terminal, Database, Server, Lock, ArrowRight, Activity, Network, KeyRound } from 'lucide-react';
import { Link } from 'react-router-dom';

const BackendApi = () => {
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
    { icon: <Activity className="w-6 h-6" />, title: "High Concurrency", desc: "Architecture designed to handle millions of simultaneous websocket connections and requests." },
    { icon: <KeyRound className="w-6 h-6" />, title: "Enterprise Security", desc: "End-to-end encryption, OAuth2 SSO, JWT implementation, and stringent rate limiting." },
    { icon: <Network className="w-6 h-6" />, title: "Microservices", desc: "Decoupled domain-driven design allowing independent scaling of critical business logic." },
    { icon: <Server className="w-6 h-6" />, title: "Zero-Downtime CI/CD", desc: "Automated testing and Blue/Green deployment pipelines via Docker and Kubernetes." }
  ];

  const process = [
    { step: "01", title: "System Architecture", desc: "Mapping out data flow, selecting optimal tech stacks, and designing robust microservices." },
    { step: "02", title: "Database Schema", desc: "Structuring relational (PostgreSQL) or NoSQL (MongoDB/Redis) databases for maximum read/write speed." },
    { step: "03", title: "API Engineering", desc: "Building strictly typed GraphQL or RESTful endpoints with comprehensive Swagger documentation." },
    { step: "04", title: "Stress Testing", desc: "Simulating high-traffic loads to identify bottlenecks and optimize query execution plans." }
  ];

  return (
    <div className="pt-32 pb-32 min-h-screen bg-white text-slate-900 relative overflow-hidden">
      
      {/* Background Ambience */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-brand-primary/5 rounded-full blur-[150px]" />
        <div className="absolute top-[40%] left-[-10%] w-[500px] h-[500px] bg-indigo-500/5 rounded-full blur-[120px]" />
        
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
              <Terminal className="w-4 h-4 text-brand-primary" />
              <span className="text-xs font-bold tracking-widest text-slate-700 uppercase">Backend & API Architecture</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8 leading-tight">
              The Engine <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-indigo-600">Powering Scale.</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-600 mb-10 max-w-xl leading-relaxed">
              We architect secure, high-concurrency backend systems and APIs capable of processing millions of data points with zero latency.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/book-call" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="px-8 py-4 bg-slate-900 text-white font-bold rounded-xl hover:bg-brand-primary transition-colors shadow-lg shadow-slate-900/20 flex items-center gap-2">
                Discuss Architecture <ArrowRight className="w-5 h-5" />
              </Link>
              <Link to="/portfolio" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="px-8 py-4 bg-white text-slate-900 font-bold rounded-xl border border-slate-200 hover:border-brand-primary hover:text-brand-primary transition-colors">
                View Tech Stack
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
            <div className="absolute inset-0 bg-gradient-to-tr from-brand-primary/20 to-indigo-500/20 blur-[100px] -z-10 rounded-full" />
            
            <div className="col-span-2 bg-slate-900 border border-slate-800 rounded-[2rem] p-8 text-white relative overflow-hidden shadow-2xl">
              <div className="absolute top-0 right-0 w-32 h-32 bg-green-500/20 rounded-full blur-3xl" />
              <div className="flex items-center gap-4 mb-4">
                 <div className="w-12 h-12 bg-slate-800 rounded-xl flex items-center justify-center border border-slate-700 text-green-400 font-bold">
                   Node
                 </div>
                 <h3 className="text-3xl font-bold">Node.js & Python</h3>
              </div>
              <p className="text-slate-400 text-sm mb-6 max-w-sm">Enterprise-grade server logic built with Express, NestJS, and FastAPI for unparalleled I/O performance.</p>
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 bg-white/10 rounded-lg text-xs font-semibold">TypeScript</span>
                <span className="px-3 py-1 bg-white/10 rounded-lg text-xs font-semibold">NestJS</span>
                <span className="px-3 py-1 bg-white/10 rounded-lg text-xs font-semibold">FastAPI</span>
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-pink-50 to-rose-50 border border-slate-200 rounded-[2rem] p-6 shadow-xl">
              <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center mb-4 text-pink-600 shadow-sm">
                <Network className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-slate-900">GraphQL & REST</h4>
              <p className="text-xs text-slate-600 mt-2">Strongly-typed, ultra-efficient data fetching.</p>
            </div>
            
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 border border-slate-200 rounded-[2rem] p-6 shadow-xl">
              <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center mb-4 text-blue-600 shadow-sm">
                <Database className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-slate-900">PostgreSQL & Redis</h4>
              <p className="text-xs text-slate-600 mt-2">Relational integrity paired with in-memory caching.</p>
            </div>

            <div className="col-span-2 bg-gradient-to-br from-indigo-50 to-blue-50 border border-slate-200 rounded-[2rem] p-8 relative overflow-hidden shadow-xl">
              <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-3xl" />
              <h3 className="text-2xl font-bold text-slate-900 mb-2">Cloud Infrastructure</h3>
              <p className="text-slate-600 text-sm mb-6 max-w-xs">We containerize and deploy globally using Docker, Kubernetes, and AWS architecture.</p>
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 bg-white border border-slate-200 text-indigo-700 rounded-lg text-xs font-semibold">Docker</span>
                <span className="px-3 py-1 bg-white border border-slate-200 text-indigo-700 rounded-lg text-xs font-semibold">AWS</span>
                <span className="px-3 py-1 bg-white border border-slate-200 text-indigo-700 rounded-lg text-xs font-semibold">K8s</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Features Section */}
        <div className="mb-32">
          <div className="text-center mb-16 max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6">Engineered for Reliability</h2>
            <p className="text-slate-600 text-lg">We architect platforms that don't just process data, but secure it, scale it, and deliver it instantly.</p>
          </div>
          
          <motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feat, idx) => (
              <motion.div key={idx} variants={itemVariants} className="bg-slate-50 rounded-3xl p-8 border border-slate-100 hover:border-brand-primary/30 transition-colors group">
                <div className="w-12 h-12 rounded-xl bg-white border border-slate-200 text-brand-primary flex items-center justify-center mb-6 shadow-sm group-hover:bg-brand-primary group-hover:text-white transition-colors">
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
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-indigo-500/10 rounded-full blur-[100px]" />
          
          <div className="relative z-10">
            <h2 className="text-3xl md:text-5xl font-bold mb-16 text-center">Our Backend Engineering Process</h2>
            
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

export default BackendApi;
