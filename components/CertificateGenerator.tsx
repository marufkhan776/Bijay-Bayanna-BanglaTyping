import React, { useState, useEffect, useRef } from 'react';
import { UserProgress, LessonResult } from '../types';
import { CURRICULUM } from '../data/curriculum';
import { auth } from '../services/firebase'; // Import auth to get current user
import { ArrowLeft, Printer, Award, Loader2, Star } from 'lucide-react';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';

// --- STYLES FOR FONTS & TEXTURES ---
const GlobalStyles = () => (
  <style>
    {`
      @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;700;900&family=Great+Vibes&family=Playfair+Display:ital,wght@0,400;0,700;1,400&display=swap');
      
      .font-cinzel { font-family: 'Cinzel', serif; }
      .font-script { font-family: 'Great Vibes', cursive; }
      .font-serif { font-family: 'Playfair Display', serif; }

      .bg-gold-gradient {
        background: linear-gradient(135deg, #bf953f 0%, #fcf6ba 40%, #b38728 60%, #fbf5b7 100%);
      }
      
      /* Realistic Paper Texture */
      .texture-paper {
        background-color: #fffbf0;
        background-image: url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.5' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.05'/%3E%3C/svg%3E");
      }
      
      /* Security Pattern */
      .security-pattern {
         background-image: radial-gradient(circle at center, transparent 0%, transparent 60%, rgba(15, 23, 42, 0.03) 100%), repeating-radial-gradient(circle at center, rgba(184, 135, 70, 0.05) 0, rgba(184, 135, 70, 0.05) 1px, transparent 2px, transparent 10px);
      }
    `}
  </style>
);

interface CertificateGeneratorProps {
  progress: UserProgress;
  onBack: () => void;
}

