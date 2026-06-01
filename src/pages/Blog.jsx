import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { HiOutlineSearch, HiOutlineCalendar, HiOutlineUser } from 'react-icons/hi';
import { GiLotus } from 'react-icons/gi';
import { useDebounce } from '../hooks/useDebounce';
import { API_BASE_URL as CENTRAL_API_BASE_URL } from '../config/api';

const API_BASE_URL = `${CENTRAL_API_BASE_URL}/blogs`;

const smooth = { type: 'spring', stiffness: 60, damping: 15 };

export default function BlogPage() {
  const { resolveImage } = useAppContext();
  
  // States
  const [blogs, setBlogs] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const debouncedSearch = useDebounce(searchQuery, 500);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const [loading, setLoading] = useState(true);
  
  // Reset pagination to first page whenever search changes
  useEffect(() => {
    setCurrentPage(1);
  }, [debouncedSearch]);

  // Fetch Blogs
  useEffect(() => {
    const fetchBlogs = async () => {
      setLoading(true);
      try {
        const params = new URLSearchParams({
          page: String(currentPage),
          limit: '9',
        });
        if (debouncedSearch.trim()) params.set('search', debouncedSearch.trim());

        const response = await fetch(`${API_BASE_URL}?${params.toString()}`);
        const data = await response.json();
        if (data.success) {
          setBlogs(data.data.items);
          setTotalPages(data.data.pagination.totalPages);
          setTotalItems(data.data.pagination.total);
        }
      } catch (err) {
        console.error('Failed to load blog posts:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchBlogs();
  }, [currentPage, debouncedSearch]);

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
  };

  return (
    <div className="bg-[#FAF9F6] min-h-screen pt-28 pb-20 relative overflow-hidden text-charcoal">
      {/* Background Soft Orbs */}
      <div className="absolute top-0 right-0 w-150 h-150 bg-primary/4 rounded-full blur-[130px] pointer-events-none -z-10" />
      <div className="absolute bottom-20 left-0 w-120 h-120 bg-accent/3 rounded-full blur-[110px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* --- PAGE HEADER --- */}
        <section className="text-center max-w-2xl mx-auto mb-12 mt-6 sm:mb-16">
          <span className="text-accent font-alt font-medium uppercase tracking-[0.2em] text-xs sm:text-sm">
            Wellness Journal
          </span>
          <h1 className="font-heading text-4xl sm:text-5xl font-bold tracking-tight text-charcoal mt-2">
            The Journal of <span className="text-primary">Mindful Living</span>
          </h1>
          <div className="section-divider mx-auto mt-4 mb-6" />
          <p className="text-charcoal-light text-sm sm:text-base leading-relaxed">
            Nurture your body, mind, and spirit with clinical insights, retreats recommendations, wellness techniques, and stories from our masters.
          </p>
        </section>

        {/* --- CONTROLS: SEARCH --- */}
        <section className="bg-white border border-charcoal/5 rounded-3xl p-6 sm:p-8 shadow-xs mb-10 flex flex-col items-center justify-center gap-6">
          {/* Search bar */}
          <div className="relative w-full max-w-2xl mx-auto">
            <span className="absolute inset-y-0 left-4 flex items-center text-charcoal-light/50">
              <HiOutlineSearch className="text-lg" />
            </span>
            <input 
              type="text"
              placeholder="Search journals by title, keywords or content..."
              value={searchQuery}
              onChange={handleSearchChange}
              className="w-full bg-[#FAF9F6] border border-charcoal/10 rounded-2xl pl-12 pr-4 py-3.5 text-sm text-charcoal placeholder-charcoal/30 focus:outline-none focus:border-accent focus:bg-white transition-all shadow-inner"
            />
          </div>
        </section>

        {/* --- MAIN BLOG GRID --- */}
        <section className="mb-16">
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3, 4, 5, 6].map((item) => (
                <div key={item} className="bg-white rounded-3xl p-4 border border-charcoal/5 shadow-xs flex flex-col justify-between animate-pulse h-[400px]">
                  <div className="aspect-[1.5] bg-slate-100 rounded-2xl w-full" />
                  <div className="space-y-3 p-2 flex-1 mt-4">
                    <div className="h-4 bg-slate-100 rounded w-1/3" />
                    <div className="h-6 bg-slate-100 rounded w-3/4" />
                    <div className="h-3 bg-slate-100 rounded w-full" />
                    <div className="h-3 bg-slate-100 rounded w-4/5" />
                  </div>
                </div>
              ))}
            </div>
          ) : blogs.length === 0 ? (
            <div className="bg-white border border-charcoal/5 rounded-3xl p-16 text-center shadow-xs flex flex-col items-center justify-center max-w-xl mx-auto">
              <GiLotus className="text-accent text-6xl animate-breathe mb-4" />
              <h3 className="font-heading text-xl font-bold text-charcoal mb-2">No Articles Found</h3>
              <p className="text-charcoal-light text-sm">We couldn't find any wellness insights matching your query. Try clearing your filters or testing other keywords!</p>
            </div>
          ) : (
            <motion.div 
              layout
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              <AnimatePresence mode="popLayout">
                {blogs.map((post, i) => (
                  <motion.article
                    key={post.id}
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ ...smooth, delay: i * 0.05 }}
                    className="group cursor-pointer bg-white rounded-3xl border border-charcoal/5 hover:border-primary/20 shadow-[0_4px_24px_rgba(0,0,0,0.01)] hover:shadow-[0_15px_40px_rgba(212,118,78,0.05)] overflow-hidden transition-all duration-500 flex flex-col h-full"
                  >
                    {/* Image Header */}
                    <Link to={`/blog/${post.slug || post.id}`} className="block relative overflow-hidden aspect-[1.5] shrink-0 bg-slate-100">
                      <img
                        src={resolveImage(post.image)}
                        alt={post.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </Link>

                    {/* Meta info & content */}
                    <div className="p-6 flex flex-col flex-1">
                      <div className="flex items-center gap-4 text-xs text-charcoal-light/75 mb-3.5">
                        <span className="flex items-center gap-1"><HiOutlineCalendar className="text-accent text-sm" />{post.date}</span>
                      </div>

                      {/* Title */}
                      <h3 className="font-heading text-xl font-bold text-charcoal mb-3 group-hover:text-primary transition-colors duration-300 line-clamp-2">
                        <Link to={`/blog/${post.slug || post.id}`}>
                          {post.title}
                        </Link>
                      </h3>

                      {/* Excerpt */}
                      <p className="text-charcoal-light text-sm leading-relaxed mb-6 line-clamp-3">
                        {post.excerpt}
                      </p>

                      {/* Bottom author alignment */}
                      <div className="border-t border-charcoal/5 pt-4 mt-auto flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="w-6 h-6 rounded-full overflow-hidden border border-charcoal/10 bg-[#FAF9F6] flex items-center justify-center text-charcoal-light text-xs shrink-0">
                            {post.authorAvatar ? (
                              <img src={post.authorAvatar} alt={post.author} className="w-full h-full object-cover" />
                            ) : (
                              <HiOutlineUser />
                            )}
                          </span>
                          <span className="text-xs font-semibold text-charcoal/80">By {post.author}</span>
                        </div>

                        <Link 
                          to={`/blog/${post.slug || post.id}`}
                          className="text-accent text-xs font-bold flex items-center gap-1 group-hover:gap-1.5 transition-all duration-300"
                        >
                          Read Journal <span className="text-base">→</span>
                        </Link>
                      </div>
                    </div>
                  </motion.article>
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </section>

        {/* --- PAGINATION --- */}
        {!loading && totalPages > 1 && (
          <section className="flex items-center justify-between gap-4 bg-white border border-charcoal/5 rounded-2xl px-6 py-5 shadow-xs">
            <p className="text-xs font-bold uppercase tracking-widest text-charcoal-light/65">
              Showing {blogs.length} of {totalItems} Journal Entries
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={currentPage <= 1}
                onClick={() => {
                  setCurrentPage(prev => Math.max(prev - 1, 1));
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="px-4.5 py-2.5 rounded-xl border border-charcoal/10 text-xs font-bold uppercase tracking-wider disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-50 transition-all cursor-pointer"
              >
                Prev
              </button>
              <button
                type="button"
                disabled={currentPage >= totalPages}
                onClick={() => {
                  setCurrentPage(prev => prev + 1);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="px-4.5 py-2.5 rounded-xl border border-charcoal/10 text-xs font-bold uppercase tracking-wider disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-50 transition-all cursor-pointer"
              >
                Next
              </button>
            </div>
          </section>
        )}

      </div>
    </div>
  );
}
