import React, { useState, useEffect } from 'react';
import { LayoutDashboard, Map, Trophy, Zap, Moon, Sun, Globe, LogIn, LogOut, Download, UserPlus } from 'lucide-react';
import { logout, auth } from '../services/firebase';
import { AuthModal } from './AuthModal';
import clsx from 'clsx';

type View = 'dashboard' | 'lessons' | 'badges' | 'practice' | 'game' | 'realworld' | 'certificate';

interface NavBarProps {
  currentView: View;
  onNavigate: (view: View) => void;
  isDarkMode: boolean;
  toggleTheme: () => void;
}

export const NavBar: React.FC<NavBarProps> = ({ currentView, onNavigate, isDarkMode, toggleTheme }) => {
  const [user, setUser] = useState(auth.currentUser);
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('signup');

  // Listen to auth changes
  useEffect(() => {
      const unsubscribe = auth.onAuthStateChanged((u) => {
          // Check verification status before setting UI state
          if (u && u.emailVerified) {
              setUser(u);
          } else {
              setUser(null);
          }
      });
      return () => unsubscribe();
  }, []);

  // Listen for PWA install prompt
  useEffect(() => {
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };
    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    };
  }, []);

  const handleInstallClick = async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      setDeferredPrompt(null);
    }
  };

  const openAuth = () => {
      setAuthMode('signup');
      setIsAuthModalOpen(true);
  };

  const handleLogout = async () => {
      try {
        await logout();
        window.location.reload(); 
      } catch (error) {
        console.error("Logout failed", error);
      }
  };

  const NavItem = ({ view, label, icon: Icon }: { view: View; label: string; icon: any }) => {
    const isActive = currentView === view;
    return (
      <button
        onClick={() => onNavigate(view)}
        className={clsx(
          "relative flex items-center gap-2 px-4 py-3 rounded-2xl transition-all duration-200 font-bold text-sm group",
          "border-b-[4px] active:border-b-0 active:translate-y-[4px]",
          isActive
            ? "bg-emerald-500 border-emerald-700 text-white shadow-lg shadow-emerald-500/30"
            : "bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-950 text-slate-600 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white"
        )}
      >
        <Icon size={18} className={clsx("transition-transform duration-300", isActive ? "scale-110" : "group-hover:scale-110")} strokeWidth={2.5} />
        <span className="hidden md:inline">{label}</span>
      </button>
    );
  };

  return (
    <>
        <div className="sticky top-6 z-50 px-4 w-full max-w-6xl mx-auto mb-8 perspective-1000 no-print">
            <div className="bg-white/90 dark:bg-slate-950/90 backdrop-blur-xl rounded-[2rem] p-3 flex justify-between items-center shadow-[0_20px_40px_rgba(0,0,0,0.1)] border border-white/50 dark:border-white/10 ring-1 ring-black/5 dark:ring-white/10 overflow-x-auto custom-scrollbar">
            
            <div 
                className="flex items-center gap-4 px-4 cursor-pointer group shrink-0"
                onClick={() => onNavigate('lessons')}
            >
                <div className="relative w-12 h-12">
                    <div className="absolute inset-0 bg-emerald-500 blur-lg opacity-40 group-hover:opacity-70 transition-opacity rounded-full"></div>
                    <div className="relative w-full h-full bg-gradient-to-br from-emerald-500 to-teal-600 text-white rounded-xl shadow-inner border border-white/20 transform group-hover:rotate-12 transition-transform duration-300 flex items-center justify-center">
                    <Zap size={24} fill="currentColor" />
                    </div>
                </div>
                <div className="hidden sm:flex flex-col">
                    <span className="text-xl font-black text-slate-800 dark:text-white leading-none tracking-tight">WRITTER</span>
                    <span className="text-[10px] font-bold text-slate-500 dark:text-slate-300 uppercase tracking-[0.3em] opacity-80">3D Master</span>
                </div>
            </div>
            
            <div className="flex items-center gap-2 shrink-0">
                <NavItem view="dashboard" label="Stats" icon={LayoutDashboard} />
                <NavItem view="lessons" label="Map" icon={Map} />
                <NavItem view="realworld" label="Real World" icon={Globe} />
                <NavItem view="badges" label="Awards" icon={Trophy} />
            </div>

            <div className="pl-2 pr-2 border-l border-slate-200 dark:border-slate-700 ml-2 shrink-0 flex items-center gap-2">
                {/* PWA Install Button */}
                {deferredPrompt && (
                    <button
                    onClick={handleInstallClick}
                    className="flex items-center gap-2 px-3 py-3 rounded-xl transition-all shadow-sm border-b-[4px] active:border-b-0 active:translate-y-[4px] bg-indigo-100 border-indigo-300 text-indigo-700 hover:bg-indigo-200 dark:bg-indigo-900/30 dark:border-indigo-800 dark:text-indigo-300 font-bold text-xs"
                    title="Install App"
                    >
                    <Download size={18} />
                    <span className="hidden sm:inline">Install App</span>
                    </button>
                )}

                <button 
                    onClick={toggleTheme}
                    className={clsx(
                        "p-3 rounded-xl transition-all shadow-sm border-b-[4px] active:border-b-0 active:translate-y-[4px]",
                        isDarkMode 
                            ? "bg-slate-800 border-slate-950 text-yellow-400 hover:text-yellow-300" 
                            : "bg-slate-100 border-slate-300 text-slate-600 hover:text-slate-800"
                    )}
                    title="Toggle Theme"
                >
                    {isDarkMode ? <Sun size={20} className="fill-current" /> : <Moon size={20} className="fill-current" />}
                </button>

                {user ? (
                    <div className="flex items-center gap-2">
                        <img 
                            src={user.photoURL || `https://ui-avatars.com/api/?name=${user.email}&background=random`} 
                            alt="Profile" 
                            className="w-10 h-10 rounded-xl border-2 border-white dark:border-slate-700 shadow-sm"
                        />
                        <button 
                            onClick={handleLogout}
                            className="p-3 rounded-xl bg-slate-100 dark:bg-slate-800 border-b-[4px] border-slate-300 dark:border-slate-950 text-slate-600 dark:text-slate-300 hover:text-red-500 transition-all active:border-b-0 active:translate-y-[4px]"
                            title="Sign Out"
                        >
                            <LogOut size={20} />
                        </button>
                    </div>
                ) : (
                    <button 
                        onClick={openAuth}
                        className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-bold text-sm border-b-[4px] border-blue-800 active:border-b-0 active:translate-y-[4px] shadow-lg shadow-blue-500/30 transition-all hover:brightness-110"
                    >
                        <UserPlus size={18} />
                        <span className="hidden sm:inline">Create Account</span>
                    </button>
                )}
            </div>
            </div>
        </div>

        <AuthModal 
            isOpen={isAuthModalOpen} 
            onClose={() => setIsAuthModalOpen(false)}
            defaultMode={authMode} 
        />
    </>
  );
};