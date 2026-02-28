
import React, { useState } from 'react';
import { Send, CheckCircle2 } from 'lucide-react';

interface EnquiryFormProps {
  projectId?: string;
  projectName?: string;
  onSuccess?: () => void;
  variant?: 'light' | 'dark';
}

const EnquiryForm: React.FC<EnquiryFormProps> = ({ projectId, projectName, onSuccess, variant = 'light' }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      if (onSuccess) onSuccess();
    }, 1500);
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center p-12 text-center animate-in fade-in zoom-in duration-500">
        <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center text-green-600 dark:text-green-400 mb-6 transition-colors">
          <CheckCircle2 size={32} />
        </div>
        <h3 className="text-2xl font-serif mb-2 dark:text-stone-100 transition-colors">Thank you!</h3>
        <p className="text-stone-500 dark:text-stone-400 max-w-xs transition-colors">Your enquiry has been received. Our team will contact you shortly.</p>
        <button 
          onClick={() => setSubmitted(false)}
          className="mt-6 text-sm font-bold uppercase tracking-widest text-stone-900 dark:text-stone-100 border-b-2 border-amber-600 pb-1 transition-colors"
        >
          Send another
        </button>
      </div>
    );
  }

  const isDark = variant === 'dark';

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {projectName && (
        <div className="mb-6">
          <span className={`text-[10px] uppercase tracking-[0.2em] font-bold ${isDark ? 'text-stone-400' : 'text-stone-500 dark:text-stone-400'}`}>Enquiring about</span>
          <h4 className={`text-xl font-serif ${isDark ? 'text-white' : 'text-stone-900 dark:text-stone-100'}`}>{projectName}</h4>
        </div>
      )}
      <div className="space-y-1">
        <label className={`text-[11px] uppercase tracking-widest font-bold ${isDark ? 'text-stone-400' : 'text-stone-500 dark:text-stone-400'}`}>Full Name</label>
        <input
          required
          type="text"
          className={`w-full bg-transparent border-b ${isDark ? 'border-stone-700 text-white focus:border-amber-400' : 'border-stone-200 dark:border-stone-700 text-stone-900 dark:text-stone-100 focus:border-amber-600'} py-2 outline-none transition-colors`}
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
        />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="space-y-1">
          <label className={`text-[11px] uppercase tracking-widest font-bold ${isDark ? 'text-stone-400' : 'text-stone-500 dark:text-stone-400'}`}>Email Address</label>
          <input
            required
            type="email"
            className={`w-full bg-transparent border-b ${isDark ? 'border-stone-700 text-white focus:border-amber-400' : 'border-stone-200 dark:border-stone-700 text-stone-900 dark:text-stone-100 focus:border-amber-600'} py-2 outline-none transition-colors`}
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          />
        </div>
        <div className="space-y-1">
          <label className={`text-[11px] uppercase tracking-widest font-bold ${isDark ? 'text-stone-400' : 'text-stone-500 dark:text-stone-400'}`}>Phone Number</label>
          <input
            required
            type="tel"
            className={`w-full bg-transparent border-b ${isDark ? 'border-stone-700 text-white focus:border-amber-400' : 'border-stone-200 dark:border-stone-700 text-stone-900 dark:text-stone-100 focus:border-amber-600'} py-2 outline-none transition-colors`}
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
          />
        </div>
      </div>
      <div className="space-y-1">
        <label className={`text-[11px] uppercase tracking-widest font-bold ${isDark ? 'text-stone-400' : 'text-stone-500 dark:text-stone-400'}`}>Your Message</label>
        <textarea
          rows={3}
          className={`w-full bg-transparent border-b ${isDark ? 'border-stone-700 text-white focus:border-amber-400' : 'border-stone-200 dark:border-stone-700 text-stone-900 dark:text-stone-100 focus:border-amber-600'} py-2 outline-none transition-colors resize-none`}
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
        ></textarea>
      </div>
      <button
        disabled={loading}
        type="submit"
        className={`w-full py-4 px-8 mt-4 flex items-center justify-center space-x-3 transition-all ${
          isDark 
            ? 'bg-amber-600 text-white hover:bg-amber-500' 
            : 'bg-stone-900 dark:bg-amber-600 text-white hover:bg-stone-800 dark:hover:bg-amber-500'
        } uppercase text-xs font-bold tracking-[0.2em] disabled:opacity-50 shadow-lg`}
      >
        <span>{loading ? 'Processing...' : 'Request Callback'}</span>
        {!loading && <Send size={16} />}
      </button>
    </form>
  );
};

export default EnquiryForm;
