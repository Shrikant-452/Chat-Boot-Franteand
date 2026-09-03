import React from 'react';
import { motion } from 'framer-motion';
import { Server, ShieldCheck, Zap, Database, Cloud, Code2, Layers, Cpu, CheckCircle2, Lock, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Architecture = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { type: "spring", stiffness: 100, damping: 20 }
    }
  };

  const techStack = [
    {
      id: "frontend",
      title: "Frontend Layer",
      icon: <Code2 className="w-8 h-8 text-blue-500" />,
      desc: "Lightning-fast, reactive user interfaces engineered for 60fps performance across all devices.",
      techs: ["React Native", "Next.js", "Framer Motion", "Tailwind CSS"]
    },
    {
      id: "backend",
      title: "Backend & API",
      icon: <Server className="w-8 h-8 text-emerald-500" />,
      desc: "Microservices architecture designed to handle millions of requests with ultra-low latency.",
      techs: ["Node.js", "GraphQL", "REST APIs", "Go"]
    },
    {
      id: "cloud",
      title: "Cloud Infrastructure",
      icon: <Cloud className="w-8 h-8 text-purple-500" />,
      desc: "Auto-scaling cloud deployments with 99.99% guaranteed uptime and seamless CI/CD pipelines.",
      techs: ["AWS EC2/S3", "Docker", "Kubernetes", "Vercel"]
    },
    {
      id: "database",
      title: "Data Layer",
      icon: <Database className="w-8 h-8 text-amber-500" />,
      desc: "Distributed databases optimized for read/write heavy enterprise workloads with real-time sync.",
      techs: ["PostgreSQL", "MongoDB", "Redis", "Supabase"]
    }
  ];

  const corePrinciples = [
    {
      title: "Zero-Trust Security",
      icon: <Lock className="w-6 h-6 text-white" />,
      desc: "End-to-end encryption, strict IAM roles, and continuous automated penetration testing protocols."
    },
    {
      title: "Infinite Scalability",
      icon: <Layers className="w-6 h-6 text-white" />,
      desc: "Stateless architecture allowing horizontal scaling to handle sudden massive traffic spikes seamlessly."
    },
    {
      title: "Edge Computing",
      icon: <Zap className="w-6 h-6 text-white" />,
      desc: "Deploying critical logic to the edge network for sub-50ms latency across the globe."
    }
  ];

  return (
    <div className="pt-32 pb-32 min-h-screen bg-brand-bg text-slate-900 relative overflow-hidden">
      
      {/* Premium Light Mode Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-20%] right-[-10%] w-[800px] h-[800px] bg-brand-primary/10 rounded-full blur-[150px]" />
        <div className="absolute bottom-[-20%] left-[-10%] w-[600px] h-[600px] bg-emerald-500/10 rounded-full blur-[120px]" />
        
        {/* Subtle grid pattern */}
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] mix-blend-overlay" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.03)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_10%,transparent_100%)]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Hero Section */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-4xl mx-auto mb-24"
        >
          <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full bg-white border border-slate-200 shadow-sm">
            <Cpu className="w-4 h-4 text-brand-primary animate-pulse" />
            <span className="text-xs font-bold tracking-widest text-slate-700 uppercase">
              System Engineering
            </span>
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8">
            Enterprise-Grade <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary via-indigo-600 to-brand-accent">
              Architecture.
            </span>
          </h1>
          <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
            We don't just write code. We design resilient, high-performance systems capable of serving millions of users with uncompromising security.
          </p>
        </motion.div>

        {/* The Tech Stack Bento Grid */}
        <div className="mb-32">
          <div className="flex items-center justify-between mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900">The Modern Stack</h2>
            <div className="hidden md:flex items-center gap-2 text-sm text-slate-500 font-medium bg-white px-4 py-1.5 rounded-full shadow-sm border border-slate-100">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" /> Systems Operational
            </div>
          </div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {techStack.map((stack) => (
              <motion.div 
                key={stack.id}
                variants={itemVariants}
                className="group bg-white rounded-[2rem] p-8 md:p-10 border border-slate-200 hover:border-brand-primary/30 transition-all duration-500 shadow-lg hover:shadow-2xl hover:shadow-brand-primary/10 relative overflow-hidden"
              >
                {/* Glow effect on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-brand-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="relative z-10 flex flex-col h-full">
                  <div className="w-16 h-16 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition-transform duration-500">
                    {stack.icon}
                  </div>
                  
                  <h3 className="text-2xl font-bold mb-4 text-slate-900">{stack.title}</h3>
                  <p className="text-slate-600 leading-relaxed mb-8 flex-grow">
                    {stack.desc}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mt-auto">
                    {stack.techs.map((tech, idx) => (
                      <span key={idx} className="px-3 py-1.5 bg-slate-50 border border-slate-200 text-slate-600 text-xs font-bold uppercase tracking-wider rounded-lg">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Core Engineering Principles */}
        <div className="mb-32 relative">
          {/* Decorative connector line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-brand-primary/0 via-brand-primary/20 to-brand-primary/0 hidden lg:block -z-10" />

          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-slate-900">Engineering Principles</h2>
            <p className="text-slate-600 text-lg">The foundation of every system we deploy.</p>
          </div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 lg:grid-cols-3 gap-8"
          >
            {corePrinciples.map((principle, index) => (
              <motion.div 
                key={index}
                variants={itemVariants}
                className="bg-white rounded-[2rem] p-8 shadow-lg border border-slate-100 flex flex-col items-center text-center hover:-translate-y-2 transition-transform duration-300"
              >
                <div className="w-16 h-16 rounded-2xl bg-slate-900 flex items-center justify-center mb-6 shadow-md">
                  {principle.icon}
                </div>
                <h3 className="text-xl font-bold mb-4 text-slate-900">{principle.title}</h3>
                <p className="text-slate-600 font-medium leading-relaxed">
                  {principle.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* CTA Section */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-slate-900 rounded-[3rem] p-12 md:p-20 text-center shadow-2xl relative overflow-hidden"
        >
          {/* Decorative background shapes */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-brand-primary/20 rounded-full blur-[100px]" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-600/20 rounded-full blur-[100px]" />

          <div className="relative z-10 max-w-3xl mx-auto">
            <ShieldCheck className="w-16 h-16 text-brand-primary mx-auto mb-8" />
            <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-6 leading-tight">
              Ready to build a system that scales?
            </h2>
            <p className="text-slate-400 text-lg md:text-xl mb-10 leading-relaxed">
              Consult with our lead architects to discuss your technical requirements, security protocols, and cloud infrastructure needs.
            </p>
            <Link 
              to="/book-call" 
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-slate-900 rounded-2xl font-bold hover:bg-slate-100 transition-colors shadow-lg active:scale-95"
            >
              Book an Architecture Call <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </motion.div>

      </div>
    </div>
  );
};

export default Architecture;
