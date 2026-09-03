import React from 'react';
import { motion } from 'framer-motion';
import { Cloud, Server, Shield, ArrowRight, GitBranch, Gauge, Blocks, Activity } from 'lucide-react';
import { Link } from 'react-router-dom';

const CloudOperations = () => {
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
    { icon: <Gauge className="w-6 h-6" />, title: "Auto-Scaling", desc: "Elastic compute clusters that automatically scale horizontally based on real-time traffic spikes." },
    { icon: <Blocks className="w-6 h-6" />, title: "Containerization", desc: "Docker and Kubernetes orchestration ensuring identical environments from dev to production." },
    { icon: <Shield className="w-6 h-6" />, title: "Zero-Trust Security", desc: "VPC isolation, IAM policies, and continuous vulnerability scanning at the edge." },
    { icon: <Activity className="w-6 h-6" />, title: "99.99% Uptime", desc: "Multi-zone redundancies and automated failovers for mission-critical reliability." }
  ];

  const process = [
    { step: "01", title: "Infrastructure Audit", desc: "Analyzing current deployments for cost inefficiencies, security vulnerabilities, and bottlenecks." },
    { step: "02", title: "Infrastructure as Code", desc: "Writing declarative Terraform configurations to version-control your entire cloud environment." },
    { step: "03", title: "CI/CD Automation", desc: "Building robust GitHub Actions or Jenkins pipelines for automated testing and deployment." },
    { step: "04", title: "SRE & Monitoring", desc: "Setting up Datadog or Prometheus for 24/7 telemetry, alerting, and incident response." }
  ];

  return (
    <div className="pt-32 pb-32 min-h-screen bg-white text-slate-900 relative overflow-hidden">
      
      {/* Background Ambience */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-sky-500/5 rounded-full blur-[150px]" />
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
              <Cloud className="w-4 h-4 text-sky-600" />
              <span className="text-xs font-bold tracking-widest text-slate-700 uppercase">DevOps & Cloud Ops</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8 leading-tight">
              Scale Without <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-500 to-purple-600">Limits.</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-600 mb-10 max-w-xl leading-relaxed">
              We engineer elastic, self-healing cloud infrastructure and CI/CD pipelines that guarantee 99.99% uptime for global enterprises.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/book-call" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="px-8 py-4 bg-slate-900 text-white font-bold rounded-xl hover:bg-sky-600 transition-colors shadow-lg shadow-slate-900/20 flex items-center gap-2">
                Audit Your Infrastructure <ArrowRight className="w-5 h-5" />
              </Link>
              <Link to="/portfolio" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="px-8 py-4 bg-white text-slate-900 font-bold rounded-xl border border-slate-200 hover:border-sky-600 hover:text-sky-600 transition-colors">
                View DevOps Cases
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
            <div className="absolute inset-0 bg-gradient-to-tr from-sky-400/20 to-purple-500/20 blur-[100px] -z-10 rounded-full" />
            
            <div className="col-span-2 bg-slate-900 rounded-[2rem] p-8 text-white relative overflow-hidden shadow-2xl border border-slate-800">
              <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/20 rounded-full blur-3xl" />
              <div className="flex items-center gap-4 mb-4">
                 <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center border border-slate-700 text-orange-500 shadow-sm font-bold text-xl">
                   a
                 </div>
                 <h3 className="text-3xl font-bold">AWS & GCP</h3>
              </div>
              <p className="text-slate-400 text-sm mb-6 max-w-sm">Architecting highly available, multi-region deployments on the world's most powerful cloud providers.</p>
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 bg-white/10 rounded-lg text-xs font-semibold">EC2/EKS</span>
                <span className="px-3 py-1 bg-white/10 rounded-lg text-xs font-semibold">Cloud Run</span>
                <span className="px-3 py-1 bg-white/10 rounded-lg text-xs font-semibold">S3/CloudFront</span>
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-blue-50 to-sky-50 border border-slate-200 rounded-[2rem] p-6 shadow-xl">
              <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center mb-4 text-blue-600 shadow-sm">
                <Blocks className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-slate-900">Kubernetes</h4>
              <p className="text-xs text-slate-600 mt-2">Container orchestration for resilient, self-healing apps.</p>
            </div>
            
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 border border-slate-200 rounded-[2rem] p-6 shadow-xl">
              <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center mb-4 text-purple-600 shadow-sm">
                <Server className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-slate-900">Terraform</h4>
              <p className="text-xs text-slate-600 mt-2">Declarative Infrastructure as Code (IaC).</p>
            </div>
            
            <div className="col-span-2 bg-gradient-to-br from-slate-50 to-slate-100 border border-slate-200 rounded-[2rem] p-8 relative overflow-hidden shadow-xl">
              <div className="absolute top-0 right-0 w-32 h-32 bg-slate-400/10 rounded-full blur-3xl" />
              <div className="flex items-center gap-4 mb-4">
                 <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center border border-slate-200 text-slate-700 shadow-sm">
                   <GitBranch className="w-5 h-5" />
                 </div>
                 <h3 className="text-2xl font-bold text-slate-900">CI/CD Automation</h3>
              </div>
              <p className="text-slate-600 text-sm mb-6 max-w-xs">Zero-downtime deployment pipelines powered by GitHub Actions, GitLab CI, and Jenkins.</p>
            </div>
          </motion.div>
        </div>

        {/* Features Section */}
        <div className="mb-32">
          <div className="text-center mb-16 max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6">DevOps Excellence</h2>
            <p className="text-slate-600 text-lg">We transform manual server provisioning into automated, version-controlled, and highly secure infrastructure operations.</p>
          </div>
          
          <motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feat, idx) => (
              <motion.div key={idx} variants={itemVariants} className="bg-slate-50 rounded-3xl p-8 border border-slate-100 hover:border-sky-500/30 transition-colors group">
                <div className="w-12 h-12 rounded-xl bg-white border border-slate-200 text-sky-600 flex items-center justify-center mb-6 shadow-sm group-hover:bg-sky-600 group-hover:text-white transition-colors">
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
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-sky-500/10 rounded-full blur-[100px]" />
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-[100px]" />
          
          <div className="relative z-10">
            <h2 className="text-3xl md:text-5xl font-bold mb-16 text-center">Our Cloud Operations Process</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {process.map((step, idx) => (
                <div key={idx} className="relative">
                  <div className="text-6xl font-extrabold text-white/5 mb-4">{step.step}</div>
                  <h3 className="text-xl font-bold mb-3 flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-sky-500" />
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

export default CloudOperations;