export const CertificateGenerator: React.FC<CertificateGeneratorProps> = ({ progress, onBack }) => {
  const [name, setName] = useState('');
  const [isGenerated, setIsGenerated] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [scale, setScale] = useState(1);
  
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Get current user email
  const userEmail = auth.currentUser?.email || '';

  // Calculate Total Lessons from Curriculum
  const totalLessons = CURRICULUM.reduce((acc, section) => acc + section.lessons.length, 0);

  // Robust Scaling Logic
  useEffect(() => {
    if (!isGenerated) return;

    const calculateScale = () => {
      if (containerRef.current) {
        const containerWidth = containerRef.current.clientWidth;
        const padding = 32;
        const availableWidth = Math.max(300, containerWidth - padding);
        const certOriginalWidth = 1123; // A4 Landscape
        let newScale = availableWidth / certOriginalWidth;
        newScale = Math.min(newScale, 1.0);
        setScale(newScale);
      }
    };

    calculateScale();
    window.addEventListener('resize', calculateScale);
    return () => window.removeEventListener('resize', calculateScale);
  }, [isGenerated]);

  const handleGenerate = () => {
    if (name.trim().length > 0) setIsGenerated(true);
  };

  const handleDownloadPDF = async () => {
    const element = document.getElementById('certificate-container');
    if (!element) return;
    setIsDownloading(true);

    try {
        const canvas = await html2canvas(element, {
            scale: 2, 
            useCORS: true, 
            allowTaint: true,
            backgroundColor: '#fffbf0',
            onclone: (clonedDoc) => {
                const clonedElement = clonedDoc.getElementById('certificate-container');
                if (clonedElement) {
                    clonedElement.style.transform = 'none'; 
                    clonedElement.style.margin = '0';
                }
            }
        });

        const imgData = canvas.toDataURL('image/png');
        const pdf = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' });
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = pdf.internal.pageSize.getHeight();

        pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
        pdf.save(`Bijay_Certificate_${name.replace(/\s+/g, '_')}.pdf`);

    } catch (err) {
        console.error("PDF Generation failed", err);
        alert("Failed to generate PDF. Please try again.");
    } finally {
        setIsDownloading(false);
    }
  };

  // --- STATS CALCULATION (AVERAGES) ---
  const completedLessonsList = Object.values(progress.completedLessons) as LessonResult[];
  
  const avgWpm = completedLessonsList.length > 0
    ? Math.round(completedLessonsList.reduce((acc, l) => acc + l.wpm, 0) / completedLessonsList.length)
    : 0;

  const avgAccuracy = completedLessonsList.length > 0
    ? Math.round(completedLessonsList.reduce((acc, l) => acc + l.accuracy, 0) / completedLessonsList.length)
    : 0;

  const today = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

  return (
    <div className="w-full h-full min-h-screen flex flex-col bg-slate-100 dark:bg-slate-900 overflow-y-auto custom-scrollbar relative z-50">
      <GlobalStyles />
      
      {/* Navigation */}
      <div className="w-full max-w-7xl mx-auto p-4 flex justify-between items-center no-print sticky top-0 z-40 bg-slate-100/90 dark:bg-slate-900/90 backdrop-blur-md">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
        >
          <ArrowLeft size={18} /> Back
        </button>
        
        {isGenerated && (
          <button 
            onClick={handleDownloadPDF}
            disabled={isDownloading}
            className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-xl shadow-lg hover:shadow-emerald-500/30 transition-all active:scale-95 font-bold disabled:opacity-70 disabled:cursor-wait"
          >
            {isDownloading ? <Loader2 size={20} className="animate-spin" /> : <Printer size={20} />} 
            {isDownloading ? 'Processing...' : 'Download PDF'}
          </button>
        )}
      </div>

      <div className="flex-grow flex flex-col items-center justify-start pt-8 pb-20 w-full" ref={containerRef}>
        
        {!isGenerated ? (
          /* Input Step */
          <div className="w-full max-w-lg px-4 mt-10">
            <div className="bg-white dark:bg-slate-800 p-10 rounded-[2rem] shadow-2xl text-center border border-slate-200 dark:border-slate-700 animate-in zoom-in-95 duration-300">
              <div className="w-24 h-24 bg-gradient-to-br from-amber-100 to-amber-50 dark:from-amber-900/40 dark:to-amber-900/10 rounded-full flex items-center justify-center mx-auto mb-6 text-amber-600 dark:text-amber-500 shadow-inner border border-amber-200 dark:border-amber-800">
                <Award size={48} />
              </div>
              <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-2">Completion Certificate</h2>
              <p className="text-slate-500 dark:text-slate-400 mb-8">
                Official documentation of your proficiency in Bijay Bangla typing.
              </p>
              
              <div className="space-y-4">
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter Your Full Name"
                  className="w-full px-6 py-4 rounded-xl bg-slate-50 dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-700 focus:border-amber-500 dark:focus:border-amber-500 outline-none text-xl font-serif text-center text-slate-900 dark:text-white transition-all shadow-inner"
                  autoFocus
                />
                <button
                  onClick={handleGenerate}
                  disabled={name.trim().length === 0}
                  className="w-full py-4 bg-slate-900 dark:bg-slate-700 hover:bg-slate-800 text-white font-bold rounded-xl shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 text-lg"
                >
                  Generate Preview <Star size={18} fill="currentColor" />
                </button>
              </div>
            </div>
          </div>
        ) : (
          /* PREVIEW CONTAINER */
          <div 
            className="relative shadow-2xl transition-all duration-300 ease-out origin-top mt-4"
            style={{ 
              width: `${1123 * scale}px`, 
              height: `${794 * scale}px`,
              boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.4)' 
            }}
          >
            {/* --- CERTIFICATE DOM START --- */}
            <div 
                id="certificate-container" 
                className="absolute top-0 left-0 overflow-hidden origin-top-left texture-paper"
                style={{ 
                    width: '1123px', 
                    height: '794px',
                    transform: `scale(${scale})`
                }}
            >
              
              {/* Layer 1: Security Pattern Background */}
              <div className="absolute inset-0 security-pattern z-0 opacity-50"></div>

              {/* Layer 2: Main Gold Border Frame */}
              <div className="absolute inset-4 z-10 border-[8px] border-double" 
                   style={{ borderColor: '#b88746' }}>
              </div>
              
              {/* Layer 3: Inner Navy Frame */}
              <div className="absolute inset-7 z-10 border-[2px] border-slate-900"></div>

              {/* Layer 4: Ornamental Corners (Gold) */}
              <div className="absolute top-4 left-4 z-20 w-32 h-32 pointer-events-none">
                 <svg viewBox="0 0 100 100" fill="#b88746">
                   <path d="M0 0 L40 0 L40 5 L5 5 L5 40 L0 40 Z" />
                   <path d="M10 10 L30 10 L30 12 L12 12 L12 30 L10 30 Z" opacity="0.6"/>
                 </svg>
              </div>
              <div className="absolute top-4 right-4 z-20 w-32 h-32 pointer-events-none rotate-90">
                 <svg viewBox="0 0 100 100" fill="#b88746"><path d="M0 0 L40 0 L40 5 L5 5 L5 40 L0 40 Z" /><path d="M10 10 L30 10 L30 12 L12 12 L12 30 L10 30 Z" opacity="0.6"/></svg>
              </div>
              <div className="absolute bottom-4 right-4 z-20 w-32 h-32 pointer-events-none rotate-180">
                 <svg viewBox="0 0 100 100" fill="#b88746"><path d="M0 0 L40 0 L40 5 L5 5 L5 40 L0 40 Z" /><path d="M10 10 L30 10 L30 12 L12 12 L12 30 L10 30 Z" opacity="0.6"/></svg>
              </div>
              <div className="absolute bottom-4 left-4 z-20 w-32 h-32 pointer-events-none -rotate-90">
                 <svg viewBox="0 0 100 100" fill="#b88746"><path d="M0 0 L40 0 L40 5 L5 5 L5 40 L0 40 Z" /><path d="M10 10 L30 10 L30 12 L12 12 L12 30 L10 30 Z" opacity="0.6"/></svg>
              </div>

              {/* Layer 5: Main Content */}
              <div className="relative z-30 h-full flex flex-col items-center pt-20 px-24">
                  
                  {/* Header */}
                  <div className="text-center w-full mb-6">
                      <div className="flex items-center justify-center gap-3 mb-4 opacity-90">
                         <Star className="text-[#b88746] fill-[#b88746]" size={16} />
                         <span className="font-cinzel text-sm font-bold tracking-[0.4em] text-slate-500 uppercase">Excellence in Typography</span>
                         <Star className="text-[#b88746] fill-[#b88746]" size={16} />
                      </div>
                      
                      <h1 className="font-cinzel font-black text-6xl tracking-widest text-slate-900 uppercase drop-shadow-sm mb-4">
                        Certificate
                      </h1>
                      
                      <div className="flex items-center justify-center gap-6">
                         <div className="h-[2px] w-24 bg-gradient-to-r from-transparent via-[#b88746] to-transparent"></div>
                         <span className="font-serif italic text-2xl text-[#b88746] font-bold">of Completion</span>
                         <div className="h-[2px] w-24 bg-gradient-to-r from-transparent via-[#b88746] to-transparent"></div>
                      </div>
                  </div>

                  {/* Body Text */}
                  <div className="text-center w-full flex flex-col justify-start">
                      <p className="font-serif text-slate-600 text-lg mb-2">This is to officially certify that</p>
                      
                      {/* Name - Adjusted Size and Container */}
                      <div className="relative py-2 mb-2 w-full flex justify-center">
                          <h2 className="font-script text-[5rem] leading-tight text-slate-800 drop-shadow-md px-8 z-10 relative max-w-[900px] break-words">
                              {name}
                          </h2>
                          {/* Subtle Underline */}
                          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-1/2 h-[1px] bg-slate-300"></div>
                      </div>

                      {/* User Email (Authenticated) */}
                      {userEmail && (
                          <div className="mb-4">
                              <span className="text-sm font-medium text-slate-500 bg-slate-100 px-3 py-1 rounded-full border border-slate-200">
                                  {userEmail}
                              </span>
                          </div>
                      )}

                      <p className="font-serif text-xl text-slate-700 max-w-4xl mx-auto leading-relaxed px-10">
                          has successfully mastered the <strong className="text-slate-900 font-bold">Bijay Bangla Keyboard Layout</strong>. 
                          The recipient has demonstrated professional-grade speed, accuracy, and technical proficiency.
                      </p>
                  </div>

                  {/* Stats Ribbon Strip */}
                  <div className="w-full max-w-4xl mx-auto mt-8 relative">
                      <div className="absolute inset-0 bg-[#b88746] opacity-10 rounded-lg transform skew-x-12"></div>
                      <div className="grid grid-cols-3 gap-8 py-4 px-8 relative z-10">
                          <div className="flex flex-col items-center border-r border-[#b88746]/30">
                              <span className="text-[#b88746] font-bold text-xs uppercase tracking-widest mb-1">Speed</span>
                              <span className="font-cinzel font-bold text-4xl text-slate-900">{avgWpm} <span className="text-sm text-slate-500 font-serif">WPM</span></span>
                          </div>
                          <div className="flex flex-col items-center border-r border-[#b88746]/30">
                              <span className="text-[#b88746] font-bold text-xs uppercase tracking-widest mb-1">Accuracy</span>
                              <span className="font-cinzel font-bold text-4xl text-slate-900">{avgAccuracy}%</span>
                          </div>
                          <div className="flex flex-col items-center">
                              <span className="text-[#b88746] font-bold text-xs uppercase tracking-widest mb-1">Lessons</span>
                              <span className="font-cinzel font-bold text-4xl text-slate-900">
                                {progress.lessonsCompleted} <span className="text-xl text-slate-500 font-serif">/ {totalLessons}</span>
                              </span>
                          </div>
                      </div>
                  </div>

                  {/* ABSOLUTE POSITIONED FOOTER ELEMENTS (To fix cutoff issue) */}
                  
                  {/* Date - Bottom Left */}
                  <div className="absolute bottom-16 left-20 text-center">
                      <div className="font-script text-3xl text-slate-800 px-4 pb-2 border-b border-slate-400 min-w-[200px]">
                          {today}
                      </div>
                      <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500 mt-1 block">Date Issued</span>
                  </div>

                  {/* Realistic 3D Gold Seal - Bottom Center */}
                  <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20">
                      <div className="relative w-40 h-40 flex items-center justify-center">
                          {/* Ribbons */}
                          <div className="absolute bottom-0 bg-[#99702e] w-10 h-24 rotate-[15deg] translate-x-4 shadow-md origin-top">
                            <div className="absolute bottom-0 w-full h-4 bg-[#fffbf0] clip-triangle"></div>
                          </div>
                          <div className="absolute bottom-0 bg-[#b88746] w-10 h-24 -rotate-[15deg] -translate-x-4 shadow-md origin-top"></div>
                          
                          {/* The Seal Body */}
                          <div className="relative w-32 h-32 rounded-full bg-gold-gradient shadow-xl flex items-center justify-center border-4 border-[#8a6225]">
                              <div className="absolute inset-1 border border-[#fcf6ba] rounded-full opacity-50"></div>
                              <div className="absolute inset-2 border-2 border-dashed border-[#8a6225] rounded-full opacity-30"></div>
                              
                              <div className="flex flex-col items-center justify-center text-center transform -rotate-6">
                                  <Award className="text-[#5c4015] drop-shadow-sm mb-1" size={32} />
                                  <span className="font-cinzel font-black text-[10px] text-[#5c4015] tracking-widest leading-tight">OFFICIAL<br/>CERTIFIED<br/>MASTER</span>
                              </div>
                          </div>
                      </div>
                  </div>

                  {/* Signature - Bottom Right */}
                  <div className="absolute bottom-16 right-20 text-center">
                      <div className="font-script text-4xl text-slate-800 px-4 pb-2 border-b border-slate-400 min-w-[200px]">
                          Writter
                      </div>
                      <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500 mt-1 block">Instructor Signature</span>
                  </div>

              </div>
              {/* --- END CERTIFICATE DOM --- */}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};