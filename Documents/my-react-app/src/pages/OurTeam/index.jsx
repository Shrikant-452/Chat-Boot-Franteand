import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Briefcase, MessageCircle, ArrowRight } from 'lucide-react';

const OurTeam = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40, scale: 0.95 },
    visible: { 
      opacity: 1, 
      y: 0,
      scale: 1,
      transition: { type: "spring", stiffness: 100, damping: 20 }
    }
  };

  const teamMembers = [
    {
      name: "Alex Mercer",
      role: "Lead Architect",
      bio: "Former Staff Engineer at Stripe. Obsessed with high-throughput microservices and distributed systems.",
      image: "https://images.unsplash.com/photo-1556157382-97eda2d62296?auto=format&fit=crop&q=80&w=600&h=800",
      socials: { github: "#", linkedin: "#", twitter: "#" }
    },
    {
      name: "Sarah Chen",
      role: "Head of Frontend",
      bio: "React core contributor. Specializes in 60fps animations and complex, state-heavy web applications.",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=600&h=800",
      socials: { github: "#", linkedin: "#" }
    },
    {
      name: "David Kim",
      role: "Principal Cloud",
      bio: "AWS Certified Solutions Architect. Designs auto-scaling infrastructure that never goes down.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=600&h=800",
      socials: { github: "#", linkedin: "#", twitter: "#" }
    },
    {
      name: "Elena Rodriguez",
      role: "Mobile Tech Lead",
      bio: "Builds native iOS and Android apps that feel incredible to use. Expert in Swift and Kotlin.",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=600&h=800",
      socials: { linkedin: "#", twitter: "#" }
    },
    {
      name: "James Wilson",
      role: "Security Architect",
      bio: "Secures enterprise data with zero-trust architecture. Conducts regular penetration testing.",
      image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=600&h=800",
      socials: { github: "#", linkedin: "#" }
    },
    {
      name: "Maya Patel",
      role: "Lead UX Designer",
      bio: "Translates complex business requirements into intuitive, pixel-perfect user interfaces.",
      image: "https://images.unsplash.com/photo-1598550874175-4d0ef436c909?auto=format&fit=crop&q=80&w=600&h=800",
      socials: { linkedin: "#", twitter: "#" }
    }
  ];

  return (
    <div className="pt-32 pb-24 min-h-screen bg-brand-bg relative overflow-hidden">
      
      {/* Animated Background Ornaments */}
      <motion.div 
        animate={{ 
          rotate: [0, 360],
          scale: [1, 1.1, 1]
        }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        className="absolute top-0 right-0 w-[800px] h-[800px] bg-gradient-to-bl from-brand-primary/10 to-transparent rounded-full blur-[120px] pointer-events-none -z-10 translate-x-1/3 -translate-y-1/3" 
      />
      <motion.div 
        animate={{ 
          rotate: [360, 0],
          scale: [1, 1.2, 1]
        }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gradient-to-tr from-brand-accent/10 to-transparent rounded-full blur-[100px] pointer-events-none -z-10 -translate-x-1/3 translate-y-1/3" 
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header Section */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center max-w-4xl mx-auto mb-24"
        >
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="inline-flex items-center gap-2 mb-6 px-5 py-2 rounded-full bg-slate-900 border border-slate-800 shadow-xl"
          >
            <span className="w-2 h-2 rounded-full bg-brand-accent animate-pulse" />
            <span className="text-xs font-bold tracking-widest text-white uppercase">
              Elite Engineering
            </span>
          </motion.div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8 leading-tight text-slate-900">
            The Architects <br/>
            <span className="relative inline-block">
              <span className="relative z-10 text-transparent bg-clip-text bg-gradient-to-r from-brand-primary via-brand-accent to-brand-primary bg-[length:200%_auto] animate-gradient">
                Behind The Code
              </span>
              <div className="absolute -bottom-2 left-0 right-0 h-4 bg-brand-accent/20 -z-0 blur-sm rounded-full" />
            </span>
          </h1>
          <p className="text-lg md:text-2xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Meet the senior architects, designers, and engineers building the next generation of digital products.
          </p>
        </motion.div>

        {/* Cinematic Team Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mb-32"
        >
          {teamMembers.map((member, index) => (
            <motion.div 
              key={index}
              variants={itemVariants}
              className="group relative bg-white rounded-[2.5rem] shadow-lg shadow-slate-200/50 hover:shadow-2xl hover:shadow-brand-primary/20 transition-all duration-500 overflow-hidden border border-slate-100"
            >
              {/* Image Container with Cinematic Overlay */}
              <div className="h-[380px] w-full relative overflow-hidden">
                <img 
                  src={member.image} 
                  alt={member.name}
                  className="w-full h-full object-cover object-top filter grayscale-[30%] group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700 ease-in-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500" />
                
                {/* Floating Name/Role */}
                <div className="absolute bottom-6 left-6 right-6 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                  <h3 className="text-3xl font-bold text-white mb-1 drop-shadow-md">{member.name}</h3>
                  <p className="text-sm font-semibold tracking-widest text-brand-accent uppercase drop-shadow-sm">{member.role}</p>
                </div>
              </div>
              
              {/* Bio & Socials Content */}
              <div className="p-8 bg-white relative">
                <p className="text-slate-600 text-[15px] leading-relaxed mb-6 h-16">
                  {member.bio}
                </p>
                
                <div className="flex items-center gap-3">
                  {member.socials.github && (
                    <a href={member.socials.github} className="p-3 rounded-xl bg-slate-50 text-slate-400 hover:bg-slate-900 hover:text-white transition-all duration-300 shadow-sm hover:shadow-md group/icon">
                      <Code2 className="w-5 h-5 group-hover/icon:scale-110 transition-transform" />
                    </a>
                  )}
                  {member.socials.linkedin && (
                    <a href={member.socials.linkedin} className="p-3 rounded-xl bg-slate-50 text-slate-400 hover:bg-[#0A66C2] hover:text-white transition-all duration-300 shadow-sm hover:shadow-md group/icon">
                      <Briefcase className="w-5 h-5 group-hover/icon:scale-110 transition-transform" />
                    </a>
                  )}
                  {member.socials.twitter && (
                    <a href={member.socials.twitter} className="p-3 rounded-xl bg-slate-50 text-slate-400 hover:bg-sky-500 hover:text-white transition-all duration-300 shadow-sm hover:shadow-md group/icon">
                      <MessageCircle className="w-5 h-5 group-hover/icon:scale-110 transition-transform" />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Premium Join Us CTA */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative rounded-[3rem] p-12 md:p-24 text-center overflow-hidden isolate shadow-2xl border border-slate-800"
        >
          {/* Animated Background */}
          <div className="absolute inset-0 bg-slate-900 -z-20" />
          <div className="absolute inset-0 bg-[url('/noise.png')] opacity-20 mix-blend-overlay pointer-events-none -z-10" />
          <motion.div 
            animate={{ rotate: 360 }} 
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute -top-[50%] -left-[50%] w-[200%] h-[200%] bg-[conic-gradient(from_90deg_at_50%_50%,#0f172a_0%,#3b82f6_50%,#0f172a_100%)] opacity-20 -z-10" 
          />
          <div className="absolute inset-1 bg-slate-900 rounded-[2.8rem] -z-10" />
          
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 drop-shadow-lg">Think you have what it takes?</h2>
          <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed">
            We are always looking for elite engineering talent. If you breathe code and love solving impossible problems, we want to talk.
          </p>
          <button className="group bg-white hover:bg-brand-primary text-slate-900 hover:text-white font-bold px-10 py-5 rounded-2xl shadow-xl transition-all duration-300 active:scale-95 hover:-translate-y-1 text-lg flex items-center justify-center gap-3 mx-auto">
            <span>View Open Roles</span> 
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </motion.div>

      </div>
    </div>
  );
};

export default OurTeam;
