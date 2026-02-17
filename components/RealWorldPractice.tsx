import React, { useState, useMemo, useRef, useEffect } from 'react';
import { REAL_WORLD_CONTENT, RealWorldArticle } from '../data/realWorldContent';
import { useRealWorldTyping } from '../hooks/useRealWorldTyping';
import { Newspaper, ChevronLeft, ArrowLeft, Globe, Share2, Printer, Menu, ArrowRight, BookOpen, Clock, PenTool, Hash, Laptop, Coffee, FileText } from 'lucide-react';
import clsx from 'clsx';

interface RealWorldPracticeProps {
    onExit: () => void;
}

// Adjusted limits for better page filling - SIGNIFICANTLY INCREASED
const CHARS_PER_PAGE_FIRST = 900;  // More text on first page
const CHARS_PER_PAGE_STD = 2200;   // Much more text on subsequent pages to fill height

// Helper to calculate page ranges without breaking words
const calculatePageRanges = (text: string) => {
    const ranges: { start: number; end: number }[] = [];
    let start = 0;
    let pageIndex = 0;
    
    while (start < text.length) {
        // Dynamic limit based on page index
        const currentLimit = pageIndex === 0 ? CHARS_PER_PAGE_FIRST : CHARS_PER_PAGE_STD;
        let end = Math.min(start + currentLimit, text.length);
        
        // If we are not at the end of text, try to break cleanly
        if (end < text.length) {
            const lastNewline = text.lastIndexOf('\n', end);
            const lastSpace = text.lastIndexOf(' ', end);
            
            // Priority 1: Break at a paragraph (newline) if it's within the last 40% of the page capacity
            // This ensures we don't leave massive gaps but prefer paragraph breaks
            if (lastNewline > start + (currentLimit * 0.6)) {
                end = lastNewline + 1; 
            } 
            // Priority 2: Break at a space if it's within the last 15% (avoiding cut-off words)
            else if (lastSpace > start + (currentLimit * 0.85)) {
                end = lastSpace + 1;
            }
            // Fallback: Hard cut at limit (rare with these settings)
        }
        
        ranges.push({ start, end });
        start = end;
        pageIndex++;
    }
    return ranges;
};

// Theme Configuration
const THEMES = {
    news: {
        id: 'news',
        // Dark Wood Texture
        deskBgClass: "bg-[#2c241b]",
        deskImage: `url("https://www.transparenttextures.com/patterns/wood-pattern.png")`,
        topBarClass: "bg-[#1a1a1a] border-b border-[#333] text-gray-200 shadow-md",
        paperClass: "bg-[#f4f1ea] text-[#1a1a1a] rounded-sm",
        shadowClass: "shadow-[0_20px_50px_rgba(0,0,0,0.5)]",
        mastheadBorder: "border-black",
        headerTitle: "দ্য ডেইলি নিউজ",
        HeaderIcon: Globe,
        accentColor: "text-red-700",
        footerClass: "bg-[#e8e4db] text-[#1a1a1a] border-t border-[#d4d0c7]",
        fontBody: "font-serif",
    },
    editorial: {
        id: 'editorial',
        // Deep Taupe/Stone Texture
        deskBgClass: "bg-[#4a4036]",
        deskImage: `url("https://www.transparenttextures.com/patterns/black-scales.png")`,
        topBarClass: "bg-[#2d241e] border-b border-[#3e3229] text-[#e6dace] shadow-md",
        paperClass: "bg-[#fdfbf7] text-[#2d241e] rounded-sm border-l-4 border-[#8c7b70]",
        shadowClass: "shadow-[0_20px_60px_rgba(0,0,0,0.4)]",
        mastheadBorder: "border-[#8c7b70]",
        headerTitle: "সম্পাদকীয় স্তম্ভ",
        HeaderIcon: FileText,
        accentColor: "text-[#8c7b70]",
        footerClass: "bg-[#f5f0e6] text-[#5d544d] border-t border-[#e6dace]",
        fontBody: "font-serif",
    },
    journal: {
        id: 'journal',
        // Leather Texture
        deskBgClass: "bg-[#5d4037]",
        deskImage: `url("https://www.transparenttextures.com/patterns/leather.png")`,
        topBarClass: "bg-[#3e2723] border-b border-[#4e342e] text-[#d7ccc8] shadow-md",
        paperClass: "bg-[#fff9c4] text-[#4e342e] rounded-[24px] rounded-r-[12px]", // Notebook style
        shadowClass: "shadow-[5px_10px_30px_rgba(0,0,0,0.3)]",
        mastheadBorder: "border-[#8d6e63]",
        headerTitle: "ব্যক্তিগত ডায়েরি",
        HeaderIcon: PenTool,
        accentColor: "text-[#8d6e63]",
        footerClass: "bg-[#fff59d] text-[#5d4037] border-t border-[#fbc02d]",
        fontBody: "font-sans",
    },
    blog: {
        id: 'blog',
        // Modern Geometric (Tech)
        deskBgClass: "bg-slate-200 dark:bg-slate-900",
        deskImage: `url("https://www.transparenttextures.com/patterns/cubes.png")`,
        topBarClass: "bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 shadow-sm",
        paperClass: "bg-[#ffffff] dark:bg-[#1e293b] text-slate-800 dark:text-slate-200 rounded-3xl border border-slate-200 dark:border-slate-700",
        shadowClass: "shadow-[0_0_60px_rgba(59,130,246,0.15)] dark:shadow-[0_0_60px_rgba(59,130,246,0.1)]",
        mastheadBorder: "border-blue-500",
        headerTitle: "ডিজিটাল ব্লগ", // Digital Blog
        HeaderIcon: Laptop,
        accentColor: "text-blue-600 dark:text-blue-400",
        footerClass: "bg-slate-50 dark:bg-[#0f172a] text-slate-500 dark:text-slate-400 border-t border-slate-200 dark:border-slate-800",
        fontBody: "font-sans",
    }
};

