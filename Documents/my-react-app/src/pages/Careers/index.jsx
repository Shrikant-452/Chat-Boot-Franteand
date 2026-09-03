import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Briefcase, Globe, Laptop, Heart, Zap, ArrowRight, ChevronRight, UserPlus, X, UploadCloud, CheckCircle2, Code2, ExternalLink, Loader2 } from 'lucide-react';
import PhoneInput, { isValidPhoneNumber } from 'react-phone-number-input';
import 'react-phone-number-input/style.css';

const Careers = () => {
  const [selectedRole, setSelectedRole] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [applicationId, setApplicationId] = useState(null);

  // Form State
  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', linkedin: '', github: '', message: '', resume: null
  });

  const handleInputChange = (e) => {
    const { name, value, type, files } = e.target;
    if (type === 'file') {
      const file = files[0];
      if (file && file.size > 10 * 1024 * 1024) {
        alert("File size exceeds 10MB limit. Please upload a smaller file.");
        e.target.value = null;
        setFormData(prev => ({ ...prev, [name]: null }));
        return;
      }
      setFormData(prev => ({ ...prev, [name]: file }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleApplyClick = (role) => {
    setSelectedRole(role);
    setIsSuccess(false);
    setFormData({ name: '', email: '', phone: '', linkedin: '', github: '', message: '', resume: null });
  };

  const closeModal = () => {
    if (!isSubmitting) {
      setSelectedRole(null);
      setTimeout(() => setIsSuccess(false), 300);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // 1. Name Validation (min 3 chars)
    if (!formData.name || formData.name.trim().length < 3) {
      alert("Please enter a valid Full Name (minimum 3 characters).");
      return;
    }

    // 2. Email Validation (standard regex)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      alert("Please enter a valid Email Address.");
      return;
    }

    // 3. Phone Validation (required, valid for selected country)
    if (!formData.phone || !isValidPhoneNumber(formData.phone)) {
      alert("Please enter a valid Phone Number for your selected country.");
      return;
    }

    // 4. Resume Validation
    if (!formData.resume) {
      alert("Please upload your Resume / CV before submitting.");
      return;
    }

    setIsSubmitting(true);
    
    // Simulate API Call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Generate a dummy Application ID (e.g. CK-839210)
    setApplicationId(`CK-${Math.floor(100000 + Math.random() * 900000)}`);
    setIsSubmitting(false);
    setIsSuccess(true);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100, damping: 20 } }
  };

  const perks = [
    { title: "Remote First", icon: <Globe className="w-6 h-6 text-brand-primary" />, desc: "Work from anywhere in the world. We care about the output, not the location." },
    { title: "Top-Tier Gear", icon: <Laptop className="w-6 h-6 text-brand-primary" />, desc: "M3 MacBook Pros, 4K monitors, and an ergonomic home office stipend." },
    { title: "Unlimited PTO", icon: <Heart className="w-6 h-6 text-brand-primary" />, desc: "Take the time you need to recharge. We mandate a minimum of 20 days off." },
    { title: "Continuous Learning", icon: <Zap className="w-6 h-6 text-brand-primary" />, desc: "Generous annual budget for courses, conferences, and books." }
  ];

  const openRoles = [
    { id: "role-1", title: "Senior React Native Engineer", team: "Mobile Engineering", location: "Remote (Global)", type: "Part-Time", isHot: true },
    { id: "role-2", title: "Lead UI/UX Designer", team: "Product Design", location: "Remote (Global)", type: "Part-Time", isHot: false },
    { id: "role-3", title: "Backend Architect (Node.js/Go)", team: "Infrastructure", location: "Remote (Global)", type: "Part-Time", isHot: true },
    { id: "role-4", title: "Growth Product Manager", team: "Product", location: "Remote (Global)", type: "Part-Time", isHot: false }
  ];

  return (
    <div className="pt-32 pb-32 min-h-screen bg-brand-bg text-slate-900 relative overflow-hidden">
      
      {/* Background Ambience */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-brand-primary/10 rounded-full blur-[150px]" />
        <div className="absolute top-[40%] left-[-10%] w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-[120px]" />
        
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
            <UserPlus className="w-4 h-4 text-brand-primary" />
            <span className="text-xs font-bold tracking-widest text-slate-700 uppercase">Join The Kingdom</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8">
            Build the Future of <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary via-indigo-600 to-brand-accent">
              Digital Products.
            </span>
          </h1>
          <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
            We are looking for elite engineers, visionary designers, and product leaders to help us build the next generation of scalable applications.
          </p>
        </motion.div>

        {/* Perks Grid */}
        <div className="mb-32">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Why Work With Us?</h2>
            <p className="text-slate-600 text-lg">We invest heavily in our team so they can focus on doing their best work.</p>
          </div>

          <motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {perks.map((perk, index) => (
              <motion.div key={index} variants={itemVariants} className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm hover:shadow-xl transition-shadow duration-300 flex flex-col items-start">
                <div className="w-14 h-14 rounded-2xl bg-slate-50 flex items-center justify-center mb-6 border border-slate-100">
                  {perk.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{perk.title}</h3>
                <p className="text-slate-600 leading-relaxed text-sm">{perk.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Open Roles Section */}
        <div className="max-w-4xl mx-auto mb-32 relative">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">Open Positions</h2>
              <p className="text-slate-600">Find your next career defining role.</p>
            </div>
            <div className="px-4 py-2 bg-slate-100 text-slate-600 text-sm font-semibold rounded-full w-fit">
              {openRoles.length} Roles Available
            </div>
          </div>

          <motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {openRoles.map((role) => (
              <motion.div 
                key={role.id}
                variants={itemVariants}
                className="group bg-white rounded-3xl p-8 border border-slate-200 hover:border-brand-primary shadow-sm hover:shadow-xl hover:shadow-brand-primary/10 transition-all duration-300 relative flex flex-col justify-between cursor-pointer"
                onClick={() => handleApplyClick(role)}
              >
                <div>
                  <div className="flex justify-between items-start mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-brand-primary/10 flex items-center justify-center text-brand-primary group-hover:scale-110 transition-transform duration-300">
                      <Briefcase className="w-5 h-5" />
                    </div>
                    {role.isHot && <span className="px-3 py-1 bg-red-100 text-red-600 text-[10px] font-bold uppercase tracking-wider rounded-full">Hot Role</span>}
                  </div>
                  
                  <h3 className="text-2xl font-bold text-slate-900 mb-4 group-hover:text-brand-primary transition-colors leading-tight">
                    {role.title}
                  </h3>
                  
                  <div className="space-y-3 mb-8">
                    <div className="flex items-center gap-3 text-slate-600 text-sm font-medium">
                      <div className="w-6 h-6 rounded-full bg-slate-50 flex items-center justify-center">
                        <UserPlus className="w-3.5 h-3.5 text-slate-400" />
                      </div>
                      {role.team}
                    </div>
                    <div className="flex items-center gap-3 text-slate-600 text-sm font-medium">
                      <div className="w-6 h-6 rounded-full bg-slate-50 flex items-center justify-center">
                        <Globe className="w-3.5 h-3.5 text-slate-400" />
                      </div>
                      {role.location}
                    </div>
                    <div className="flex items-center gap-3 text-slate-600 text-sm font-medium">
                      <div className="w-6 h-6 rounded-full bg-slate-50 flex items-center justify-center">
                        <Zap className="w-3.5 h-3.5 text-slate-400" />
                      </div>
                      <span className="text-brand-primary">{role.type}</span>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center justify-between pt-6 border-t border-slate-100 mt-auto">
                  <span className="text-sm font-bold text-slate-900 group-hover:text-brand-primary transition-colors">Apply for this role</span>
                  <div className="w-10 h-10 rounded-full bg-slate-50 group-hover:bg-brand-primary text-slate-400 group-hover:text-white flex items-center justify-center transition-colors shadow-sm">
                    <ArrowRight className="w-5 h-5 -rotate-45 group-hover:rotate-0 transition-transform duration-300" />
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

      </div>

      {/* Shared Element Modal Overlay for Application Form */}
      <AnimatePresence>
        {selectedRole && (
          <>
            {/* Blurred Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-40"
              onClick={closeModal}
            />
            
            {/* Modal Sheet */}
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 pointer-events-none">
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                transition={{ type: "spring", stiffness: 350, damping: 25 }}
                className="bg-white w-full max-w-2xl max-h-[90vh] rounded-[2rem] overflow-hidden flex flex-col pointer-events-auto relative shadow-2xl"
              >
                
                {/* Header */}
                <div className="shrink-0 px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-white z-20">
                  <div>
                    <h3 className="font-bold text-lg text-slate-900">Application Form</h3>
                    <p className="text-sm text-slate-500">{selectedRole.title}</p>
                  </div>
                  <button 
                    onClick={closeModal}
                    disabled={isSubmitting}
                    className="w-10 h-10 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center transition-colors disabled:opacity-50"
                  >
                    <X className="w-5 h-5 text-slate-600" />
                  </button>
                </div>

                {/* Scrollable Content */}
                <div className="overflow-y-auto w-full p-6 md:p-8 bg-slate-50">
                  
                  {isSuccess ? (
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="flex flex-col items-center justify-center text-center py-8"
                    >
                      <div className="w-20 h-20 rounded-full bg-emerald-100 text-emerald-500 flex items-center justify-center mb-6 shadow-inner">
                        <CheckCircle2 className="w-10 h-10" />
                      </div>
                      <h3 className="text-3xl font-bold text-slate-900 mb-2">Application Received!</h3>
                      <p className="text-slate-600 max-w-md mb-8">
                        Thank you for applying for the <strong className="text-slate-900">{selectedRole.title}</strong> position. Our talent team will review your profile shortly.
                      </p>

                      {/* Application Receipt */}
                      <div className="bg-white p-6 rounded-2xl w-full max-w-sm mb-8 text-left border border-slate-200 shadow-sm relative overflow-hidden">
                        {/* Decorative top border */}
                        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-brand-primary to-emerald-400" />
                        
                        <div className="flex items-center gap-3 mb-6">
                          <div className="w-10 h-10 bg-slate-900 rounded-xl flex items-center justify-center text-white font-bold text-sm shadow-md">CK</div>
                          <div>
                            <span className="block font-bold text-slate-900 leading-tight">Coding Kingdam</span>
                            <span className="block text-xs text-slate-500">Talent Acquisition</span>
                          </div>
                        </div>
                        
                        <div className="space-y-3 text-sm">
                          <div className="flex justify-between border-b border-slate-100 pb-3">
                            <span className="text-slate-500">Applicant:</span>
                            <span className="font-semibold text-slate-900">{formData.name || "Candidate"}</span>
                          </div>
                          <div className="flex justify-between border-b border-slate-100 py-3">
                            <span className="text-slate-500">Application ID:</span>
                            <span className="font-bold text-brand-primary font-mono tracking-wider">{applicationId}</span>
                          </div>
                          <div className="flex justify-between pt-3">
                            <span className="text-slate-500">Status:</span>
                            <span className="font-semibold text-emerald-600 flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5" /> Under Review</span>
                          </div>
                        </div>
                      </div>

                      <p className="text-sm text-slate-500 mb-8 max-w-sm">
                        A confirmation email containing your Application ID has been sent to <strong className="text-slate-700">{formData.email}</strong>.
                      </p>

                      <button 
                        onClick={closeModal}
                        className="px-10 py-3.5 bg-slate-900 text-white rounded-xl font-bold hover:bg-brand-primary transition-colors shadow-lg active:scale-95"
                      >
                        Back to Careers
                      </button>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-6">
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Name */}
                        <div>
                          <label className="block text-sm font-semibold text-slate-700 mb-2">Full Name *</label>
                          <input required type="text" name="name" value={formData.name} onChange={handleInputChange} className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-primary/50 focus:border-brand-primary transition-colors" placeholder="John Doe" />
                        </div>
                        {/* Email */}
                        <div>
                          <label className="block text-sm font-semibold text-slate-700 mb-2">Email Address *</label>
                          <input required type="email" name="email" value={formData.email} onChange={handleInputChange} className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-primary/50 focus:border-brand-primary transition-colors" placeholder="john@example.com" />
                        </div>
                      </div>

                      {/* Phone */}
                      <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-2">Phone Number *</label>
                        <PhoneInput
                          placeholder="Select country and enter number"
                          value={formData.phone}
                          onChange={(value) => setFormData(prev => ({ ...prev, phone: value }))}
                          className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-slate-900 focus-within:ring-2 focus-within:ring-brand-primary/50 focus-within:border-brand-primary transition-colors flex items-center [&_.PhoneInputInput]:border-none [&_.PhoneInputInput]:outline-none [&_.PhoneInputInput]:bg-transparent [&_.PhoneInputInput]:ml-3 [&_.PhoneInputInput]:text-slate-900"
                        />
                      </div>

                      {/* Links */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-sm font-semibold text-slate-700 mb-2 flex items-center gap-1.5"><ExternalLink className="w-4 h-4 text-blue-600" /> LinkedIn URL *</label>
                          <input required type="url" name="linkedin" value={formData.linkedin} onChange={handleInputChange} className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-primary/50 focus:border-brand-primary transition-colors" placeholder="https://linkedin.com/in/johndoe" />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-slate-700 mb-2 flex items-center gap-1.5"><Code2 className="w-4 h-4 text-slate-800" /> GitHub / Portfolio *</label>
                          <input required type="url" name="github" value={formData.github} onChange={handleInputChange} className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-primary/50 focus:border-brand-primary transition-colors" placeholder="https://github.com/johndoe" />
                        </div>
                      </div>

                      {/* Resume Upload (UI & State) */}
                      <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-2">Resume / CV *</label>
                        <label 
                          htmlFor="resume-upload" 
                          className={`w-full border-2 border-dashed rounded-xl p-8 flex flex-col items-center justify-center cursor-pointer transition-colors group ${formData.resume ? 'bg-brand-primary/5 border-brand-primary' : 'bg-white border-slate-200 hover:border-brand-primary/50'}`}
                        >
                          <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-3 transition-transform ${formData.resume ? 'bg-brand-primary text-white scale-110' : 'bg-brand-primary/10 text-brand-primary group-hover:scale-110'}`}>
                            {formData.resume ? <CheckCircle2 className="w-6 h-6" /> : <UploadCloud className="w-6 h-6" />}
                          </div>
                          <p className="text-sm font-medium text-slate-900 mb-1">
                            {formData.resume ? formData.resume.name : "Click to upload or drag and drop"}
                          </p>
                          <p className="text-xs text-slate-500">
                            {formData.resume ? `${(formData.resume.size / 1024 / 1024).toFixed(2)} MB` : "PDF, DOCX up to 10MB"}
                          </p>
                          <input 
                            id="resume-upload" 
                            name="resume" 
                            type="file" 
                            accept=".pdf,.doc,.docx"
                            className="hidden" 
                            onChange={handleInputChange} 
                          />
                        </label>
                      </div>

                      {/* Message */}
                      <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-2">Cover Letter / Additional Info</label>
                        <textarea name="message" value={formData.message} onChange={handleInputChange} rows={4} className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-primary/50 focus:border-brand-primary transition-colors resize-none" placeholder="Tell us why you'd be a great fit..."></textarea>
                      </div>

                      {/* Submit */}
                      <button 
                        type="submit" 
                        disabled={isSubmitting}
                        className="w-full bg-brand-primary text-white rounded-xl py-4 font-bold hover:bg-blue-600 transition-colors shadow-lg shadow-brand-primary/25 active:scale-95 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                      >
                        {isSubmitting ? (
                          <><Loader2 className="w-5 h-5 animate-spin" /> Submitting Application...</>
                        ) : (
                          "Submit Application"
                        )}
                      </button>
                    </form>
                  )}
                  
                </div>
              </motion.div>
            </div>
          </>
        )}
      </AnimatePresence>

    </div>
  );
};

export default Careers;
