import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, MapPin, Phone, ArrowRight, CheckCircle2, ShieldCheck, Zap, Layers } from 'lucide-react';
import PhoneInput, { isValidPhoneNumber } from 'react-phone-number-input';
import 'react-phone-number-input/style.css';
import { Link } from 'react-router-dom';

const BookCall = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    budget: '',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim() || formData.name.trim().length < 3) {
      newErrors.name = 'Full name must be at least 3 characters long.';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address.';
    }

    if (!formData.phone || !isValidPhoneNumber(formData.phone)) {
      newErrors.phone = 'Please select a country and enter a valid phone number.';
    }
    
    if (!formData.budget) {
      newErrors.budget = 'Please select an estimated budget range.';
    }

    if (!formData.message.trim() || formData.message.trim().length < 20) {
      newErrors.message = 'Please provide more details about your project (min 20 chars).';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      setIsSubmitting(true);
      // Simulate API call
      setTimeout(() => {
        setIsSubmitting(false);
        setIsSuccess(true);
      }, 1500);
    }
  };

  if (isSuccess) {
    return (
      <div className="min-h-screen bg-slate-50 pt-32 pb-20 flex items-center justify-center px-6">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-3xl p-12 max-w-xl w-full text-center shadow-xl border border-slate-100"
        >
          <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-8">
            <CheckCircle2 className="w-10 h-10" />
          </div>
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Request Received</h2>
          <p className="text-slate-600 mb-8 leading-relaxed">
            Thank you for reaching out, <span className="font-semibold text-slate-900">{formData.name}</span>. 
            Our architecture team will review your project details and get back to you at <span className="font-semibold text-slate-900">{formData.email}</span> within 24 hours to schedule your strategy session.
          </p>
          <Link to="/" className="inline-flex items-center gap-2 px-8 py-4 bg-slate-900 text-white rounded-xl font-bold hover:bg-brand-primary transition-colors">
            Return to Homepage
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Left Column: The Pitch */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col justify-center"
          >
            <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full bg-white border border-slate-200 w-fit">
              <Zap className="w-4 h-4 text-brand-primary" />
              <span className="text-xs font-bold tracking-widest text-slate-700 uppercase">Strategy Session</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 mb-6 leading-tight">
              Let's Architect <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-blue-600">Your Vision.</span>
            </h1>
            
            <p className="text-lg text-slate-600 mb-10 leading-relaxed max-w-md">
              Schedule a 45-minute technical deep-dive with our senior engineers. We'll map out your data flow, tech stack, and a roadmap to scale.
            </p>

            <div className="space-y-6 mb-12">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-white shadow-sm border border-slate-100 flex items-center justify-center shrink-0 text-brand-primary">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">NDA Protected</h3>
                  <p className="text-sm text-slate-500 mt-1">Your intellectual property is secure. We sign NDAs before discussing technical specifics.</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-white shadow-sm border border-slate-100 flex items-center justify-center shrink-0 text-brand-primary">
                  <Layers className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">Actionable Architecture</h3>
                  <p className="text-sm text-slate-500 mt-1">Walk away with a clear understanding of the frameworks, databases, and CI/CD pipelines needed.</p>
                </div>
              </div>
            </div>

            <div className="p-6 bg-white rounded-2xl border border-slate-200 shadow-sm">
              <h4 className="font-bold text-slate-900 mb-4">Direct Contact</h4>
              <div className="space-y-3">
                <a href="mailto:hello@codingkingdam.com" className="flex items-center gap-3 text-slate-600 hover:text-brand-primary transition-colors">
                  <Mail className="w-5 h-5 text-slate-400" /> hello@codingkingdam.com
                </a>
                <div className="flex items-center gap-3 text-slate-600">
                  <MapPin className="w-5 h-5 text-slate-400" /> New York, NY
                </div>
              </div>
            </div>

          </motion.div>

          {/* Right Column: The Form */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="bg-white rounded-[2rem] p-8 md:p-10 shadow-2xl border border-slate-100">
              <h2 className="text-2xl font-bold text-slate-900 mb-8">Project Details</h2>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                
                {/* Name */}
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Full Name</label>
                  <input 
                    type="text" 
                    className={`w-full px-5 py-4 rounded-xl border ${errors.name ? 'border-red-500 bg-red-50' : 'border-slate-200 bg-slate-50'} focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-transparent transition-all`}
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                  {errors.name && <p className="text-red-500 text-sm mt-2 flex items-center gap-1"><AlertCircle className="w-4 h-4"/>{errors.name}</p>}
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Work Email</label>
                  <input 
                    type="email" 
                    className={`w-full px-5 py-4 rounded-xl border ${errors.email ? 'border-red-500 bg-red-50' : 'border-slate-200 bg-slate-50'} focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-transparent transition-all`}
                    placeholder="john@company.com"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                  />
                  {errors.email && <p className="text-red-500 text-sm mt-2 flex items-center gap-1"><AlertCircle className="w-4 h-4"/>{errors.email}</p>}
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Phone Number</label>
                  <style>
                    {`
                      .PhoneInput { display: flex; align-items: center; }
                      .PhoneInputCountry { margin-right: 0.75rem; }
                      .PhoneInputCountrySelect { padding: 0.5rem; border-radius: 0.5rem; border: 1px solid #e2e8f0; background: white; cursor: pointer; }
                      .PhoneInputInput { 
                        flex: 1; 
                        padding: 1rem 1.25rem; 
                        border-radius: 0.75rem; 
                        border: 1px solid ${errors.phone ? '#ef4444' : '#e2e8f0'}; 
                        background-color: ${errors.phone ? '#fef2f2' : '#f8fafc'}; 
                        outline: none; 
                        transition: all 0.2s;
                      }
                      .PhoneInputInput:focus {
                        border-color: transparent;
                        box-shadow: 0 0 0 2px #3b82f6; /* brand primary approximate */
                      }
                    `}
                  </style>
                  <PhoneInput
                    international
                    defaultCountry="US"
                    value={formData.phone}
                    onChange={(val) => setFormData({...formData, phone: val})}
                    placeholder="Enter phone number"
                  />
                  {errors.phone && <p className="text-red-500 text-sm mt-2 flex items-center gap-1"><AlertCircle className="w-4 h-4"/>{errors.phone}</p>}
                </div>
                
                {/* Budget */}
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Estimated Budget</label>
                  <select 
                    className={`w-full px-5 py-4 rounded-xl border ${errors.budget ? 'border-red-500 bg-red-50' : 'border-slate-200 bg-slate-50'} focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-transparent transition-all appearance-none`}
                    value={formData.budget}
                    onChange={(e) => setFormData({...formData, budget: e.target.value})}
                  >
                    <option value="" disabled>Select a range</option>
                    <option value="10k-25k">$10,000 - $25,000</option>
                    <option value="25k-50k">$25,000 - $50,000</option>
                    <option value="50k-100k">$50,000 - $100,000</option>
                    <option value="100k+">$100,000+</option>
                    <option value="undecided">Not sure yet</option>
                  </select>
                  {errors.budget && <p className="text-red-500 text-sm mt-2 flex items-center gap-1"><AlertCircle className="w-4 h-4"/>{errors.budget}</p>}
                </div>

                {/* Message */}
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Project Overview</label>
                  <textarea 
                    rows="4"
                    className={`w-full px-5 py-4 rounded-xl border ${errors.message ? 'border-red-500 bg-red-50' : 'border-slate-200 bg-slate-50'} focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-transparent transition-all resize-none`}
                    placeholder="Briefly describe what you're trying to build..."
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                  />
                  {errors.message && <p className="text-red-500 text-sm mt-2 flex items-center gap-1"><AlertCircle className="w-4 h-4"/>{errors.message}</p>}
                </div>

                {/* Submit */}
                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full py-4 bg-slate-900 hover:bg-brand-primary text-white font-bold rounded-xl transition-colors shadow-lg shadow-slate-900/20 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <motion.div 
                      animate={{ rotate: 360 }}
                      transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                      className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                    />
                  ) : (
                    <>Submit Request <ArrowRight className="w-5 h-5" /></>
                  )}
                </button>
                <p className="text-center text-xs text-slate-500">
                  By submitting, you agree to our Privacy Policy and Terms of Service.
                </p>
                
              </form>
            </div>
          </motion.div>
          
        </div>
      </div>
    </div>
  );
};

// Helper component for error icons
const AlertCircle = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <circle cx="12" cy="12" r="10"></circle>
    <line x1="12" y1="8" x2="12" y2="12"></line>
    <line x1="12" y1="16" x2="12.01" y2="16"></line>
  </svg>
);

export default BookCall;
