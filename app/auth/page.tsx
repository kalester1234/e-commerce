'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { 
  Lock, 
  Mail, 
  User, 
  Sparkles,
  ArrowRight,
  ShieldAlert,
  Percent,
  Globe
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { mockUser, mockAdmin } from '../../lib/mock-data';
import toast from 'react-hot-toast';

export default function AuthPage() {
  const router = useRouter();
  
  // Tab states: 'login' | 'register' | 'forgot'
  const [tab, setTab] = useState<'login' | 'register' | 'forgot'>('login');

  // Input states
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      toast.error('Please input email and password credentials.');
      return;
    }
    
    // Simulate auth token check
    toast.loading('Verifying secure account credentials...', { id: 'auth' });
    setTimeout(() => {
      // Mock login: if email includes admin, sign in as admin. Else customer.
      const isSystemAdmin = email.toLowerCase().includes('admin');
      const userToLogin = isSystemAdmin ? mockAdmin : {
        ...mockUser,
        full_name: fullName || mockUser.full_name,
        id: `usr-${Date.now()}`
      };
      
      localStorage.setItem('current_user', JSON.stringify(userToLogin));
      toast.success(`Welcome back, ${userToLogin.full_name}!`, { id: 'auth', icon: '👤' });
      
      // Redirect
      if (userToLogin.role === 'admin') {
        router.push('/admin');
      } else {
        router.push('/');
      }
    }, 1200);
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !password.trim()) {
      toast.error('All registration details are required.');
      return;
    }
    if (password.length < 6) {
      toast.error('Password must be at least 6 characters long.');
      return;
    }

    toast.loading('Provisioning secure member database profiles...', { id: 'auth' });
    setTimeout(() => {
      const newUser = {
        id: `usr-${Date.now()}`,
        full_name: fullName,
        avatar_url: null,
        role: 'customer' as const,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      };
      localStorage.setItem('current_user', JSON.stringify(newUser));
      toast.success('Registration successful. Welcome to Æther!', { id: 'auth', icon: '✨' });
      router.push('/');
    }, 1500);
  };

  const handleForgotPassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      toast.error('Please input a valid email address.');
      return;
    }
    toast.loading('Transmitting secure password reset tokens...', { id: 'auth' });
    setTimeout(() => {
      toast.success('Password reset link dispatched. Please inspect your inbox.', { id: 'auth', icon: '✉️' });
      setTab('login');
    }, 1200);
  };

  const handleGoogleLogin = () => {
    toast.loading('Redirecting to Google Secure Identity Provider...', { id: 'g' });
    setTimeout(() => {
      const user = {
        ...mockUser,
        full_name: 'Google Identity User',
        avatar_url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
      };
      localStorage.setItem('current_user', JSON.stringify(user));
      toast.success('Authenticated successfully via Google SSO', { id: 'g' });
      router.push('/');
    }, 1000);
  };

  return (
    <div className="flex-1 flex items-center justify-center py-20 px-4 sm:px-6 lg:px-8 bg-mesh-gradient">
      <div className="w-full max-w-md space-y-8">
        
        {/* Header Branding */}
        <div className="text-center">
          <span className="font-heading text-3xl font-extrabold tracking-[0.25em] text-zinc-950 dark:text-zinc-50">
            ÆTHER
          </span>
          <p className="text-xs text-zinc-400 font-mono tracking-widest uppercase mt-3">
            Secure Account Identity Gateway
          </p>
        </div>

        {/* Auth card dialog */}
        <div className="glass-card rounded-[36px] p-6 sm:p-8 border shadow-xl bg-white/40 dark:bg-zinc-950/40 relative overflow-hidden">
          {/* Tabs header selector */}
          {tab !== 'forgot' && (
            <div className="flex border-b border-zinc-200/50 dark:border-zinc-800/50 pb-4 mb-6 text-sm font-semibold tracking-wider text-zinc-400">
              <button
                onClick={() => setTab('login')}
                className={`flex-1 text-center pb-2 transition-colors cursor-pointer ${tab === 'login' ? 'text-primary border-b-2 border-primary' : 'hover:text-zinc-700'}`}
              >
                SIGN IN
              </button>
              <button
                onClick={() => setTab('register')}
                className={`flex-1 text-center pb-2 transition-colors cursor-pointer ${tab === 'register' ? 'text-primary border-b-2 border-primary' : 'hover:text-zinc-700'}`}
              >
                CREATE MEMBER
              </button>
            </div>
          )}

          <AnimatePresence mode="wait">
            {tab === 'login' && (
              <motion.form
                key="login"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                onSubmit={handleLogin}
                className="space-y-4"
              >
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider">Email Address</label>
                  <div className="relative flex items-center">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@company.com"
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-zinc-200 dark:border-zinc-800 text-sm bg-white dark:bg-zinc-950 text-zinc-950 dark:text-zinc-50"
                    />
                    <Mail className="absolute left-3.5 h-4 w-4 text-zinc-400" />
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between items-center">
                    <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider">Password</label>
                    <button
                      type="button"
                      onClick={() => setTab('forgot')}
                      className="text-[10px] text-zinc-400 hover:text-primary transition-colors focus:outline-none"
                    >
                      Forgot?
                    </button>
                  </div>
                  <div className="relative flex items-center">
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-zinc-200 dark:border-zinc-800 text-sm bg-white dark:bg-zinc-950 text-zinc-950 dark:text-zinc-50"
                    />
                    <Lock className="absolute left-3.5 h-4 w-4 text-zinc-400" />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-full bg-primary hover:bg-primary-dark text-white text-xs font-bold tracking-wider uppercase transition-all shadow-md shadow-primary/20 flex items-center justify-center group cursor-pointer"
                >
                  AUTHORIZE SIGN-IN <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </motion.form>
            )}

            {tab === 'register' && (
              <motion.form
                key="register"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                onSubmit={handleRegister}
                className="space-y-4"
              >
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider">Full Name</label>
                  <div className="relative flex items-center">
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Sarah Chen"
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-zinc-200 dark:border-zinc-800 text-sm bg-white dark:bg-zinc-950 text-zinc-950 dark:text-zinc-50"
                    />
                    <User className="absolute left-3.5 h-4 w-4 text-zinc-400" />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider">Email Address</label>
                  <div className="relative flex items-center">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@company.com"
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-zinc-200 dark:border-zinc-800 text-sm bg-white dark:bg-zinc-950 text-zinc-950 dark:text-zinc-50"
                    />
                    <Mail className="absolute left-3.5 h-4 w-4 text-zinc-400" />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider">Password (6+ chars)</label>
                  <div className="relative flex items-center">
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-zinc-200 dark:border-zinc-800 text-sm bg-white dark:bg-zinc-950 text-zinc-950 dark:text-zinc-50"
                    />
                    <Lock className="absolute left-3.5 h-4 w-4 text-zinc-400" />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-full bg-primary hover:bg-primary-dark text-white text-xs font-bold tracking-wider uppercase transition-all shadow-md shadow-primary/20 flex items-center justify-center group cursor-pointer"
                >
                  CREATE MEMBER PROFILE <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </motion.form>
            )}

            {tab === 'forgot' && (
              <motion.form
                key="forgot"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                onSubmit={handleForgotPassword}
                className="space-y-4"
              >
                <h3 className="font-heading text-base font-bold text-zinc-900 dark:text-zinc-50 uppercase tracking-wide">RESET PASSWORD</h3>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
                  Enter your email address below. If your account profile exists, we will dispatch a secure reset token link instantly.
                </p>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider">Email Address</label>
                  <div className="relative flex items-center">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@company.com"
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-zinc-200 dark:border-zinc-800 text-sm bg-white dark:bg-zinc-950 text-zinc-950 dark:text-zinc-50"
                    />
                    <Mail className="absolute left-3.5 h-4 w-4 text-zinc-400" />
                  </div>
                </div>

                <div className="flex space-x-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setTab('login')}
                    className="flex-1 py-3 rounded-full border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-900 text-xs font-semibold text-zinc-650"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-3 rounded-full bg-primary hover:bg-primary-dark text-white text-xs font-bold tracking-wider uppercase transition-all shadow-md"
                  >
                    DISPATCH LINK
                  </button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>

          {/* Social login divider */}
          {tab !== 'forgot' && (
            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-zinc-200/50 dark:border-zinc-800/50" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-white dark:bg-zinc-950 px-3 text-zinc-400 font-mono tracking-widest text-[9px]">
                  SECURE SECURE INTEGRATION
                </span>
              </div>
            </div>
          )}

          {/* Google Login button */}
          {tab !== 'forgot' && (
            <button
              onClick={handleGoogleLogin}
              className="w-full py-3 rounded-xl border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-900/50 text-zinc-700 dark:text-zinc-300 text-xs font-semibold tracking-wider uppercase flex items-center justify-center transition-all cursor-pointer focus:outline-none"
            >
              <Globe className="h-4.5 w-4.5 mr-2 text-red-500" /> Authenticate with Google
            </button>
          )}

          {/* Admin bypass instructions */}
          <div className="mt-6 flex items-start space-x-2 text-[10px] text-zinc-400 bg-zinc-50 dark:bg-zinc-900/60 p-3.5 rounded-2xl border border-zinc-150 dark:border-zinc-800/50">
            <ShieldAlert className="h-4 w-4 text-amber-500 flex-shrink-0 mt-0.5" />
            <div>
              <span className="font-heading font-bold text-zinc-700 dark:text-zinc-300 block mb-0.5">ADMIN BYPASS LOGIN</span>
              Input email including "<span className="font-bold text-primary font-mono">admin</span>" (e.g. <span className="font-bold text-zinc-800 dark:text-zinc-200 font-mono">admin@sribloom.com</span>) to bypass auth triggers and login directly with the <span className="font-bold">Admin Dashboard role</span>.
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
