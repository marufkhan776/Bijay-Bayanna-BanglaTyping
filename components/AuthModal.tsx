import React, { useState } from 'react';
import { X, Mail, Lock, User, ArrowRight, Loader2, KeyRound, CheckCircle, AlertCircle, ArrowLeft } from 'lucide-react';
import { 
    createUserWithEmailAndPassword, 
    signInWithEmailAndPassword, 
    sendEmailVerification, 
    sendPasswordResetEmail, 
    signOut 
} from 'firebase/auth';
import { auth, signInWithGoogle } from '../services/firebase';
import clsx from 'clsx';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultMode?: 'login' | 'signup';
}

type AuthMode = 'login' | 'signup' | 'forgot_password';

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, defaultMode = 'login' }) => {
  const [mode, setMode] = useState<AuthMode>(defaultMode);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  if (!isOpen) return null;

  const resetState = () => {
      setError(null);
      setSuccessMessage(null);
      setLoading(false);
  };

  const handleModeSwitch = (newMode: AuthMode) => {
      setMode(newMode);
      resetState();
  };

  const handleGoogleSignIn = async () => {
      setError(null);
      setLoading(true);
      try {
          await signInWithGoogle();
          // Google sign in automatically verifies email in most cases, 
          // but we rely on App.tsx auth listener to handle redirection/state update
          onClose(); 
      } catch (err: any) {
          console.error(err);
          setError("Failed to sign in with Google. Please try again.");
      } finally {
          setLoading(false);
      }
  };

  const handleSubmit = async (e: React.FormEvent) => {
      e.preventDefault();
      setError(null);
      setLoading(true);

      try {
          if (mode === 'signup') {
              // 1. Create User
              const userCredential = await createUserWithEmailAndPassword(auth, email, password);
              const user = userCredential.user;

              // 2. Send Verification Email
              await sendEmailVerification(user);

              // 3. Force Sign Out (Account locked until verified)
              await signOut(auth);

              setSuccessMessage(`Account created successfully! We have sent a verification link to ${email}. Please verify your email before logging in.`);
              setTimeout(() => setMode('login'), 3000);
          } 
          else if (mode === 'login') {
              const userCredential = await signInWithEmailAndPassword(auth, email, password);
              const user = userCredential.user;

              if (!user.emailVerified) {
                  await signOut(auth);
                  setError("Your email address is not verified. Please check your inbox and verify your account to log in.");
              } else {
                  // Successful Login
                  onClose();
              }
          }
          else if (mode === 'forgot_password') {
              await sendPasswordResetEmail(auth, email);
              setSuccessMessage(`Password reset link sent to ${email}. Check your inbox.`);
          }
      } catch (err: any) {
          console.error(err);
          // Map Firebase error codes to user-friendly messages
          let msg = "An unexpected error occurred.";
          if (err.code === 'auth/email-already-in-use') msg = "That email is already registered.";
          if (err.code === 'auth/wrong-password') msg = "Incorrect password.";
          if (err.code === 'auth/user-not-found') msg = "No account found with this email.";
          if (err.code === 'auth/weak-password') msg = "Password should be at least 6 characters.";
          if (err.code === 'auth/invalid-email') msg = "Please enter a valid email address.";
          if (err.code === 'auth/too-many-requests') msg = "Too many attempts. Please try again later.";
          setError(msg);
      } finally {
          setLoading(false);
      }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center perspective-1000">
        {/* Backdrop */}
        <div className="absolute inset-0 bg-slate-900/80 backdrop-blur-sm" onClick={onClose}></div>

        {/* 3D Card Container */}
        <div className="relative w-full max-w-md mx-4 animate-in zoom-in-95 duration-300">
            <div className={clsx(
                "relative bg-white dark:bg-slate-900 rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.3)] overflow-hidden border border-white/20 dark:border-slate-700",
                "transform transition-all duration-500",
                "hover:shadow-[0_30px_60px_rgba(0,0,0,0.4)]"
            )}>
                
                {/* Decorative Header Background */}
                <div className={clsx(
                    "absolute top-0 left-0 w-full h-36 transition-colors duration-500",
                    mode === 'signup' ? "bg-gradient-to-br from-purple-600 to-indigo-600" :
                    mode === 'forgot_password' ? "bg-gradient-to-br from-amber-500 to-orange-600" :
                    "bg-gradient-to-br from-blue-600 to-cyan-600"
                )}>
                    <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-20"></div>
                    {/* Floating Shapes */}
                    <div className="absolute top-[-20px] right-[-20px] w-24 h-24 bg-white/10 rounded-full blur-xl"></div>
                    <div className="absolute bottom-[-10px] left-10 w-16 h-16 bg-white/10 rounded-full blur-lg"></div>
                </div>

                {/* Close Button */}
                <button 
                    onClick={onClose} 
                    className="absolute top-4 right-4 z-20 p-2 bg-black/10 hover:bg-black/20 text-white rounded-full transition-colors backdrop-blur-md"
                >
                    <X size={20} />
                </button>

                {/* Content */}
                <div className="relative pt-10 px-8 pb-8 flex flex-col items-center">
                    
                    {/* Icon Bubble */}
                    <div className="w-20 h-20 bg-white dark:bg-slate-800 rounded-2xl shadow-xl flex items-center justify-center mb-4 transform rotate-3 border-4 border-white/50 dark:border-slate-700 relative z-10">
                        {mode === 'login' && <User size={32} className="text-blue-600" />}
                        {mode === 'signup' && <User size={32} className="text-purple-600" />}
                        {mode === 'forgot_password' && <KeyRound size={32} className="text-amber-500" />}
                    </div>

                    <h2 className="text-3xl font-black text-slate-800 dark:text-white mb-1 tracking-tight">
                        {mode === 'login' ? 'Welcome Back' : mode === 'signup' ? 'Join Writter' : 'Reset Password'}
                    </h2>
                    <p className="text-slate-500 dark:text-slate-400 text-sm mb-6 text-center px-4 font-medium">
                        {mode === 'login' ? 'Enter your credentials to sync your progress.' : mode === 'signup' ? 'Create an account to save stats and badges.' : 'Enter your email to receive a recovery link.'}
                    </p>

                    {/* Messages */}
                    {error && (
                        <div className="w-full mb-4 p-3 bg-rose-50 dark:bg-rose-900/20 text-rose-600 dark:text-rose-400 text-xs font-bold rounded-xl border border-rose-100 dark:border-rose-900/30 text-center animate-in fade-in slide-in-from-top-2 flex items-center justify-center gap-2">
                            <AlertCircle size={16} /> {error}
                        </div>
                    )}
                    {successMessage && (
                        <div className="w-full mb-4 p-3 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 text-xs font-bold rounded-xl border border-emerald-100 dark:border-emerald-900/30 text-center flex items-center justify-center gap-2 animate-in fade-in slide-in-from-top-2">
                            <CheckCircle size={16} /> {successMessage}
                        </div>
                    )}

                    {/* Google Button */}
                    {mode !== 'forgot_password' && (
                        <button 
                            type="button"
                            onClick={handleGoogleSignIn}
                            disabled={loading}
                            className="w-full py-3.5 bg-white dark:bg-slate-800 text-slate-700 dark:text-white border border-slate-200 dark:border-slate-700 rounded-xl font-bold text-sm shadow-sm hover:bg-slate-50 dark:hover:bg-slate-700 transition-all flex items-center justify-center gap-3 mb-4 group"
                        >
                            <img src="https://www.svgrepo.com/show/475656/google-color.svg" className="w-5 h-5 group-hover:scale-110 transition-transform" alt="Google" />
                            Continue with Google
                        </button>
                    )}

                    {/* Divider */}
                    {mode !== 'forgot_password' && (
                        <div className="relative w-full mb-4">
                            <div className="absolute inset-0 flex items-center">
                                <div className="w-full border-t border-slate-200 dark:border-slate-700"></div>
                            </div>
                            <div className="relative flex justify-center text-xs">
                                <span className="px-2 bg-white dark:bg-slate-900 text-slate-400 font-bold uppercase tracking-wider">Or continue with email</span>
                            </div>
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="w-full space-y-4">
                        {mode === 'signup' && (
                            <div className="relative group">
                                <User size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-purple-500 transition-colors" />
                                <input 
                                    type="text" 
                                    placeholder="Full Name"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    className="w-full pl-12 pr-4 py-4 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl outline-none focus:border-purple-500 dark:focus:border-purple-500 transition-all font-medium text-slate-700 dark:text-slate-200 shadow-inner focus:bg-white dark:focus:bg-slate-900"
                                    required={mode === 'signup'}
                                />
                            </div>
                        )}

                        <div className="relative group">
                            <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors" />
                            <input 
                                type="email" 
                                placeholder="Email Address"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full pl-12 pr-4 py-4 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl outline-none focus:border-blue-500 dark:focus:border-blue-500 transition-all font-medium text-slate-700 dark:text-slate-200 shadow-inner focus:bg-white dark:focus:bg-slate-900"
                                required
                            />
                        </div>

                        {mode !== 'forgot_password' && (
                            <div className="relative group">
                                <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors" />
                                <input 
                                    type="password" 
                                    placeholder="Password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full pl-12 pr-4 py-4 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl outline-none focus:border-blue-500 dark:focus:border-blue-500 transition-all font-medium text-slate-700 dark:text-slate-200 shadow-inner focus:bg-white dark:focus:bg-slate-900"
                                    required
                                />
                            </div>
                        )}

                        <button 
                            type="submit" 
                            disabled={loading}
                            className={clsx(
                                "w-full py-4 rounded-xl text-white font-bold text-lg shadow-lg transition-all transform active:scale-95 flex items-center justify-center gap-2",
                                mode === 'signup' 
                                    ? "bg-gradient-to-r from-purple-600 to-indigo-600 hover:shadow-purple-500/30" 
                                    : mode === 'forgot_password'
                                        ? "bg-gradient-to-r from-amber-500 to-orange-600 hover:shadow-amber-500/30"
                                        : "bg-gradient-to-r from-blue-600 to-cyan-600 hover:shadow-blue-500/30",
                                loading && "opacity-70 cursor-wait"
                            )}
                        >
                            {loading && <Loader2 size={20} className="animate-spin" />}
                            {mode === 'login' ? 'Sign In' : mode === 'signup' ? 'Create Account' : 'Send Reset Link'}
                            {!loading && <ArrowRight size={20} />}
                        </button>
                    </form>

                    {/* Footer Links */}
                    <div className="mt-6 text-center space-y-3">
                        {mode === 'login' && (
                            <>
                                <p className="text-slate-500 text-sm">
                                    New here? <button onClick={() => handleModeSwitch('signup')} className="text-blue-600 font-bold hover:underline">Create Account</button>
                                </p>
                                <button onClick={() => handleModeSwitch('forgot_password')} className="text-slate-400 text-xs font-bold hover:text-slate-600 transition-colors">Forgot Password?</button>
                            </>
                        )}
                        {mode === 'signup' && (
                            <p className="text-slate-500 text-sm">
                                Already have an account? <button onClick={() => handleModeSwitch('login')} className="text-purple-600 font-bold hover:underline">Sign In</button>
                            </p>
                        )}
                        {mode === 'forgot_password' && (
                            <button onClick={() => handleModeSwitch('login')} className="text-slate-500 font-bold hover:text-slate-700 flex items-center gap-2 mx-auto text-sm transition-colors">
                                <ArrowLeft size={16} /> Back to Login
                            </button>
                        )}
                    </div>

                </div>
            </div>
        </div>
    </div>
  );
};