// Reader Component
const ArticleReader: React.FC<{ article: RealWorldArticle; onBack: () => void }> = ({ article, onBack }) => {
    
    const theme = THEMES[article.category] || THEMES.news;

    // Construct the full text stream
    const fullTextToType = useMemo(() => {
        let text = article.title + "\n\n";
        if (article.intro) {
            text += article.intro + "\n\n";
        }
        text += article.content;
        return text;
    }, [article]);

    // Pagination Logic
    const pageRanges = useMemo(() => calculatePageRanges(fullTextToType), [fullTextToType]);
    const [currentPage, setCurrentPage] = useState(0);

    // Calculate styling boundaries
    const { titleEnd, introEnd } = useMemo(() => {
        const titleEnd = article.title.length;
        const introStart = titleEnd + 2; 
        const introEnd = article.intro ? introStart + article.intro.length : titleEnd;
        return { titleEnd, introEnd };
    }, [article]);

    const { cursorIndex, pendingChar, isError, wpm, accuracy, progressPercent } = useRealWorldTyping({
        targetText: fullTextToType,
        articleId: article.id
    });

    const activeCharRef = useRef<HTMLSpanElement>(null);
    const scrollContainerRef = useRef<HTMLDivElement>(null);

    // Auto-Page Turn Logic (Follow Cursor)
    useEffect(() => {
        const targetPage = pageRanges.findIndex(range => cursorIndex >= range.start && cursorIndex < range.end);
        // Only switch if the cursor is actually moving forward/backward into a new range
        // We check if targetPage is valid (-1 means cursor is beyond loaded text, usually means finished)
        if (targetPage !== -1 && targetPage !== currentPage) {
            setCurrentPage(targetPage);
        } else if (cursorIndex >= fullTextToType.length && pageRanges.length > 0) {
             setCurrentPage(pageRanges.length - 1);
        }
    }, [cursorIndex, pageRanges]); // Removed currentPage from dependency to allow manual navigation unless typing forces a switch

    // Smooth Scroll
    useEffect(() => {
        if (activeCharRef.current) {
            activeCharRef.current.scrollIntoView({
                behavior: 'smooth',
                block: 'center',
                inline: 'nearest'
            });
        } else {
            scrollContainerRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
        }
    }, [cursorIndex, currentPage]);

    const currentRange = pageRanges[currentPage] || { start: 0, end: 0 };
    const textSlice = fullTextToType.slice(currentRange.start, currentRange.end);

    // --- RENDER LOGIC ---
    const renderTextChunks = () => {
        const elements: React.ReactNode[] = [];
        let buffer = "";
        let currentType: 'typed' | 'future' | null = null;
        let currentStyle: 'title' | 'intro' | 'body' | null = null;

        const flush = (keyPrefix: number) => {
            if (!buffer) return;
            
            let className = "inline transition-colors duration-100 ";
            
            if (currentStyle === 'title') {
                className += "text-3xl sm:text-4xl font-bold leading-tight mb-2 ";
            } else if (currentStyle === 'intro') {
                className += "text-xl sm:text-2xl font-medium leading-relaxed opacity-90 "; 
            } else {
                // Changed from leading-loose to leading-relaxed for better density
                className += "text-lg sm:text-xl leading-relaxed ";
            }

            if (currentType === 'typed') {
                className += "opacity-100 ";
            } else {
                className += "opacity-40 ";
            }

            elements.push(<span key={`${keyPrefix}_chunk`} className={className}>{buffer}</span>);
            buffer = "";
        };

        for (let i = 0; i < textSlice.length; i++) {
            const globalIdx = currentRange.start + i;
            const char = textSlice[i];

            let style: 'title' | 'intro' | 'body' = 'body';
            if (globalIdx < titleEnd) style = 'title';
            else if (globalIdx < introEnd) style = 'intro';

            const isCursor = globalIdx === cursorIndex;
            const isNewline = char === '\n';

            if (isCursor || isNewline || (currentStyle !== null && style !== currentStyle)) {
                flush(globalIdx);
            }

            if (isNewline) {
                elements.push(<span key={`${globalIdx}_br`} className="block w-full h-4 content-['']"></span>);
                currentType = null;
                currentStyle = null; 
                continue;
            }

            if (isCursor) {
                const pending = pendingChar !== null;
                let cursorClass = "inline-block ";
                
                if (style === 'title') cursorClass += "text-3xl sm:text-4xl font-bold ";
                else if (style === 'intro') cursorClass += "text-xl sm:text-2xl font-medium ";
                else cursorClass += "text-lg sm:text-xl ";

                if (isError) {
                    cursorClass += "bg-red-500 text-white rounded-sm";
                } else {
                    cursorClass += "bg-yellow-400 text-black rounded-sm shadow-sm scale-110 px-[1px]";
                }

                if (pending) cursorClass += " border-b-4 border-orange-500";

                elements.push(
                    <span key={`${globalIdx}_cursor`} ref={activeCharRef} className={cursorClass}>
                        {pending ? pendingChar : char}
                    </span>
                );
                currentType = null; 
                currentStyle = null; 
                continue;
            }

            const type = globalIdx < cursorIndex ? 'typed' : 'future';
            if (currentType !== null && type !== currentType) {
                flush(globalIdx);
            }

            currentType = type;
            currentStyle = style;
            buffer += char;
        }
        flush(textSlice.length + currentRange.start);
        return elements;
    };

    const HeaderIcon = theme.HeaderIcon;

    return (
        <div className="flex flex-col h-full overflow-hidden font-sans relative z-50">
             
             {/* 1. Top Navigation Bar - Themed */}
             <div className={clsx("flex-none p-3 flex items-center justify-between z-30 transition-colors duration-500", theme.topBarClass)}>
                 <div className="flex items-center gap-4">
                     <button 
                        onClick={onBack}
                        className="flex items-center gap-2 px-3 py-2 hover:bg-black/10 dark:hover:bg-white/10 rounded-lg transition-colors"
                     >
                         <ArrowLeft size={18} />
                         <span className="text-sm font-bold uppercase tracking-wider hidden sm:inline">Back to Desk</span>
                     </button>
                 </div>

                 {/* Live Stats HUD */}
                 <div className="flex items-center gap-6 bg-black/10 dark:bg-white/10 px-6 py-2 rounded-full border border-black/5 dark:border-white/5">
                     <div className="flex flex-col items-center">
                         <div className="text-[10px] opacity-60 font-bold uppercase tracking-widest">Speed</div>
                         <div className="text-lg font-mono font-bold leading-none">{wpm} <span className="text-[10px] opacity-60">WPM</span></div>
                     </div>
                     <div className="w-px h-6 bg-current opacity-20"></div>
                     <div className="flex flex-col items-center">
                         <div className="text-[10px] opacity-60 font-bold uppercase tracking-widest">Accuracy</div>
                         <div className={clsx("text-lg font-mono font-bold leading-none", accuracy >= 95 ? "text-emerald-500" : "text-amber-500")}>
                             {accuracy}%
                         </div>
                     </div>
                     <div className="w-px h-6 bg-current opacity-20"></div>
                     <div className="flex flex-col items-center w-24">
                          <div className="text-[10px] opacity-60 font-bold uppercase tracking-widest w-full flex justify-between">
                              <span>Done</span>
                              <span>{progressPercent}%</span>
                          </div>
                          <div className="w-full h-1 bg-current opacity-20 rounded-full overflow-hidden mt-1">
                              <div 
                                className="h-full bg-current transition-all duration-300"
                                style={{ width: `${progressPercent}%` }}
                              ></div>
                          </div>
                     </div>
                 </div>
             </div>

             {/* 2. Scrollable Desk Area with Dynamic Background */}
             <div 
                className={clsx(
                    "flex-grow overflow-hidden flex justify-center py-6 px-4 relative transition-all duration-700",
                    theme.deskBgClass
                )}
                style={{ backgroundImage: theme.deskImage }}
             >
                 
                 {/* 3. The Paper/Container with Dynamic Theme */}
                 <div className={clsx(
                     "w-full max-w-4xl flex flex-col font-serif h-full max-h-full overflow-hidden relative transition-all duration-500",
                     theme.paperClass,
                     theme.shadowClass
                 )}>
                     
                     {/* Paper Header / Masthead (Only on Page 1) */}
                     {currentPage === 0 && (
                         <div className="flex-none px-8 pt-8 pb-4 flex flex-col items-center">
                             <div className={clsx("w-full flex justify-between items-center text-[10px] font-bold uppercase tracking-widest border-b pb-2 mb-4 opacity-60", theme.mastheadBorder)}>
                                 <span>Vol. {new Date().getFullYear()}.{new Date().getMonth() + 1}</span>
                                 <span className="flex items-center gap-2"><HeaderIcon size={12} /> {theme.headerTitle}</span>
                                 <span>BDT 10.00</span>
                             </div>
                             
                             <h1 className="text-4xl sm:text-6xl font-black font-bangla text-center tracking-tighter leading-none mb-3 opacity-90">
                                 {article.title}
                             </h1>
                             
                             {/* Meta Data Line */}
                             <div className={clsx("w-full flex justify-between items-center border-t border-b py-2 mt-2", theme.mastheadBorder)}>
                                 <div className={clsx("flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider", theme.accentColor)}>
                                     {article.category === 'news' && <span className="bg-red-100 dark:bg-red-900/30 px-2 py-0.5 rounded-sm">Breaking</span>}
                                     <span>{article.source}</span>
                                 </div>
                                 <div className="flex gap-4 opacity-40">
                                    <Share2 size={14} />
                                    <Printer size={14} />
                                    <Menu size={14} />
                                 </div>
                             </div>
                         </div>
                     )}

                     {/* Content Scroll Area */}
                     <div ref={scrollContainerRef} className="flex-grow overflow-y-auto custom-scrollbar px-8 sm:px-12 py-6">
                         
                         {/* Image (Only on Page 1) */}
                         {currentPage === 0 && article.imageUrl && (
                             <div className="mb-8 relative group w-full">
                                 <div className={clsx("w-full h-48 sm:h-64 overflow-hidden border-2 shadow-inner rounded-md", theme.mastheadBorder)}>
                                     <img 
                                        src={article.imageUrl} 
                                        alt="Article" 
                                        className="w-full h-full object-cover grayscale-[10%] group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                                        onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                                     />
                                 </div>
                                 <div className="mt-1 text-[9px] opacity-50 font-sans text-right uppercase tracking-wider">
                                     Photo: Stock / Unsplash
                                 </div>
                             </div>
                         )}

                         {/* THE TYPING AREA - GROUPED RENDERING */}
                         <div 
                            className={clsx("whitespace-pre-wrap select-none font-bangla text-justify", theme.fontBody)}
                            style={{ fontVariantLigatures: 'normal' }}
                         >
                             {currentPage > 0 && (
                                 <h2 className="text-xl font-bold mb-4 opacity-50 border-b border-dashed pb-2">{article.title} (Cont.)</h2>
                             )}
                             {renderTextChunks()}
                         </div>
                         
                         {/* End of Article Symbol (Only on Last Page) */}
                         {currentPage === pageRanges.length - 1 && (
                             <div className="flex justify-center mt-12 mb-8">
                                 <div className="w-24 h-1 rounded-full bg-current opacity-20"></div>
                             </div>
                         )}
                         
                         <div className="h-20"></div>
                     </div>

                     {/* Footer / Pagination Controls */}
                     <div className={clsx("flex-none p-4 flex justify-between items-center text-xs font-bold uppercase tracking-widest relative z-20", theme.footerClass)}>
                         <button 
                            onClick={() => setCurrentPage(p => Math.max(0, p - 1))}
                            disabled={currentPage === 0}
                            className="flex items-center gap-1 px-3 py-2 rounded hover:bg-black/5 dark:hover:bg-white/5 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                         >
                             <ChevronLeft size={14} /> Previous
                         </button>

                         <span className="opacity-60">Page {currentPage + 1} of {pageRanges.length}</span>

                         <button 
                            onClick={() => setCurrentPage(p => Math.min(pageRanges.length - 1, p + 1))}
                            disabled={currentPage === pageRanges.length - 1}
                            className="flex items-center gap-1 px-3 py-2 rounded hover:bg-black/5 dark:hover:bg-white/5 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                         >
                             Next <ArrowRight size={14} />
                         </button>
                     </div>
                 </div>
             </div>
        </div>
    );
};

