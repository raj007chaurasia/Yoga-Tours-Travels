import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { API_BASE_URL as CENTRAL_API_BASE_URL } from '../config/api';

const API_BASE_URL = `${CENTRAL_API_BASE_URL}/blogs`;

const smooth = { type: 'spring', stiffness: 50, damping: 18 };

export default function BlogSection() {
  const { resolveImage } = useAppContext();
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLatestBlogs = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}?limit=3`);
        const data = await response.json();
        if (data.success && data.data && data.data.items) {
          setBlogs(data.data.items);
        }
      } catch (err) {
        console.error('Failed to load latest blogs:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchLatestBlogs();
  }, []);

  if (loading) {
    return (
      <section id="blog" className="py-16 sm:py-20 lg:py-28 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="text-center mb-12 sm:mb-16">
            <span className="text-accent font-alt font-medium uppercase tracking-[0.2em] text-xs sm:text-sm">
              Wellness Insights
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl text-charcoal font-bold mt-2.5">
              Latest from <span className="text-primary">Our Blog</span>
            </h2>
            <div className="section-divider mx-auto mt-4" />
          </div>
          <div className="grid grid-cols-1  md:grid-cols-3 gap-8">
            {[1, 2, 3].map((item) => (
              <div key={item} className="animate-pulse">
                <div className="aspect-4/3 bg-slate-100 rounded-2xl mb-5" />
                <div className="h-4 bg-slate-100 rounded w-1/3 mb-3" />
                <div className="h-6 bg-slate-100 rounded w-3/4 mb-3" />
                <div className="h-4 bg-slate-100 rounded w-full mb-2" />
                <div className="h-4 bg-slate-100 rounded w-4/5" />
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (blogs.length === 0) {
    return null; // Don't show latest blogs section if there are no blogs
  }

  return (
    <section id="blog" className="py-16 sm:py-20 lg:py-28 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={smooth}
          className="text-center mb-12 sm:mb-16"
        >
          <span className="text-accent font-alt font-medium uppercase tracking-[0.2em] text-xs sm:text-sm">
            Wellness Insights
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl text-charcoal font-bold mt-2.5">
              Latest from <span className="text-primary">Our Blog</span>
          </h2>
          <div className="section-divider mx-auto mt-4" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3  gap-8">
          {blogs.map((post, i) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ ...smooth, delay: i * 0.1 }}
              className="group cursor-pointer shadow-md rounded-4xl p-4"
            >
              {/* Image Link */}
              <Link to={`/blog/${post.slug || post.id}`} className="block relative overflow-hidden rounded-2xl aspect-4/3 mb-5">
                <img
                  src={resolveImage(post.image)}
                  alt={post.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/40 to-transparent" />
              </Link>
              
              {/* Date & Author */}
              <div className="flex items-center gap-3 text-xs text-charcoal-light mb-3">
                <span>{post.date}</span>
                <span className="w-1 h-1 rounded-full bg-accent" />
                <span>By {post.author}</span>
              </div>
              
              {/* Title Link */}
              <h3 className="font-heading text-xl font-bold text-charcoal mb-3 group-hover:text-primary transition-colors duration-300">
                <Link to={`/blog/${post.slug || post.id}`}>
                  {post.title}
                </Link>
              </h3>
              
              {/* Excerpt */}
              <p className="text-charcoal-light text-sm leading-relaxed mb-4 line-clamp-2">
                {post.excerpt}
              </p>
              
              {/* Read More Link */}
              <Link 
                to={`/blog/${post.slug || post.id}`}
                className="text-accent text-sm font-semibold flex items-center gap-1 group-hover:gap-2 transition-all duration-300"
              >
                Read More <span className="text-lg">→</span>
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
