import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { 
  HiOutlineArrowLeft, 
  HiOutlineCalendar, 
  HiOutlineUser,
  HiOutlineShare,
  HiCheck
} from 'react-icons/hi';
import { GiLotus } from 'react-icons/gi';
import { useAppContext } from '../context/AppContext';
import CTASection from '../components/CTASection';
import { API_BASE_URL as CENTRAL_API_BASE_URL } from '../config/api';

const API_BASE_URL = `${CENTRAL_API_BASE_URL}/blogs`;

const smooth = { type: 'spring', stiffness: 90, damping: 20 };

export default function BlogDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { resolveImage } = useAppContext();
  
  // States
  const [post, setPost] = useState(null);
  const [relatedPosts, setRelatedPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  // Fetch blog detail and related entries
  useEffect(() => {
    const fetchBlogDetails = async () => {
      setLoading(true);
      setError('');
      try {
        // 1. Attempt lookup by slug first
        let response = await fetch(`${API_BASE_URL}/slug/${id}`);
        let data = await response.json();
        
        if (!response.ok || !data.success) {
          // 2. Fallback to ID lookup
          response = await fetch(`${API_BASE_URL}/${id}`);
          data = await response.json();
        }
        
        if (response.ok && data.success) {
          setPost(data.data);
          // Fetch related entries from the same category
          fetchRelated(data.data.categoryId, data.data.id);
        } else {
          setError(data.message || 'Article not found');
        }
      } catch (err) {
        console.error('Failed to load blog details:', err);
        setError('Connection error. Failed to load article.');
      } finally {
        setLoading(false);
      }
    };

    fetchBlogDetails();
  }, [id]);

  const fetchRelated = async (categoryId, currentId) => {
    try {
      const response = await fetch(`${API_BASE_URL}?categoryId=${categoryId}&limit=5`);
      const data = await response.json();
      if (data.success && data.data && data.data.items) {
        const filtered = data.data.items
          .filter((item) => Number(item.id) !== Number(currentId))
          .slice(0, 2);
        setRelatedPosts(filtered);
      }
    } catch (err) {
      console.error('Failed to load related blog posts:', err);
    }
  };

  // Scroll to top on load or when post changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [id]);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#FAF9F6] pt-40 pb-20 flex flex-col items-center justify-center">
        <GiLotus className="text-accent text-6xl animate-breathe mb-6" />
        <p className="text-charcoal-light text-xs font-bold uppercase tracking-widest animate-pulse">Loading wellness insights...</p>
      </div>
    );
  }

  if (error || !post) {
    return (
      <div className="min-h-screen bg-[#FAF9F6] pt-40 pb-20 flex flex-col items-center justify-center text-center px-4">
        <GiLotus className="text-accent text-6xl animate-breathe mb-4" />
        <h2 className="font-heading text-3xl font-bold text-charcoal mb-2">Article Not Found</h2>
        <p className="text-charcoal-light mb-8 max-w-md">{error || 'The wellness insights you are searching for might have found another sanctuary.'}</p>
        <button 
          onClick={() => navigate('/blog')}
          className="px-6 py-3 rounded-full bg-primary text-white font-semibold hover:bg-accent transition-colors shadow-lg cursor-pointer flex items-center gap-2"
        >
          <HiOutlineArrowLeft /> Back to Blogs
        </button>
      </div>
    );
  }

  return (
    <div className="bg-[#FAF9F6] min-h-screen text-charcoal relative overflow-hidden">
      
      {/* Background Elegant Ambient Orbs */}
      <div className="absolute top-0 right-0 w-150 h-150 bg-accent/3 rounded-full blur-[120px] pointer-events-none -z-10" />
      <div className="absolute top-1/3 -left-10 w-100 h-100 bg-primary/2 rounded-full blur-[100px] pointer-events-none -z-10" />

      {/* --- FLOATING BACK BUTTON --- */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 pt-32 sm:pt-36">
        <Link 
          to="/blog"
          className="inline-flex items-center gap-2 text-sm text-charcoal-light hover:text-accent font-semibold transition-colors duration-300 group"
        >
          <span className="w-8 h-8 rounded-full bg-white border border-charcoal/10 flex items-center justify-center shadow-sm group-hover:bg-accent group-hover:text-white group-hover:border-accent transition-all duration-300">
            <HiOutlineArrowLeft />
          </span>
          Back to Journal
        </Link>
      </div>

      {/* --- HERO ARTICLE HEADER SECTION --- */}
      <section className="max-w-4xl mx-auto px-6 sm:px-8 pt-8 pb-12 sm:pb-16 text-center">

        {/* Title */}
        <motion.h1 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-charcoal leading-[1.15] mb-6 tracking-tight max-w-3xl mx-auto"
        >
          {post.title}
        </motion.h1>

        {/* Article Meta */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap items-center justify-center gap-5 sm:gap-6 text-xs sm:text-sm text-charcoal-light border-y border-charcoal/10 py-4 max-w-2xl mx-auto"
        >
          {/* Author Name */}
          <div className="flex items-center gap-2">
            <span className="w-7 h-7 rounded-full overflow-hidden border border-charcoal/10 bg-cream flex items-center justify-center text-charcoal/60">
              {post.authorAvatar ? (
                <img src={post.authorAvatar} alt={post.author} className="w-full h-full object-cover" />
              ) : (
                <HiOutlineUser />
              )}
            </span>
            <span className="font-semibold text-charcoal">By {post.author}</span>
          </div>

          <div className="hidden sm:block w-1.5 h-1.5 rounded-full bg-charcoal/20" />

          {/* Date */}
          <div className="flex items-center gap-1.5">
            <HiOutlineCalendar className="text-accent text-base" />
            <span>{post.date}</span>
          </div>
        </motion.div>
      </section>

      {/* --- MAIN HERO COVER IMAGE --- */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 mb-16 sm:mb-20">
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="w-full aspect-video sm:aspect-[2.1] rounded-4xl overflow-hidden shadow-2xl relative bg-slate-100"
        >
          <img 
            src={resolveImage(post.image)} 
            alt={post.title} 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-linear-to-t from-charcoal/30 to-transparent" />
        </motion.div>
      </section>

      {/* --- DETAILED ARTICLE LAYOUT --- */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 sm:gap-16 pb-20 relative">
        
        {/* Left Side: Floating Share Tools */}
        <div className="lg:col-span-2 lg:sticky lg:top-36 h-fit flex lg:flex-col gap-4 items-center justify-center lg:justify-start border-b lg:border-b-0 pb-6 lg:pb-0">
          <span className="text-[10px] text-charcoal-light font-alt font-bold tracking-[0.2em] uppercase lg:mb-2">
            Share Journal
          </span>
          <button 
            onClick={handleCopyLink}
            className={`w-10 h-10 rounded-full border transition-all duration-300 flex items-center justify-center text-base shadow-sm cursor-pointer ${
              copied 
                ? 'bg-primary border-primary text-white' 
                : 'bg-white border-charcoal/10 text-charcoal-light hover:border-accent hover:text-accent hover:scale-105'
            }`}
            title="Copy Article URL"
          >
            {copied ? <HiCheck /> : <HiOutlineShare />}
          </button>
        </div>

        {/* Center: Main Article Body Blocks */}
        <article className="lg:col-span-8 max-w-3xl mx-auto w-full">
          <div className="prose prose-lg prose-stone max-w-none">
            {post.contentBlocks && post.contentBlocks.map((block, index) => {
              if (block.type === 'paragraph') {
                return (
                  <p key={index} className="text-charcoal-light text-base sm:text-lg leading-relaxed mb-6 font-normal">
                    {block.text}
                  </p>
                );
              }
              if (block.type === 'heading') {
                return (
                  <h2 key={index} className="font-heading text-2xl sm:text-3xl font-bold text-charcoal mt-10 mb-5 tracking-tight border-b border-charcoal/5 pb-2">
                    {block.text}
                  </h2>
                );
              }
              if (block.type === 'quote') {
                return (
                  <div key={index} className="my-10 p-6 sm:p-8 rounded-3xl bg-white border-l-4 border-accent shadow-sm relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-24 h-24 bg-accent/2 rounded-full translate-x-10 -translate-y-10" />
                    <p className="font-heading text-lg sm:text-xl italic text-charcoal font-medium leading-relaxed mb-0">
                      "{block.text}"
                    </p>
                  </div>
                );
              }
              if (block.type === 'list') {
                return (
                  <ul key={index} className="my-8 flex flex-col gap-4 pl-0">
                    {block.items && block.items.map((item, idx) => (
                      <li key={idx} className="flex gap-3 text-charcoal-light text-base sm:text-lg leading-relaxed pl-0 list-none">
                        <GiLotus className="text-accent text-lg shrink-0 mt-1.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                );
              }
              return null;
            })}
          </div>

          {/* Tags */}
          {post.tags && post.tags.length > 0 && (
            <div className="flex flex-wrap gap-2.5 mt-12 sm:mt-16 border-t border-charcoal/10 pt-6">
              {post.tags.map((tag) => (
                <span 
                  key={tag}
                  className="px-3.5 py-1.5 rounded-xl bg-charcoal/5 hover:bg-charcoal/10 transition-colors text-xs font-semibold text-charcoal cursor-pointer"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}

        </article>

        {/* Spacer Column */}
        <div className="lg:col-span-2" />
      </section>

      {/* --- RELATED ARTICLES SECTION --- */}
      {relatedPosts.length > 0 && (
        <section className="bg-cream/45 border-t border-charcoal/10 py-20 sm:py-24">
          <div className="max-w-7xl mx-auto px-6 sm:px-8">
            
            {/* Header */}
            <div className="text-center mb-12 sm:mb-16">
              <span className="text-accent font-alt font-medium uppercase tracking-[0.2em] text-xs sm:text-sm">
                Keep Reading
              </span>
              <h3 className="font-heading text-2xl sm:text-3xl font-bold text-charcoal mt-2">
                Related Wellness Journal
              </h3>
              <div className="section-divider mx-auto mt-4" />
            </div>

            {/* Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {relatedPosts.map((related, i) => (
                <motion.article
                  key={related.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ ...smooth, delay: i * 0.1 }}
                  className="group cursor-pointer bg-white rounded-3xl border border-charcoal/5 shadow-[0_4px_20px_rgba(0,0,0,0.015)] hover:shadow-[0_15px_40px_rgba(212,118,78,0.06)] overflow-hidden transition-all duration-500 flex flex-col h-full"
                >
                  {/* Image */}
                  <Link to={`/blog/${related.slug || related.id}`} className="block relative overflow-hidden aspect-[1.6] shrink-0 bg-slate-100">
                    <img
                      src={resolveImage(related.image)}
                      alt={related.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-charcoal/40 to-transparent" />
                  </Link>

                  {/* Content */}
                  <div className="p-6 flex flex-col flex-1">
                    <div className="flex items-center gap-3 text-xs text-charcoal-light mb-3">
                      <span>{related.date}</span>
                    </div>
                    
                    <h4 className="font-heading text-lg sm:text-xl font-bold text-charcoal mb-2 group-hover:text-primary transition-colors duration-300 flex-1">
                      <Link to={`/blog/${related.slug || related.id}`}>
                        {related.title}
                      </Link>
                    </h4>
                    
                    <p className="text-charcoal-light text-sm leading-relaxed mb-5 line-clamp-2">
                      {related.excerpt}
                    </p>

                    <Link 
                      to={`/blog/${related.slug || related.id}`}
                      className="text-accent text-xs font-semibold flex items-center gap-1 group-hover:gap-1.5 transition-all duration-300 mt-auto"
                    >
                      Read Journal <span className="text-base">→</span>
                    </Link>
                  </div>
                </motion.article>
              ))}
            </div>

          </div>
        </section>
      )}

   
    </div>
  );
}
