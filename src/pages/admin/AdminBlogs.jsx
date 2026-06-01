import { useEffect, useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSelector } from 'react-redux';
import { useAppContext } from '../../context/AppContext';
import { compressImage } from '../../utils/compressor';
import CustomSelect from '../../components/CustomSelect';
import ConfirmDialog, { useConfirmDialog } from '../../components/ConfirmDialog';
import { useDebounce } from '../../hooks/useDebounce';
import { 
  HiOutlinePlus, 
  HiOutlineTrash, 
  HiOutlinePencilAlt, 
  HiOutlineX,
  HiOutlinePhotograph,
  HiOutlineCalendar,
  HiOutlineCheck,
  HiOutlineArrowUp,
  HiOutlineArrowDown
} from 'react-icons/hi';
import { GiLotus } from 'react-icons/gi';
import { API_BASE_URL as CENTRAL_API_BASE_URL } from '../../config/api';

const API_BASE_URL = `${CENTRAL_API_BASE_URL}/blogs`;

export default function AdminBlogs() {
  const { resolveImage } = useAppContext();
  const { token } = useSelector((state) => state.auth);
  
  // Dialog confirmation state
  const { confirmState, showConfirm, hideConfirm } = useConfirmDialog();

  // Core Data States
  const [blogs, setBlogs] = useState([]);
  const [categories, setCategories] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, limit: 10, total: 0, totalPages: 1 });
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const debouncedSearch = useDebounce(searchQuery, 500);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [loading, setLoading] = useState(true);

  // Modal / Form States
  const [showModal, setShowModal] = useState(false);
  const [editingPost, setEditingPost] = useState(null);
  const [formError, setFormError] = useState('');
  const [saving, setSaving] = useState(false);
  
  // Blog Form State
  const [blogForm, setBlogForm] = useState({
    title: '',
    categoryId: '',
    excerpt: '',
    author: 'Admin',
    authorRole: 'Editor',
    authorAvatar: '',
    tagsString: '',
    isPublished: true,
    isScheduled: false,
    scheduledFor: '',
    featured: false,
    contentBlocks: [] // array of { type: 'paragraph'|'heading'|'quote'|'list', text: '', items: [] }
  });
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);

  // Fetch Categories
  const fetchCategories = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/categories`);
      const data = await response.json();
      if (data.success) {
        setCategories(data.data);
      }
    } catch (err) {
      console.error('Failed to load categories:', err);
    }
  };

  // Fetch Blog Posts
  const fetchBlogs = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        page: String(currentPage),
        limit: '10',
      });
      if (debouncedSearch.trim()) params.set('search', debouncedSearch.trim());
      if (selectedCategory) params.set('categoryId', selectedCategory);

      const response = await fetch(`${API_BASE_URL}/admin/all?${params.toString()}`, {
        headers: {
          Authorization: `Bearer ${token || localStorage.getItem('yt_admin_token')}`
        }
      });
      const data = await response.json();
      if (data.success) {
        setBlogs(data.data.items);
        setPagination(data.data.pagination);
      }
    } catch (err) {
      console.error('Failed to load admin blogs:', err);
    } finally {
      setLoading(false);
    }
  };

  // Triggering fetches
  useEffect(() => {
    fetchCategories();
  }, []);

  useEffect(() => {
    fetchBlogs();
  }, [currentPage, debouncedSearch, selectedCategory]);

  // Reset page to 1 on search or category filter change
  useEffect(() => {
    setCurrentPage(1);
  }, [debouncedSearch, selectedCategory]);

  const categoryOptions = useMemo(() => {
    return categories.map(c => ({ value: String(c.id), label: c.name }));
  }, [categories]);

  // Set default category when categories load or form opens
  useEffect(() => {
    if (categories.length > 0 && !blogForm.categoryId) {
      setBlogForm(prev => ({ ...prev, categoryId: String(categories[0].id) }));
    }
  }, [categories, blogForm.categoryId]);

  // Handle Cover Image upload
  const handleImageChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setFormError('Unsupported file type. Please upload a cover image.');
      return;
    }

    try {
      const compressed = await compressImage(file);
      setImageFile(compressed);
      setImagePreview(URL.createObjectURL(compressed));
    } catch (err) {
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  // Blog Category Management from Header
  const handleCreateCategoryFromHeader = async (name) => {
    try {
      const response = await fetch(`${API_BASE_URL}/categories`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token || localStorage.getItem('yt_admin_token')}`
        },
        body: JSON.stringify({ name })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Failed to create category');
      
      await fetchCategories();
      setSelectedCategory(String(data.data.id));
      setCurrentPage(1);
    } catch (err) {
      showConfirm({
        title: 'Error',
        message: err.message || 'Failed to create category.',
        variant: 'warning',
        confirmLabel: 'OK',
        showCancel: false,
        onConfirm: () => {},
      });
    }
  };

  const handleDeleteCategoryFromHeader = (catId) => {
    showConfirm({
      title: 'Delete Category',
      message: 'Are you sure you want to delete this category? Categories with connected articles cannot be deleted.',
      variant: 'danger',
      confirmLabel: 'Delete',
      onConfirm: async () => {
        try {
          const response = await fetch(`${API_BASE_URL}/categories/${catId}`, {
            method: 'DELETE',
            headers: {
              Authorization: `Bearer ${token || localStorage.getItem('yt_admin_token')}`
            }
          });
          const data = await response.json();
          if (!response.ok) throw new Error(data.message || 'Failed to delete category');

          await fetchCategories();
          if (String(catId) === String(selectedCategory)) {
            setSelectedCategory('');
            setCurrentPage(1);
          }
        } catch (err) {
          showConfirm({
            title: 'Cannot Delete',
            message: err.message || 'This category has active articles connected. Remove them first.',
            variant: 'warning',
            confirmLabel: 'OK',
            showCancel: false,
            onConfirm: () => {},
          });
        }
      },
    });
  };

  // Blog Category Management (matches gallery pattern)
  const handleCreateCategory = async (name) => {
    try {
      const response = await fetch(`${API_BASE_URL}/categories`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token || localStorage.getItem('yt_admin_token')}`
        },
        body: JSON.stringify({ name })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Failed to create category');
      
      await fetchCategories();
      setBlogForm(prev => ({ ...prev, categoryId: String(data.data.id) }));
    } catch (err) {
      showConfirm({
        title: 'Error',
        message: err.message || 'Failed to create category.',
        variant: 'warning',
        confirmLabel: 'OK',
        showCancel: false,
        onConfirm: () => {},
      });
    }
  };

  const handleDeleteCategory = (catId) => {
    showConfirm({
      title: 'Delete Category',
      message: 'Are you sure you want to delete this category? Categories with connected articles cannot be deleted.',
      variant: 'danger',
      confirmLabel: 'Delete',
      onConfirm: async () => {
        try {
          const response = await fetch(`${API_BASE_URL}/categories/${catId}`, {
            method: 'DELETE',
            headers: {
              Authorization: `Bearer ${token || localStorage.getItem('yt_admin_token')}`
            }
          });
          const data = await response.json();
          if (!response.ok) throw new Error(data.message || 'Failed to delete category');

          await fetchCategories();
          setBlogForm(prev => {
            if (String(catId) === String(prev.categoryId)) {
              return { ...prev, categoryId: '' };
            }
            return prev;
          });
        } catch (err) {
          showConfirm({
            title: 'Cannot Delete',
            message: err.message || 'This category has active articles connected. Remove them first.',
            variant: 'warning',
            confirmLabel: 'OK',
            showCancel: false,
            onConfirm: () => {},
          });
        }
      },
    });
  };

  const addContentBlock = (type) => {
    const newBlock = {
      type,
      text: '',
      items: type === 'list' ? [''] : []
    };
    setBlogForm(prev => ({
      ...prev,
      contentBlocks: [...prev.contentBlocks, newBlock]
    }));
  };

  const updateBlockText = (index, value) => {
    setBlogForm(prev => {
      const updated = [...prev.contentBlocks];
      updated[index] = { ...updated[index], text: value };
      return { ...prev, contentBlocks: updated };
    });
  };

  const updateBlockAuthor = (index, value) => {
    setBlogForm(prev => {
      const updated = [...prev.contentBlocks];
      updated[index] = { ...updated[index], author: value };
      return { ...prev, contentBlocks: updated };
    });
  };

  const updateBlockListItem = (blockIndex, itemIndex, value) => {
    setBlogForm(prev => {
      const updated = [...prev.contentBlocks];
      const items = [...updated[blockIndex].items];
      items[itemIndex] = value;
      updated[blockIndex] = { ...updated[blockIndex], items };
      return { ...prev, contentBlocks: updated };
    });
  };

  const addBlockListItem = (blockIndex) => {
    setBlogForm(prev => {
      const updated = [...prev.contentBlocks];
      const items = [...updated[blockIndex].items, ''];
      updated[blockIndex] = { ...updated[blockIndex], items };
      return { ...prev, contentBlocks: updated };
    });
  };

  const removeBlockListItem = (blockIndex, itemIndex) => {
    setBlogForm(prev => {
      const updated = [...prev.contentBlocks];
      const items = updated[blockIndex].items.filter((_, idx) => idx !== itemIndex);
      updated[blockIndex] = { ...updated[blockIndex], items };
      return { ...prev, contentBlocks: updated };
    });
  };

  const deleteContentBlock = (index) => {
    setBlogForm(prev => ({
      ...prev,
      contentBlocks: prev.contentBlocks.filter((_, idx) => idx !== index)
    }));
  };

  const moveBlock = (index, direction) => {
    const blocks = [...blogForm.contentBlocks];
    if (direction === 'up' && index > 0) {
      const temp = blocks[index];
      blocks[index] = blocks[index - 1];
      blocks[index - 1] = temp;
    } else if (direction === 'down' && index < blocks.length - 1) {
      const temp = blocks[index];
      blocks[index] = blocks[index + 1];
      blocks[index + 1] = temp;
    }
    setBlogForm(prev => ({ ...prev, contentBlocks: blocks }));
  };

  // --- CRUD HANDLERS ---
  const openCreateModal = () => {
    setEditingPost(null);
    setFormError('');
    setImageFile(null);
    setImagePreview(null);
    setBlogForm({
      title: '',
      categoryId: categories[0]?.id ? String(categories[0].id) : '',
      excerpt: '',
      author: '',
      authorRole: '',
      authorAvatar: '',
      tagsString: '',
      isPublished: true,
      isScheduled: false,
      scheduledFor: '',
      featured: false,
      contentBlocks: []
    });
    setShowModal(true);
  };

  const openEditModal = (post) => {
    setEditingPost(post);
    setFormError('');
    setImageFile(null);
    setImagePreview(post.image ? resolveImage(post.image) : null);
    
    // Formatting scheduledFor to datetime-local compatible string: YYYY-MM-DDThh:mm
    let formattedDate = '';
    if (post.scheduledFor) {
      const dateObj = new Date(post.scheduledFor);
      const tzOffset = dateObj.getTimezoneOffset() * 60000;
      formattedDate = new Date(dateObj.getTime() - tzOffset).toISOString().slice(0, 16);
    }

    setBlogForm({
      title: post.title,
      categoryId: String(post.categoryId),
      excerpt: post.excerpt,
      author: post.author,
      authorRole: post.authorRole,
      authorAvatar: post.authorAvatar || '',
      tagsString: post.tags ? post.tags.join(', ') : '',
      isPublished: post.isPublished,
      isScheduled: post.isScheduled,
      scheduledFor: formattedDate,
      featured: post.featured,
      contentBlocks: post.contentBlocks || []
    });
    setShowModal(true);
  };

  const handleBlogSubmit = async (e) => {
    e.preventDefault();
    setFormError('');

    if (!blogForm.title.trim()) {
      setFormError('Blog title is required.');
      return;
    }
    if (!blogForm.categoryId) {
      setFormError('Category is required.');
      return;
    }
    if (!editingPost && !imageFile) {
      setFormError('Please select a cover image.');
      return;
    }

    setSaving(true);
    try {
      const tags = blogForm.tagsString
        .split(',')
        .map(t => t.trim())
        .filter(t => t.length > 0);

      const formData = new FormData();
      formData.append('id', editingPost ? String(editingPost.id) : '0');
      formData.append('title', blogForm.title.trim());
      formData.append('categoryId', blogForm.categoryId);
      formData.append('excerpt', blogForm.excerpt.trim());
      formData.append('author', blogForm.author.trim());
      formData.append('authorRole', blogForm.authorRole.trim());
      formData.append('authorAvatar', blogForm.authorAvatar.trim());
      formData.append('tags', JSON.stringify(tags));
      formData.append('contentBlocks', JSON.stringify(blogForm.contentBlocks));
      formData.append('isPublished', String(blogForm.isPublished));
      formData.append('isScheduled', String(blogForm.isScheduled));
      formData.append('featured', String(blogForm.featured));
      
      if (blogForm.isScheduled && blogForm.scheduledFor) {
        formData.append('scheduledFor', new Date(blogForm.scheduledFor).toISOString());
      }
      
      if (imageFile) {
        formData.append('image', imageFile);
      }

      const response = await fetch(`${API_BASE_URL}/save`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token || localStorage.getItem('yt_admin_token')}`
        },
        body: formData
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Submission failed');

      setShowModal(false);
      fetchBlogs();
    } catch (err) {
      setFormError(err.message || 'Submission failed.');
    } finally {
      setSaving(false);
    }
  };

  const handleDeletePost = (postId) => {
    showConfirm({
      title: 'Remove Article',
      message: 'Are you sure you want to delete this blog post? This action cannot be undone.',
      variant: 'danger',
      confirmLabel: 'Remove',
      onConfirm: async () => {
        try {
          const response = await fetch(`${API_BASE_URL}/${postId}`, {
            method: 'DELETE',
            headers: {
              Authorization: `Bearer ${token || localStorage.getItem('yt_admin_token')}`
            }
          });
          const data = await response.json();
          if (!response.ok) throw new Error(data.message || 'Failed to delete post');

          const nextPage = blogs.length === 1 && currentPage > 1 ? currentPage - 1 : currentPage;
          setCurrentPage(nextPage);
          fetchBlogs();
        } catch (err) {
          showConfirm({
            title: 'Delete Failed',
            message: err.message || 'Failed to delete article.',
            variant: 'warning',
            confirmLabel: 'OK',
            showCancel: false,
            onConfirm: () => {},
          });
        }
      },
    });
  };

  const skeletonRows = Array.from({ length: 5 }, (_, index) => index);

  return (
    <div className="space-y-8">
      {/* Header and Controls */}
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <span className="text-accent font-alt font-bold uppercase tracking-[0.2em] text-[10px] sm:text-xs block mb-1">
            Publishing Center
          </span>
          <h1 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-charcoal">
            Wellness Journal (Blogs)
          </h1>
        </div>

        {/* Action Controls */}
        <div className="flex flex-wrap items-center gap-3">
          <input
            type="text"
            placeholder="Search articles..."
            value={searchQuery}
            onChange={(e) => {
              setCurrentPage(1);
              setSearchQuery(e.target.value);
            }}
            className="bg-white border border-charcoal/10 rounded-xl px-4 py-2.5 text-xs text-charcoal placeholder-charcoal/30 focus:outline-none focus:border-accent transition-all shadow-xs"
          />

          <CustomSelect
            value={selectedCategory}
            onChange={(val) => {
              setCurrentPage(1);
              setSelectedCategory(val);
            }}
            options={[{ value: '', label: 'All Categories' }, ...categoryOptions]}
            placeholder="All Categories"
            className="w-48 text-charcoal text-xs font-semibold"
            enableAdd={true}
            onAddOption={handleCreateCategoryFromHeader}
            enableDelete={true}
            onDeleteOption={handleDeleteCategoryFromHeader}
          />

          <button
            onClick={openCreateModal}
            className="bg-accent hover:bg-accent-dark text-white font-bold text-xs uppercase tracking-widest px-5 py-2.5 rounded-xl shadow-md transition-all flex items-center gap-2 cursor-pointer shrink-0"
          >
            <HiOutlinePlus className="text-sm" /> Add Journal Entry
          </button>
        </div>
      </div>

      {/* Grid / Table Display */}
      {loading ? (
        <div className="bg-white border border-charcoal/5 rounded-3xl p-6 shadow-sm animate-pulse space-y-4">
          <div className="h-10 bg-slate-50 rounded-xl w-full" />
          {skeletonRows.map((row) => (
            <div key={row} className="h-16 bg-slate-50/50 rounded-xl w-full" />
          ))}
        </div>
      ) : blogs.length === 0 ? (
        <div className="bg-white border border-charcoal/5 rounded-3xl p-16 text-center shadow-xs">
          <p className="text-charcoal-light/50 text-sm italic">No blog posts found. Click "Add Journal Entry" to create articles.</p>
        </div>
      ) : (
        <div className="bg-white border border-charcoal/5 rounded-3xl overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-cream/45 border-b border-charcoal/5 text-charcoal-light text-[10px] font-bold uppercase tracking-widest font-alt">
                  <th className="p-5">Post Details</th>
                  <th className="p-5">Category</th>
                  <th className="p-5">Author</th>
                  <th className="p-5">Stats & Status</th>
                  <th className="p-5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-charcoal/5">
                {blogs.map((post) => (
                  <tr key={post.id} className="hover:bg-cream/10 transition-colors text-xs text-charcoal">
                    {/* Cover image & Title details */}
                    <td className="p-5 flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl border border-charcoal/10 overflow-hidden bg-slate-50 shrink-0">
                        <img 
                          src={resolveImage(post.image)} 
                          alt={post.title} 
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="overflow-hidden max-w-sm">
                        <h4 className="font-bold text-charcoal truncate mb-1" title={post.title}>
                          {post.title}
                        </h4>
                        <span className="text-[10px] text-charcoal-light/75 font-mono select-all truncate block">
                          /{post.slug}
                        </span>
                      </div>
                    </td>

                    {/* Category */}
                    <td className="p-5">
                      <span className="px-3 py-1 bg-primary/8 text-primary font-semibold text-[10px] uppercase tracking-wider rounded-full">
                        {post.categoryName || 'Mindfulness'}
                      </span>
                    </td>

                    {/* Author */}
                    <td className="p-5">
                      <div className="space-y-0.5">
                        <p className="font-bold text-charcoal">{post.author}</p>
                        <p className="text-[10px] text-charcoal-light/75 font-light">{post.authorRole || 'Author'}</p>
                      </div>
                    </td>

                    {/* Stats & Status */}
                    <td className="p-5 space-y-1.5">
                      <div className="flex flex-wrap gap-1">
                        {post.featured && (
                          <span className="px-2 py-0.5 bg-amber-50 border border-amber-250 text-amber-700 text-[8px] font-bold uppercase tracking-wider rounded">
                            Featured
                          </span>
                        )}
                        {post.isScheduled ? (
                          <span className="px-2 py-0.5 bg-blue-50 border border-blue-200 text-blue-700 text-[8px] font-bold uppercase tracking-wider rounded flex items-center gap-0.5">
                            <HiOutlineCalendar /> Scheduled
                          </span>
                        ) : post.isPublished ? (
                          <span className="px-2 py-0.5 bg-emerald-50 border border-emerald-200 text-emerald-700 text-[8px] font-bold uppercase tracking-wider rounded">
                            Published
                          </span>
                        ) : (
                          <span className="px-2 py-0.5 bg-slate-100 border border-slate-200 text-slate-500 text-[8px] font-bold uppercase tracking-wider rounded">
                            Draft
                          </span>
                        )}
                      </div>
                    </td>

                    {/* Actions Panel */}
                    <td className="p-5 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => openEditModal(post)}
                          className="bg-cream/50 border border-charcoal/10 hover:border-charcoal/20 text-charcoal hover:bg-cream p-2 rounded-xl transition-all cursor-pointer shadow-xs"
                          title="Edit Post"
                        >
                          <HiOutlinePencilAlt />
                        </button>
                        <button
                          onClick={() => handleDeletePost(post.id)}
                          className="bg-red-50 border border-red-200 hover:bg-red-100 text-red-650 hover:text-red-700 p-2 rounded-xl transition-all cursor-pointer shadow-xs"
                          title="Delete Post"
                        >
                          <HiOutlineTrash />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination bar */}
          {!loading && pagination.totalPages > 1 && (
            <div className="flex items-center justify-between gap-4 bg-white border-t border-charcoal/5 px-5 py-4">
              <p className="text-xs font-bold uppercase tracking-widest text-charcoal-light/60">
                Page {pagination.page} of {pagination.totalPages} • {pagination.total} entries
              </p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={currentPage <= 1}
                  onClick={() => setCurrentPage((page) => Math.max(page - 1, 1))}
                  className="px-4 py-2 rounded-xl border border-charcoal/10 text-xs font-bold uppercase tracking-wider disabled:opacity-40 hover:bg-slate-50 transition-all cursor-pointer"
                >
                  Prev
                </button>
                <button
                  type="button"
                  disabled={currentPage >= pagination.totalPages}
                  onClick={() => setCurrentPage((page) => page + 1)}
                  className="px-4 py-2 rounded-xl border border-charcoal/10 text-xs font-bold uppercase tracking-wider disabled:opacity-40 hover:bg-slate-50 transition-all cursor-pointer"
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* CRUD PANEL DIALOG: CREATE OR UPDATE BLOG */}
      <AnimatePresence>
        {showModal && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal/30 backdrop-blur-md overflow-y-auto"
          >
            <motion.div 
              initial={{ scale: 0.96, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.96, y: 15 }}
              className="bg-white rounded-3xl border border-charcoal/10 shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto flex flex-col relative"
            >
              {/* Modal Header */}
              <div className="pl-6 pr-8 py-4 bg-cream/45 border-b border-charcoal/5 flex items-center justify-between sticky top-0 bg-white z-10">
                <h3 className="font-heading text-lg font-bold text-charcoal">
                  {editingPost ? 'Modify Journal Post' : 'Add New Journal Entry'}
                </h3>
                <button 
                  onClick={() => setShowModal(false)}
                  className="p-1.5 rounded-full hover:bg-charcoal/5 text-charcoal-light hover:text-charcoal cursor-pointer mr-2"
                >
                  <HiOutlineX />
                </button>
              </div>

              {/* Form Input Container */}
              <form onSubmit={handleBlogSubmit} className="p-6 space-y-6">
                
                {/* 1. Core Meta Grid */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                  
                  {/* Title & Excerpt */}
                  <div className="md:col-span-8 space-y-4">
                    <div className="space-y-1.5">
                      <label className="block text-[10px] font-bold uppercase tracking-widest text-charcoal-light font-alt">Article Title</label>
                      <input 
                        type="text"
                        required
                        value={blogForm.title}
                        onChange={(e) => setBlogForm(prev => ({ ...prev, title: e.target.value }))}
                        placeholder="e.g. 5 Breathing Techniques for Inner Balance"
                        className="w-full bg-slate-50 border border-charcoal/10 rounded-xl px-4 py-3 text-xs text-charcoal focus:outline-none focus:border-accent focus:bg-white transition-all font-semibold"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="block text-[10px] font-bold uppercase tracking-widest text-charcoal-light font-alt">Excerpt / Summary</label>
                      <textarea 
                        rows="3"
                        required
                        value={blogForm.excerpt}
                        onChange={(e) => setBlogForm(prev => ({ ...prev, excerpt: e.target.value }))}
                        placeholder="Give a quick serene summary to draw readers in."
                        className="w-full bg-slate-50 border border-charcoal/10 rounded-xl px-4 py-3 text-xs text-charcoal focus:outline-none focus:border-accent focus:bg-white transition-all resize-none"
                      ></textarea>
                    </div>
                  </div>

                  {/* Thumbnail Cover Upload */}
                  <div className="md:col-span-4 space-y-1.5">
                    <label className="block text-[10px] font-bold uppercase tracking-widest text-charcoal-light font-alt">
                      Cover Thumbnail
                    </label>
                    <div className="border border-dashed border-charcoal/20 hover:border-accent rounded-3xl p-4 flex flex-col items-center justify-center text-center gap-2 cursor-pointer bg-slate-50 h-[170px] relative overflow-hidden group">
                      {imagePreview ? (
                        <>
                          <img src={imagePreview} alt="Cover Preview" className="absolute inset-0 w-full h-full object-cover" />
                          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-xs font-bold gap-1 uppercase tracking-wider">
                            <HiOutlinePhotograph /> Replace Photo
                          </div>
                        </>
                      ) : (
                        <div className="text-charcoal-light/40 space-y-2">
                          <HiOutlinePhotograph className="text-4xl mx-auto text-slate-300" />
                          <span className="text-[10px] font-bold uppercase tracking-wider block">Upload Cover Photo</span>
                        </div>
                      )}
                      <input 
                        type="file"
                        accept="image/*"
                        onChange={handleImageChange}
                        className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                      />
                    </div>
                  </div>

                </div>

                {/* 2. Parameters Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-cream/25 border border-charcoal/5 rounded-3xl p-5">
                  {/* Category dropdown */}
                  <div className="space-y-1.5">
                    <label className="block text-[10px] font-bold uppercase tracking-widest text-charcoal-light font-alt">Category</label>
                    <CustomSelect
                      value={blogForm.categoryId}
                      onChange={(val) => setBlogForm(prev => ({ ...prev, categoryId: val }))}
                      options={categoryOptions}
                      placeholder="Select Category"
                      enableAdd={true}
                      onAddOption={handleCreateCategory}
                      enableDelete={true}
                      onDeleteOption={handleDeleteCategory}
                    />
                  </div>

                  {/* Tags */}
                  <div className="space-y-1.5">
                    <label className="block text-[10px] font-bold uppercase tracking-widest text-charcoal-light font-alt">Tags (Comma Separated)</label>
                    <input 
                      type="text"
                      value={blogForm.tagsString}
                      onChange={(e) => setBlogForm(prev => ({ ...prev, tagsString: e.target.value }))}
                      placeholder="e.g. Meditation, Zen, Breathwork"
                      className="w-full bg-slate-50 border border-charcoal/10 rounded-xl px-4 py-2 text-xs text-charcoal focus:outline-none focus:border-accent focus:bg-white transition-all"
                    />
                  </div>

                  {/* Author Name */}
                  <div className="space-y-1.5">
                    <label className="block text-[10px] font-bold uppercase tracking-widest text-charcoal-light font-alt">Author Name</label>
                    <input 
                      type="text"
                      required
                      value={blogForm.author}
                      onChange={(e) => setBlogForm(prev => ({ ...prev, author: e.target.value }))}
                      className="w-full bg-slate-50 border border-charcoal/10 rounded-xl px-4 py-2 text-xs text-charcoal focus:outline-none focus:border-accent focus:bg-white transition-all"
                    />
                  </div>
                </div>

                {/* 3. DYNAMIC CONTENT BLOCKS BUILDER */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between border-b border-charcoal/5 pb-2">
                    <h4 className="font-heading text-sm font-bold text-charcoal flex items-center gap-1.5">
                      <GiLotus className="text-accent text-lg" /> Interactive Article Content Blocks
                    </h4>
                    
                    {/* Add block dropdown trigger */}
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-charcoal-light/70 font-alt">Add Block:</span>
                      <div className="flex gap-1.5">
                        {['paragraph', 'heading', 'quote', 'list'].map((type) => (
                          <button
                            key={type}
                            type="button"
                            onClick={() => addContentBlock(type)}
                            className="px-3 py-1 bg-accent/10 hover:bg-accent/20 text-accent font-bold text-[9px] uppercase tracking-wider rounded transition-all cursor-pointer"
                          >
                            + {type}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Content blocks listing */}
                  {blogForm.contentBlocks.length === 0 ? (
                    <div className="border border-dashed border-charcoal/10 rounded-3xl p-8 text-center text-charcoal-light/45 text-xs italic">
                      Click the buttons above to build the structured blocks for your article (e.g. Paragraphs, Subheadings, Quotes, Lotus Lists).
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {blogForm.contentBlocks.map((block, idx) => (
                        <div key={idx} className="bg-[#FAF9F6]/60 border border-charcoal/5 rounded-2xl p-4.5 space-y-3 relative group/block">
                          
                          {/* Block title and buttons */}
                          <div className="flex items-center justify-between border-b border-charcoal/5 pb-2.5">
                            <span className="px-2 py-0.5 bg-slate-200 text-slate-700 text-[8px] font-bold uppercase tracking-wider rounded">
                              Block #{idx + 1} - {block.type}
                            </span>
                            
                            {/* Reordering & deleting actions */}
                            <div className="flex items-center gap-2">
                              <button 
                                type="button" 
                                disabled={idx === 0}
                                onClick={() => moveBlock(idx, 'up')}
                                className="p-1 rounded hover:bg-charcoal/5 text-charcoal-light disabled:opacity-30 cursor-pointer"
                              >
                                <HiOutlineArrowUp />
                              </button>
                              <button 
                                type="button" 
                                disabled={idx === blogForm.contentBlocks.length - 1}
                                onClick={() => moveBlock(idx, 'down')}
                                className="p-1 rounded hover:bg-charcoal/5 text-charcoal-light disabled:opacity-30 cursor-pointer"
                              >
                                <HiOutlineArrowDown />
                              </button>
                              <button 
                                type="button" 
                                onClick={() => deleteContentBlock(idx)}
                                className="p-1 rounded hover:bg-red-50 text-red-500 cursor-pointer"
                                title="Delete Block"
                              >
                                <HiOutlineTrash />
                              </button>
                            </div>
                          </div>

                          {/* Block input fields depending on type */}
                          {block.type === 'paragraph' && (
                            <textarea
                              rows="3"
                              required
                              value={block.text}
                              onChange={(e) => updateBlockText(idx, e.target.value)}
                              placeholder="Write your beautiful paragraphs here..."
                              className="w-full bg-white border border-charcoal/10 rounded-xl px-4 py-3 text-xs text-charcoal focus:outline-none focus:border-accent"
                            />
                          )}

                          {block.type === 'heading' && (
                            <input
                              type="text"
                              required
                              value={block.text}
                              onChange={(e) => updateBlockText(idx, e.target.value)}
                              placeholder="e.g. The 10-Minute Breath Habit"
                              className="w-full bg-white border border-charcoal/10 rounded-xl px-4 py-2.5 text-xs text-charcoal font-semibold focus:outline-none focus:border-accent"
                            />
                          )}

                          {block.type === 'quote' && (
                            <div className="space-y-2">
                              <textarea
                                rows="2"
                                required
                                value={block.text}
                                onChange={(e) => updateBlockText(idx, e.target.value)}
                                placeholder="Quiet the mind and the soul will speak..."
                                className="w-full bg-white border border-charcoal/10 rounded-xl px-4 py-3 text-xs text-charcoal italic font-medium focus:outline-none focus:border-accent"
                              />
                            </div>
                          )}

                          {block.type === 'list' && (
                            <div className="space-y-2">
                              <span className="text-[9px] font-bold uppercase tracking-wider text-charcoal-light/70 font-alt block">Lotus Bullet Items:</span>
                              <div className="space-y-2 pl-4">
                                {block.items.map((item, itemIdx) => (
                                  <div key={itemIdx} className="flex items-center gap-2">
                                    <GiLotus className="text-accent text-base shrink-0" />
                                    <input
                                      type="text"
                                      required
                                      value={item}
                                      onChange={(e) => updateBlockListItem(idx, itemIdx, e.target.value)}
                                      placeholder="List bullet details..."
                                      className="w-full bg-white border border-charcoal/10 rounded-xl px-4 py-2 text-xs text-charcoal focus:outline-none focus:border-accent"
                                    />
                                    {block.items.length > 1 && (
                                      <button 
                                        type="button"
                                        onClick={() => removeBlockListItem(idx, itemIdx)}
                                        className="p-1 text-red-500 hover:bg-red-50 rounded shrink-0 cursor-pointer"
                                      >
                                        <HiOutlineX />
                                      </button>
                                    )}
                                  </div>
                                ))}
                                <button
                                  type="button"
                                  onClick={() => addBlockListItem(idx)}
                                  className="mt-2 text-primary font-bold text-[9px] uppercase tracking-wider flex items-center gap-1 hover:text-accent transition-colors cursor-pointer"
                                >
                                  + Add Bullet Item
                                </button>
                              </div>
                            </div>
                          )}

                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* 4. Publishing configurations */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 border-t border-charcoal/5 pt-5">
                  {/* Status switches */}
                  <div className="space-y-3.5">
                    <span className="block text-[10px] font-bold uppercase tracking-widest text-charcoal-light font-alt">Visibility Settings</span>
                    <div className="flex flex-col gap-2.5">
                      {/* Featured */}
                      <label className="flex items-center gap-2 cursor-pointer select-none">
                        <input 
                          type="checkbox" 
                          checked={blogForm.featured}
                          onChange={(e) => setBlogForm(prev => ({ ...prev, featured: e.target.checked }))}
                          className="w-4 h-4 rounded text-accent focus:ring-accent border-charcoal/20 cursor-pointer"
                        />
                        <span className="text-xs font-semibold text-charcoal">Mark as Featured Article</span>
                      </label>
                      
                      {/* Publish / Draft */}
                      {!blogForm.isScheduled && (
                        <label className="flex items-center gap-2 cursor-pointer select-none">
                          <input 
                            type="checkbox" 
                            checked={blogForm.isPublished}
                            onChange={(e) => setBlogForm(prev => ({ ...prev, isPublished: e.target.checked }))}
                            className="w-4 h-4 rounded text-accent focus:ring-accent border-charcoal/20 cursor-pointer"
                          />
                          <span className="text-xs font-semibold text-charcoal">Publish Immediately (Visible to Public)</span>
                        </label>
                      )}
                    </div>
                  </div>

                  {/* Scheduled switches */}
                  <div className="space-y-3.5 md:col-span-2">
                    <span className="block text-[10px] font-bold uppercase tracking-widest text-charcoal-light font-alt">Publish Scheduler</span>
                    <div className="space-y-3">
                      <label className="flex items-center gap-2 cursor-pointer select-none">
                        <input 
                          type="checkbox" 
                          checked={blogForm.isScheduled}
                          onChange={(e) => setBlogForm(prev => ({ 
                            ...prev, 
                            isScheduled: e.target.checked,
                            isPublished: e.target.checked ? false : prev.isPublished 
                          }))}
                          className="w-4 h-4 rounded text-accent focus:ring-accent border-charcoal/20 cursor-pointer"
                        />
                        <span className="text-xs font-semibold text-charcoal">Schedule Publish Date & Time</span>
                      </label>

                      {blogForm.isScheduled && (
                        <div className="flex gap-2 items-center">
                          <input 
                            type="datetime-local"
                            required
                            value={blogForm.scheduledFor}
                            onChange={(e) => setBlogForm(prev => ({ ...prev, scheduledFor: e.target.value }))}
                            className="bg-slate-50 border border-charcoal/10 rounded-xl px-4 py-2 text-xs text-charcoal focus:outline-none focus:border-accent"
                          />
                          <span className="text-[10px] text-charcoal-light/75 italic">Post will be drafted now, and auto-published at select time.</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {formError && (
                  <div className="bg-red-50 border border-red-100 text-red-700 rounded-xl px-4 py-2.5 text-xs font-semibold uppercase tracking-wider font-alt leading-relaxed">
                    {formError}
                  </div>
                )}

                {/* Submit panel */}
                <div className="border-t border-charcoal/5 pt-4 mt-6 flex items-center justify-end gap-2 sticky bottom-0 bg-white pb-2">
                  <button 
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="bg-cream/40 border border-charcoal/10 hover:border-charcoal/20 text-charcoal hover:bg-cream px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit"
                    disabled={saving}
                    className="bg-accent hover:bg-accent-dark text-white px-6 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 cursor-pointer shadow-md disabled:opacity-65"
                  >
                    {saving ? 'Saving...' : editingPost ? 'Update Entry' : 'Publish Entry'}
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Confirmation modal */}
      <ConfirmDialog {...confirmState} onCancel={hideConfirm} />
    </div>
  );
}
