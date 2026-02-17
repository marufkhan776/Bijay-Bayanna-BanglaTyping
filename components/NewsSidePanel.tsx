
import React, { useState, useMemo } from 'react';
import { NewsArticle } from '../types';
import clsx from 'clsx';
import { Newspaper, ChevronRight, ArrowLeft, Filter } from 'lucide-react';

interface NewsSidePanelProps {
  articles: NewsArticle[];
  selectedArticle: NewsArticle | null;
  onSelectArticle: (article: NewsArticle) => void;
  onBackToFeed: () => void;
}

export const NewsSidePanel: React.FC<NewsSidePanelProps> = ({
  articles,
  selectedArticle,
  onSelectArticle,
  onBackToFeed
}) => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  
  // Extract unique categories
  const categories = useMemo(() => {
      const cats = Array.from(new Set(articles.map(a => a.category)));
      cats.sort();
      return ['All', ...cats];
  }, [articles]);

  // Filter articles
  const filteredArticles = useMemo(() => {
      if (activeCategory === 'All') return articles;
      return articles.filter(a => a.category === activeCategory);
  }, [articles, activeCategory]);

  // VIEW: Full Article (Source for typing)
  if (selectedArticle) {
    return (
      <div className="flex flex-col h-full bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800">
        {/* Header */}
        <div className="flex items-center gap-2 p-4 border-b border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-950">
          <button 
            onClick={onBackToFeed}
            className="p-2 hover:bg-slate-200 dark:hover:bg-slate-800 rounded-full transition-colors text-slate-500 dark:text-slate-400"
            title="Back to News Feed"
          >
            <ArrowLeft size={20} />
          </button>
          <span className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
             Source Text
          </span>
        </div>

        {/* Content (Scrollable) */}
        <div className="flex-grow overflow-y-auto p-6 custom-scrollbar">
           <div className="prose dark:prose-invert max-w-none font-bangla">
             {/* Headline */}
             <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-4 leading-snug">
               {selectedArticle.headline}
             </h1>
             
             {/* Dateline */}
             <div className="text-sm font-bold text-slate-500 dark:text-slate-400 mb-4 uppercase tracking-wide">
               {selectedArticle.dateline}
             </div>

             {/* Body */}
             <div className="text-lg text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-wrap">
               {selectedArticle.body}
             </div>
           </div>
        </div>
      </div>
    );
  }

  // VIEW: News Feed List
  return (
    <div className="flex flex-col h-full bg-slate-50 dark:bg-slate-950 border-l border-slate-200 dark:border-slate-800">
       {/* Title Header */}
       <div className="p-4 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2">
            <Newspaper size={20} className="text-slate-500 dark:text-slate-400" />
            <h3 className="font-bold text-slate-700 dark:text-slate-200">News Feed</h3>
          </div>
          <span className="text-xs text-slate-400 font-medium bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded-full">
            {filteredArticles.length} items
          </span>
       </div>

       {/* Category Filter Bar */}
       <div className="px-4 py-3 bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 shrink-0">
          <div className="flex items-center gap-2 mb-2 text-xs font-bold text-slate-400 uppercase tracking-wider">
            <Filter size={12} />
            <span>Filter by Topic</span>
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2 custom-scrollbar mask-gradient-right">
              {categories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={clsx(
                        "px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all border",
                        activeCategory === cat 
                            ? "bg-blue-600 text-white border-blue-600 shadow-sm" 
                            : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-700 hover:border-blue-400 dark:hover:border-slate-500"
                    )}
                  >
                      {cat}
                  </button>
              ))}
          </div>
       </div>

       {/* Article List */}
       <div className="flex-grow overflow-y-auto p-2 custom-scrollbar">
          <div className="flex flex-col gap-2">
            {filteredArticles.length > 0 ? (
                filteredArticles.map(article => (
                <button
                    key={article.id}
                    onClick={() => onSelectArticle(article)}
                    className={clsx(
                    "text-left p-4 rounded-xl border transition-all group relative overflow-hidden",
                    "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-blue-400 dark:hover:border-blue-600 hover:shadow-md"
                    )}
                >
                    <span className="absolute top-3 right-3 text-[10px] font-bold uppercase tracking-wider px-2 py-1 bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 rounded-full">
                    {article.category}
                    </span>
                    
                    <h4 className="font-bangla font-bold text-lg text-slate-800 dark:text-slate-200 pr-16 mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {article.headline}
                    </h4>
                    
                    <p className="font-bangla text-sm text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
                    {article.body}
                    </p>

                    <div className="mt-3 flex items-center text-xs font-medium text-blue-600 dark:text-blue-400 opacity-0 group-hover:opacity-100 transition-opacity">
                    Start Typing <ChevronRight size={14} />
                    </div>
                </button>
                ))
            ) : (
                <div className="flex flex-col items-center justify-center py-12 text-slate-400">
                    <Filter size={32} className="mb-2 opacity-20" />
                    <p className="text-sm">No articles found in this category.</p>
                </div>
            )}
          </div>
       </div>
    </div>
  );
};