export const RealWorldPractice: React.FC<RealWorldPracticeProps> = ({ onExit }) => {
  const [activeTab, setActiveTab] = useState<'news' | 'editorial' | 'journal' | 'blog'>('news');
  const [selectedArticleId, setSelectedArticleId] = useState<string | null>(null);

  const filteredArticles = useMemo(() => 
    REAL_WORLD_CONTENT.filter(a => a.category === activeTab), 
  [activeTab]);

  const selectedArticle = useMemo(() => 
    REAL_WORLD_CONTENT.find(a => a.id === selectedArticleId),
  [selectedArticleId]);

  if (selectedArticle) {
      return <ArticleReader article={selectedArticle} onBack={() => setSelectedArticleId(null)} />;
  }

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 h-full flex flex-col overflow-y-auto custom-scrollbar relative z-10">
       
       {/* Dashboard Header */}
       <div className="mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white/80 dark:bg-slate-950/80 p-6 rounded-[2rem] backdrop-blur-sm border border-slate-200 dark:border-slate-800 shadow-sm">
           <div>
               <h1 className="text-4xl font-black text-slate-900 dark:text-white mb-2 tracking-tight">Real World Practice</h1>
               <p className="text-lg text-slate-500 dark:text-slate-400">Master typing with authentic content from news, journals, and blogs.</p>
           </div>
           <button 
                onClick={onExit}
                className="flex items-center gap-2 px-5 py-2.5 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-bold rounded-xl hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors border border-slate-200 dark:border-slate-700"
           >
               <ArrowLeft size={18} />
               Main Menu
           </button>
       </div>

       {/* Category Tabs */}
       <div className="flex flex-wrap justify-center sm:justify-start gap-4 mb-8">
           <button 
                onClick={() => setActiveTab('news')}
                className={clsx(
                    "flex items-center gap-2 px-6 py-3 rounded-2xl font-bold transition-all border-b-4 active:border-b-0 active:translate-y-1",
                    activeTab === 'news' 
                        ? "bg-blue-600 border-blue-800 text-white shadow-lg shadow-blue-500/30" 
                        : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
                )}
            >
                <Newspaper size={20} /> News
           </button>
           <button 
                onClick={() => setActiveTab('editorial')}
                className={clsx(
                    "flex items-center gap-2 px-6 py-3 rounded-2xl font-bold transition-all border-b-4 active:border-b-0 active:translate-y-1",
                    activeTab === 'editorial' 
                        ? "bg-stone-600 border-stone-800 text-white shadow-lg shadow-stone-500/30" 
                        : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
                )}
            >
                <FileText size={20} /> Editorial
           </button>
           <button 
                onClick={() => setActiveTab('journal')}
                className={clsx(
                    "flex items-center gap-2 px-6 py-3 rounded-2xl font-bold transition-all border-b-4 active:border-b-0 active:translate-y-1",
                    activeTab === 'journal' 
                        ? "bg-amber-500 border-amber-700 text-white shadow-lg shadow-amber-500/30" 
                        : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
                )}
            >
                <BookOpen size={20} /> Journal
           </button>
           <button 
                onClick={() => setActiveTab('blog')}
                className={clsx(
                    "flex items-center gap-2 px-6 py-3 rounded-2xl font-bold transition-all border-b-4 active:border-b-0 active:translate-y-1",
                    activeTab === 'blog' 
                        ? "bg-purple-600 border-purple-800 text-white shadow-lg shadow-purple-500/30" 
                        : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
                )}
            >
                <Laptop size={20} /> Blog
           </button>
       </div>

       {/* Article Grid */}
       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pb-20">
           {filteredArticles.map(article => {
               const fullTextLength = article.title.length + (article.intro ? article.intro.length + 4 : 2) + article.content.length;
               const savedProgress = parseInt(localStorage.getItem(`rw_progress_${article.id}`) || '0', 10);
               const percent = Math.min(100, Math.round((savedProgress / fullTextLength) * 100));

               return (
                   <button 
                        key={article.id}
                        onClick={() => setSelectedArticleId(article.id)}
                        className="bg-white/90 dark:bg-slate-900/90 backdrop-blur-md rounded-[2rem] p-0 text-left border-b-4 border-slate-200 dark:border-slate-800 hover:border-blue-400 dark:hover:border-blue-600 hover:shadow-xl transition-all group relative overflow-hidden flex flex-col h-full"
                   >
                        {/* Preview Image */}
                        <div className="h-48 w-full bg-slate-200 dark:bg-slate-800 relative overflow-hidden">
                            {article.imageUrl ? (
                                <>
                                    <img 
                                        src={article.imageUrl} 
                                        alt={article.title} 
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                                </>
                            ) : (
                                <div className="w-full h-full flex items-center justify-center text-slate-300 dark:text-slate-700 bg-slate-100 dark:bg-slate-800">
                                    <Newspaper size={64} className="opacity-20" />
                                </div>
                            )}
                            <div className="absolute bottom-3 left-4 right-4">
                                <span className="text-[10px] font-bold text-white/90 bg-black/40 px-2 py-1 rounded backdrop-blur-md uppercase tracking-wider block w-fit mb-1 shadow-sm border border-white/10">
                                    {article.source}
                                </span>
                            </div>
                        </div>

                        <div className="p-6 flex flex-col flex-grow">
                            <h3 className="text-xl font-bold font-bangla text-slate-800 dark:text-white mb-3 line-clamp-2 leading-tight group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                                {article.title}
                            </h3>
                            
                            <p className="text-slate-500 dark:text-slate-400 text-sm line-clamp-3 mb-6 font-bangla opacity-90 leading-relaxed flex-grow">
                                {article.intro || article.content}
                            </p>

                            <div className="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden mb-2 mt-auto">
                                <div 
                                    className={clsx("h-full transition-all duration-500", percent === 100 ? "bg-emerald-500" : "bg-blue-500")}
                                    style={{ width: `${percent}%` }}
                                ></div>
                            </div>
                            <div className="flex justify-between items-center text-xs font-bold text-slate-400">
                                <span>{percent}% Complete</span>
                                <span className="text-blue-500 group-hover:underline flex items-center gap-1">
                                    {percent > 0 ? "Resume" : "Start Reading"} <ChevronLeft size={12} className="rotate-180" />
                                </span>
                            </div>
                        </div>
                   </button>
               );
           })}
       </div>
    </div>
  );
};
