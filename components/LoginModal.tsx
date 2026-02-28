
import React, { useState } from 'react';
import { X, Lock, Mail, ShieldCheck } from 'lucide-react';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLogin: (email: string, role: 'admin' | 'user') => void;
}

const LoginModal: React.FC<LoginModalProps> = ({ isOpen, onClose, onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate network delay
    setTimeout(() => {
      let role: 'admin' | 'user' = 'user';
      
      // 1. Admin Credential Validation
      const isAdmin = email === 'youtubeceo@gmail.com' && password === 'lovelypuppy77';
      if (isAdmin) {
        role = 'admin';
      }

      // 2. Persist to "Database" (localStorage mehta_user_db)
      const userDbRaw = localStorage.getItem('mehta_user_db');
      const userDb = userDbRaw ? JSON.parse(userDbRaw) : [];
      
      const userEntry = {
        email,
        role,
        lastLogin: new Date().toISOString(),
        // We don't store passwords in plain text usually, but for this mock DB:
        password: password 
      };

      // Check if user exists, if so update, else add
      const existingUserIndex = userDb.findIndex((u: any) => u.email === email);
      if (existingUserIndex > -1) {
        userDb[existingUserIndex] = userEntry;
      } else {
        userDb.push(userEntry);
      }

      localStorage.setItem('mehta_user_db', JSON.stringify(userDb));

      // 3. Complete login flow
      onLogin(email, role);
      setIsLoading(false);
      onClose();
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 backdrop-blur-md bg-stone-950/40">
      <div className="bg-white dark:bg-stone-900 w-full max-w-md rounded-sm shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300">
        <div className="relative p-10">
          <button 
            onClick={onClose}
            className="absolute top-6 right-6 text-stone-400 hover:text-stone-900 dark:hover:text-stone-100 transition-colors"
          >
            <X size={20} />
          </button>

          <div className="mb-10 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-stone-50 dark:bg-stone-800 text-amber-600 mb-6 transition-colors">
              <Lock size={28} />
            </div>
            <h2 className="text-3xl font-serif text-stone-900 dark:text-stone-100 transition-colors">Welcome Back</h2>
            <p className="text-stone-500 dark:text-stone-400 text-xs uppercase tracking-widest mt-2">Access your personalized portal</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-1">
              <label className="text-[10px] uppercase tracking-widest font-bold text-stone-400">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-0 top-3 text-stone-300 dark:text-stone-600" size={16} />
                <input
                  required
                  type="email"
                  className="w-full bg-transparent border-b border-stone-200 dark:border-stone-700 py-3 pl-8 outline-none focus:border-amber-600 transition-colors dark:text-stone-100"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] uppercase tracking-widest font-bold text-stone-400">Password</label>
              <div className="relative">
                <Lock className="absolute left-0 top-3 text-stone-300 dark:text-stone-600" size={16} />
                <input
                  required
                  type="password"
                  className="w-full bg-transparent border-b border-stone-200 dark:border-stone-700 py-3 pl-8 outline-none focus:border-amber-600 transition-colors dark:text-stone-100"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </div>

            <button
              disabled={isLoading}
              type="submit"
              className="w-full bg-stone-900 dark:bg-amber-600 text-white py-4 px-8 rounded-sm uppercase text-xs font-bold tracking-[0.2em] hover:bg-stone-800 dark:hover:bg-amber-500 transition-all shadow-lg flex items-center justify-center space-x-2 disabled:opacity-50"
            >
              {isLoading ? (
                <span className="animate-pulse">Authenticating...</span>
              ) : (
                <>
                  <span>Sign In</span>
                  <ShieldCheck size={16} />
                </>
              )}
            </button>
          </form>

          <div className="mt-10 pt-8 border-t border-stone-100 dark:border-stone-800 text-center">
            <p className="text-[10px] uppercase tracking-widest text-stone-400">
              Mehta Urban Developers &copy; 2024
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginModal;
