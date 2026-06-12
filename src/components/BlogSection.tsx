import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Clock, Calendar, ArrowRight, User, X, Sparkles, FolderOpen, Heart, ThumbsUp } from 'lucide-react';
import { BLOG_DATA } from '../data/travelData';
import { BlogItem } from '../types';

export default function BlogSection() {
  const [activeArticle, setActiveArticle] = useState<BlogItem | null>(null);
  const [likes, setLikes] = useState<Record<string, number>>({});
  const [likedList, setLikedList] = useState<string[]>([]);

  const handleLike = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (likedList.includes(id)) {
      setLikedList(likedList.filter(item => item !== id));
      setLikes({ ...likes, [id]: (likes[id] || 0) - 1 });
    } else {
      setLikedList([...likedList, id]);
      setLikes({ ...likes, [id]: (likes[id] || 0) + 1 });
    }
  };

  return (
    <section id="blogs" className="py-20 md:py-28 bg-white text-slate-900 scroll-mt-10 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-amber-600 text-xs font-bold uppercase tracking-widest bg-amber-50 border border-amber-200/50 px-3.5 py-1.5 rounded-full inline-block">
            Travel Journal
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mt-3 text-slate-950 font-sans">
            Unpacking travel tips & Expert secrets
          </h2>
          <div className="h-1 w-20 bg-amber-500 mx-auto mt-4 rounded-full" />
        </div>

        {/* Blog Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" id="blog-grid">
          {BLOG_DATA.map((blog, idx) => (
            <motion.div
              key={blog.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              viewport={{ once: true, margin: '-50px' }}
              onClick={() => setActiveArticle(blog)}
              className="bg-white border border-slate-100 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between cursor-pointer group"
              id={`blog-card-${blog.id}`}
            >
              
              {/* Card Photo header */}
              <div className="relative h-56 overflow-hidden">
                <img
                  src={blog.image}
                  alt={blog.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                
                {/* Visual Accent Category Pill */}
                <span className="absolute top-4 left-4 bg-slate-950/85 backdrop-blur-md border border-white/10 text-amber-400 text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-lg">
                  {blog.category}
                </span>

                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent" />
              </div>

              {/* Card Content body */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center space-x-4 mb-3 text-slate-400 text-xs font-semibold">
                    <div className="flex items-center space-x-1.5">
                      <Calendar size={13} className="text-amber-500" />
                      <span>{blog.date}</span>
                    </div>
                    <div className="flex items-center space-x-1.5">
                      <Clock size={13} className="text-amber-500" />
                      <span>{blog.readTime} read</span>
                    </div>
                  </div>

                  <h3 className="font-extrabold text-slate-950 text-base sm:text-lg mb-2 line-clamp-2 leading-snug group-hover:text-amber-600 transition-colors">
                    {blog.title}
                  </h3>

                  <p className="text-slate-500 text-xs sm:text-sm leading-relaxed mb-6 line-clamp-2">
                    {blog.excerpt}
                  </p>
                </div>

                {/* Bottom line */}
                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <div className="flex items-center space-x-2 text-slate-600 text-xs font-medium">
                    <User size={14} className="text-amber-400" />
                    <span className="line-clamp-1">{blog.author}</span>
                  </div>

                  {/* Likes counter indicator */}
                  <div className="flex items-center space-x-3">
                    <button
                      onClick={(e) => handleLike(blog.id, e)}
                      className="flex items-center space-x-1 hover:text-red-500 transition-colors"
                    >
                      <ThumbsUp 
                        size={14} 
                        className={likedList.includes(blog.id) ? 'fill-red-500 text-red-500' : 'text-slate-400'} 
                      />
                      <span className="text-xs text-slate-400 font-bold">{likes[blog.id] || 8 + idx * 5}</span>
                    </button>

                    <span className="text-xs font-bold text-amber-600 group-hover:translate-x-1 transition-transform inline-flex items-center space-x-1">
                      <span>Read</span>
                      <ArrowRight size={12} />
                    </span>
                  </div>
                </div>

              </div>

            </motion.div>
          ))}
        </div>

        {/* Article Full-Read Modal Backdrop */}
        <AnimatePresence>
          {activeArticle && (
            <div 
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-sm"
              id="blog-reader-modal"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 15 }}
                className="bg-white text-slate-900 rounded-3xl overflow-hidden max-w-2xl w-full relative shadow-2xl max-h-[90vh] flex flex-col"
              >
                {/* Close Button top */}
                <button
                  onClick={() => setActiveArticle(null)}
                  className="absolute top-4 right-4 bg-slate-950/40 text-white hover:bg-slate-950/80 p-2 rounded-full transition-colors z-10"
                  id="close-reader"
                >
                  <X size={18} />
                </button>

                {/* Banner Photo Cover */}
                <div className="relative h-64 overflow-hidden shrink-0">
                  <img
                    src={activeArticle.image}
                    alt={activeArticle.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-amber-400 bg-amber-400/10 border border-amber-400/20 px-2 py-0.5 rounded-md flex items-center space-x-1 w-fit mb-2">
                      <FolderOpen size={10} />
                      <span>{activeArticle.category}</span>
                    </span>
                    <h3 className="text-xl md:text-2xl font-extrabold tracking-tight">{activeArticle.title}</h3>
                  </div>
                </div>

                {/* Content body containing text elements */}
                <div className="flex-1 p-6 md:p-8 overflow-y-auto space-y-4">
                  <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-400 border-b border-slate-100 pb-3">
                    <div className="flex items-center space-x-1">
                      <Calendar size={13} className="text-amber-500" />
                      <span>Published: {activeArticle.date}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Clock size={13} className="text-amber-500" />
                      <span>Read scale: {activeArticle.readTime} read time</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <User size={13} className="text-amber-500" />
                      <span>Author: {activeArticle.author}</span>
                    </div>
                  </div>

                  <p className="text-slate-800 text-sm leading-relaxed font-sans first-letter:text-4xl first-letter:font-extrabold first-letter:text-amber-600 first-letter:mr-1.5 first-letter:float-left pt-2">
                    {activeArticle.content}
                  </p>

                  <div className="p-4 bg-amber-50 border border-amber-200/50 rounded-2xl flex items-center space-x-3 text-slate-700 text-xs">
                    <Sparkles size={20} className="text-amber-500 shrink-0" />
                    <p>Have an ambition concerning this theme? Please contact MR Tours consulting help desk directly to organize customized itineraries according to best conditions!</p>
                  </div>
                </div>

                {/* Footer Modal Options */}
                <div className="p-4 border-t border-slate-100 bg-slate-50 flex items-center justify-between shrink-0">
                  <button
                    onClick={(e) => handleLike(activeArticle.id, e)}
                    className="flex items-center space-x-1.5 px-4 py-2 border border-slate-200 hover:bg-slate-100 rounded-xl transition-all cursor-pointer text-xs font-bold"
                  >
                    <ThumbsUp size={14} className={likedList.includes(activeArticle.id) ? 'fill-red-500 text-red-500' : 'text-slate-500'} />
                    <span>Recommend ({likes[activeArticle.id] || 8})</span>
                  </button>

                  <button
                    onClick={() => setActiveArticle(null)}
                    className="px-6 py-2 bg-slate-900 text-amber-400 font-bold text-xs uppercase tracking-wider rounded-xl hover:bg-slate-800 transition-colors cursor-pointer"
                  >
                    Close Reading
                  </button>
                </div>

              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
