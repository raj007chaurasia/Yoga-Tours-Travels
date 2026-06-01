import { useEffect, useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useDispatch, useSelector } from 'react-redux';
import { useAppContext } from '../../context/AppContext';
import { compressImage } from '../../utils/compressor';
import CustomSelect from '../../components/CustomSelect';
import ConfirmDialog, { useConfirmDialog } from '../../components/ConfirmDialog';
import { useDebounce } from '../../hooks/useDebounce';
import { 
  fetchGalleryItems, 
  fetchGalleryCategories, 
  uploadGalleryAsset, 
  deleteGalleryAsset,
  createGalleryCategory,
  deleteGalleryCategory,
  clearGalleryError
} from '../../store/slices/gallerySlice';
import { 
  HiOutlinePlus, 
  HiOutlineTrash, 
  HiOutlineX,
  HiOutlinePhotograph,
  HiOutlinePlay,
  HiOutlineUpload,
  HiOutlineChevronDown
} from 'react-icons/hi';

export default function AdminGallery() {
  const dispatch = useDispatch();
  const { resolveImage } = useAppContext();
  
  // Redux state
  const { items = [], categories = [], isLoading = false, isUploading = false, error = null, pagination = { page: 1, limit: 12, total: 0, totalPages: 1 } } = useSelector((state) => state.gallery || {});

  // States
  const [currentPage, setCurrentPage] = useState(1);
  const [gallerySearch, setGallerySearch] = useState('');
  const debouncedSearch = useDebounce(gallerySearch, 500);
  const [selectedCategory, setSelectedCategory] = useState(''); // category filter
  const [showGalleryModal, setShowGalleryModal] = useState(false);
  const [formError, setFormError] = useState('');
  
  const [galleryForm, setGalleryForm] = useState({
    title: '',
    categoryId: '',
    file: null
  });
  const [filePreview, setFilePreview] = useState(null);
  const [fileType, setFileType] = useState(null); // 'image' or 'video'
  const { confirmState, showConfirm, hideConfirm } = useConfirmDialog();

  useEffect(() => {
    dispatch(fetchGalleryCategories());
  }, [dispatch]);

  useEffect(() => {
    dispatch(fetchGalleryItems({ 
      page: currentPage, 
      limit: 12, 
      search: debouncedSearch, 
      categoryId: selectedCategory 
    }));
  }, [dispatch, currentPage, debouncedSearch, selectedCategory]);

  // Reset pagination to first page whenever search or category changes
  useEffect(() => {
    setCurrentPage(1);
  }, [debouncedSearch, selectedCategory]);

  const categoryOptions = useMemo(() => {
    return categories.map(c => ({ value: String(c.id), label: c.name }));
  }, [categories]);

  // Set default category when modal opens or when categories load
  useEffect(() => {
    if (categories.length > 0 && !galleryForm.categoryId) {
      setGalleryForm(prev => ({ ...prev, categoryId: String(categories[0].id) }));
    }
  }, [categories, galleryForm.categoryId]);

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setFormError('');
    if (file.type.startsWith('image/')) {
      setFileType('image');
      try {
        const compressed = await compressImage(file);
        setGalleryForm(prev => ({ ...prev, file: compressed }));
        setFilePreview(URL.createObjectURL(compressed));
      } catch (err) {
        setGalleryForm(prev => ({ ...prev, file }));
        setFilePreview(URL.createObjectURL(file));
      }
    } else if (file.type.startsWith('video/')) {
      if (file.size > 50 * 1024 * 1024) {
        setFormError('Video file size exceeds the 50 MB limit.');
        return;
      }
      setFileType('video');
      setGalleryForm(prev => ({ ...prev, file }));
      setFilePreview(URL.createObjectURL(file));
    } else {
      setFormError('Unsupported file type. Please upload an image or video.');
    }
  };

  // Category Management from Header
  const handleCreateCategoryFromHeader = async (name) => {
    try {
      const category = await dispatch(createGalleryCategory({ name })).unwrap();
      setSelectedCategory(String(category.id));
      setCurrentPage(1);
    } catch (err) {
      showConfirm({
        title: 'Error',
        message: err || 'Failed to create category.',
        variant: 'warning',
        confirmLabel: 'OK',
        showCancel: false,
        onConfirm: () => {},
      });
    }
  };

  const handleDeleteCategoryFromHeader = (id) => {
    showConfirm({
      title: 'Delete Category',
      message: 'Are you sure you want to delete this category? Categories with linked assets cannot be deleted.',
      variant: 'danger',
      confirmLabel: 'Delete',
      onConfirm: async () => {
        try {
          await dispatch(deleteGalleryCategory(id)).unwrap();
          if (String(id) === String(selectedCategory)) {
            setSelectedCategory('');
            setCurrentPage(1);
          }
        } catch (err) {
          showConfirm({
            title: 'Cannot Delete',
            message: err || 'This category has linked assets. Remove them first.',
            variant: 'warning',
            confirmLabel: 'OK',
            showCancel: false,
            onConfirm: () => {},
          });
        }
      },
    });
  };

  const handleCreateCategory = async (name) => {
    try {
      const category = await dispatch(createGalleryCategory({ name })).unwrap();
      setGalleryForm(prev => ({ ...prev, categoryId: String(category.id) }));
    } catch (err) {
      showConfirm({
        title: 'Error',
        message: err || 'Failed to create category.',
        variant: 'warning',
        confirmLabel: 'OK',
        showCancel: false,
        onConfirm: () => {},
      });
    }
  };

  const handleDeleteCategory = (id) => {
    showConfirm({
      title: 'Delete Category',
      message: 'Are you sure you want to delete this category? Categories with linked assets cannot be deleted.',
      variant: 'danger',
      confirmLabel: 'Delete',
      onConfirm: async () => {
        try {
          await dispatch(deleteGalleryCategory(id)).unwrap();
          setGalleryForm(prev => {
            if (String(id) === String(prev.categoryId)) {
              return { ...prev, categoryId: '' };
            }
            return prev;
          });
        } catch (err) {
          showConfirm({
            title: 'Cannot Delete',
            message: err || 'This category has linked assets. Remove them first.',
            variant: 'warning',
            confirmLabel: 'OK',
            showCancel: false,
            onConfirm: () => {},
          });
        }
      },
    });
  };

  const handleGallerySubmit = async (e) => {
    e.preventDefault();
    setFormError('');

    if (!galleryForm.title.trim()) {
      setFormError('Caption title is required.');
      return;
    }
    if (!galleryForm.categoryId) {
      setFormError('Category is required.');
      return;
    }
    if (!galleryForm.file) {
      setFormError('Please select an image or video file.');
      return;
    }

    const formData = new FormData();
    formData.append('title', galleryForm.title.trim());
    formData.append('categoryId', galleryForm.categoryId);
    formData.append('media', galleryForm.file);

    try {
      await dispatch(uploadGalleryAsset(formData)).unwrap();
      
      // Reset form
      setGalleryForm({
        title: '',
        categoryId: categories[0]?.id ? String(categories[0].id) : '',
        file: null
      });
      setFilePreview(null);
      setFileType(null);
      setShowGalleryModal(false);
      
      // Refresh list
      dispatch(fetchGalleryItems({ 
        page: currentPage, 
        limit: 12, 
        search: gallerySearch, 
        categoryId: selectedCategory 
      }));
    } catch (err) {
      setFormError(err || 'Upload failed.');
    }
  };

  const handleDelete = (id) => {
    showConfirm({
      title: 'Remove Asset',
      message: 'Are you sure you want to remove this media asset? This action cannot be undone.',
      variant: 'danger',
      confirmLabel: 'Remove',
      onConfirm: async () => {
        try {
          await dispatch(deleteGalleryAsset(id)).unwrap();
          const nextPage = items.length === 1 && currentPage > 1 ? currentPage - 1 : currentPage;
          setCurrentPage(nextPage);
          // Re-fetch to ensure list is fully refreshed
          dispatch(fetchGalleryItems({ 
            page: nextPage, 
            limit: 12, 
            search: gallerySearch, 
            categoryId: selectedCategory 
          }));
        } catch (err) {
          showConfirm({
            title: 'Delete Failed',
            message: err || 'Failed to delete asset.',
            variant: 'warning',
            confirmLabel: 'OK',
            showCancel: false,
            onConfirm: () => {},
          });
        }
      },
    });
  };

  const openAddAsset = () => {
    setFormError('');
    setGalleryForm({
      title: '',
      categoryId: categories[0]?.id ? String(categories[0].id) : '',
      file: null
    });
    setFilePreview(null);
    setFileType(null);
    setShowGalleryModal(true);
  };

  const skeletonCards = Array.from({ length: 6 }, (_, index) => index);

  return (
    <div className="space-y-8">
      {/* Header & Controls */}
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <span className="text-accent font-alt font-bold uppercase tracking-[0.2em] text-[10px] sm:text-xs block mb-1">
            Asset Library
          </span>
          <h1 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-charcoal">
            Meditative Gallery
          </h1>
        </div>

        {/* Action Controls */}
        <div className="flex flex-wrap items-center gap-3">
          <input
            type="text"
            placeholder="Search assets..."
            value={gallerySearch}
            onChange={(e) => {
              setCurrentPage(1);
              setGallerySearch(e.target.value);
            }}
            className="bg-white border border-charcoal/10 rounded-xl px-4 py-2.5 text-xs text-charcoal placeholder-charcoal/30 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all shadow-xs"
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
            onClick={openAddAsset}
            className="bg-accent hover:bg-accent-dark text-white font-bold text-xs uppercase tracking-widest px-5 py-2.5 rounded-xl shadow-md transition-all flex items-center gap-2 cursor-pointer shrink-0"
          >
            <HiOutlinePlus className="text-sm" /> Add Media Asset
          </button>
        </div>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-100 text-red-750 rounded-2xl p-4 text-xs font-semibold flex items-center justify-between">
          <span>{error}</span>
          <button 
            onClick={() => dispatch(clearGalleryError())} 
            className="text-red-500 hover:text-red-700"
          >
            Clear
          </button>
        </div>
      )}

      {/* Grid Display */}
      {isLoading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {skeletonCards.map((idx) => (
            <div key={idx} className="aspect-square rounded-2xl border border-charcoal/5 bg-white shadow-sm p-2 flex flex-col justify-between animate-pulse">
              <div className="flex-1 bg-slate-100 rounded-xl" />
              <div className="h-3 bg-slate-100 rounded w-2/3 mt-2 mx-auto" />
            </div>
          ))}
        </div>
      ) : items.length === 0 ? (
        <div className="bg-white border border-charcoal/5 rounded-3xl p-12 text-center shadow-xs">
          <p className="text-charcoal-light/50 text-sm italic">No gallery assets found. Click "Add Media Asset" to upload files.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {items.map((img) => (
            <div key={img.id} className="relative aspect-square rounded-2xl overflow-hidden bg-cream/20 group shadow-sm border border-charcoal/5">
              {img.type === 'video' ? (
                <div className="w-full h-full relative bg-slate-900">
                  <video 
                    src={resolveImage(img.src)} 
                    className="w-full h-full object-cover select-none"
                    muted
                    playsInline
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/25">
                    <div className="w-9 h-9 rounded-full bg-white/30 backdrop-blur-md flex items-center justify-center text-white border border-white/20 shadow">
                      <HiOutlinePlay className="translate-x-[0.5px]" />
                    </div>
                  </div>
                </div>
              ) : (
                <img 
                  src={resolveImage(img.src)} 
                  alt={img.title} 
                  className="w-full h-full object-cover select-none transition-transform duration-500 group-hover:scale-105"
                />
              )}
              
              {/* Category overlay */}
              <span className="absolute top-2 left-2 z-10 bg-charcoal/60 backdrop-blur-md border border-white/10 text-[8px] font-bold uppercase tracking-wider text-white px-2 py-0.5 rounded shadow-xs">
                {img.categoryName || 'Gallery'}
              </span>
              
              {/* Info & Delete Overlay */}
              <div className="absolute inset-0 bg-charcoal/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-3">
                <span className="text-white text-[10px] font-bold uppercase tracking-wider text-center line-clamp-2 leading-relaxed">
                  {img.title}
                </span>
                
                <button
                  onClick={() => handleDelete(img.id)}
                  className="bg-red-650 hover:bg-red-700 border border-red-500/10 text-white font-bold text-[8px] uppercase tracking-wider py-1.5 rounded-xl shadow-md transition-all flex items-center justify-center gap-1 cursor-pointer w-full"
                >
                  <HiOutlineTrash /> Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Pagination Controls */}
      {!isLoading && pagination.totalPages > 1 && (
        <div className="flex items-center justify-between gap-4 bg-white border border-charcoal/5 rounded-2xl px-5 py-4 shadow-sm">
          <p className="text-xs font-bold uppercase tracking-widest text-charcoal-light/60">
            Page {pagination.page} of {pagination.totalPages} • {pagination.total} items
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

      {/* CRUD DIALOG MODAL: UPLOAD DIRECT MEDIA */}
      <AnimatePresence>
        {showGalleryModal && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal/30 backdrop-blur-md"
          >
            <motion.div 
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              className="bg-white rounded-3xl border border-charcoal/10 shadow-2xl w-full max-w-md flex flex-col justify-between relative overflow-visible"
            >
              {/* Modal Header */}
              <div className="px-6 py-4 bg-cream/45 border-b border-charcoal/5 flex items-center justify-between rounded-t-3xl">
                <h3 className="font-heading text-lg font-bold text-charcoal">
                  Add Meditative Media Asset
                </h3>
                <button 
                  onClick={() => setShowGalleryModal(false)}
                  className="p-1.5 rounded-full hover:bg-charcoal/5 text-charcoal-light hover:text-charcoal cursor-pointer"
                >
                  <HiOutlineX />
                </button>
              </div>

              {/* Form Input Container */}
              <form onSubmit={handleGallerySubmit} className="p-6 space-y-5">
                {/* Title */}
                <div className="space-y-1.5">
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-charcoal-light font-alt">Asset Caption Title</label>
                  <input 
                    type="text"
                    required
                    value={galleryForm.title}
                    onChange={(e) => setGalleryForm(prev => ({ ...prev, title: e.target.value }))}
                    placeholder="e.g. Early Morning Salutations"
                    className="w-full bg-slate-50 border border-charcoal/10 rounded-xl px-4 py-3 text-xs text-charcoal focus:outline-none focus:border-accent focus:bg-white transition-all"
                  />
                </div>

                {/* Direct Upload Picker */}
                <div className="space-y-1.5">
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-charcoal-light font-alt">
                    Media File (Image / Video up to 50MB)
                  </label>
                  
                  <div className="flex flex-col gap-3">
                    <div className="flex gap-4 items-center">
                      <div className="w-16 h-16 rounded-xl border border-charcoal/10 overflow-hidden flex items-center justify-center shrink-0 bg-slate-50 shadow-xs relative">
                        {filePreview ? (
                          fileType === 'video' ? (
                            <div className="w-full h-full relative bg-slate-900 flex items-center justify-center">
                              <video src={filePreview} className="w-full h-full object-cover" muted />
                              <HiOutlinePlay className="absolute text-white text-base drop-shadow-sm" />
                            </div>
                          ) : (
                            <img src={filePreview} alt="Preview" className="w-full h-full object-cover" />
                          )
                        ) : (
                          <HiOutlinePhotograph className="text-slate-300 text-2xl" />
                        )}
                      </div>
                      <input
                        type="file"
                        accept="image/*,video/*"
                        onChange={handleFileChange}
                        className="text-xs file:mr-4 file:py-2 file:px-3.5 file:rounded-xl file:border-0 file:text-[10px] file:font-bold file:bg-accent/10 file:text-accent hover:file:bg-accent/20 file:cursor-pointer"
                      />
                    </div>
                  </div>
                </div>

                {/* Category selector */}
                <div className="space-y-1.5">
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-charcoal-light font-alt">Category</label>
                  <CustomSelect
                    value={galleryForm.categoryId}
                    onChange={(val) => setGalleryForm(prev => ({ ...prev, categoryId: val }))}
                    options={categoryOptions}
                    placeholder="Select Category"
                    enableAdd={true}
                    onAddOption={handleCreateCategory}
                    enableDelete={true}
                    onDeleteOption={handleDeleteCategory}
                  />
                </div>

                {formError && (
                  <div className="bg-red-50 border border-red-100 text-red-700 rounded-xl px-4 py-2.5 text-[10px] font-bold uppercase tracking-wider font-alt leading-relaxed">
                    {formError}
                  </div>
                )}

                {/* Submit panel */}
                <div className="border-t border-charcoal/5 pt-4 mt-6 flex items-center justify-end gap-2">
                  <button 
                    type="button"
                    onClick={() => setShowGalleryModal(false)}
                    className="bg-cream/40 border border-charcoal/10 hover:border-charcoal/20 text-charcoal hover:bg-cream px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit"
                    disabled={isUploading}
                    className="bg-accent hover:bg-accent-dark text-white px-6 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 cursor-pointer shadow-md disabled:opacity-65"
                  >
                    {isUploading ? 'Publishing...' : 'Publish Asset'}
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      {/* Custom Themed Confirm Dialog */}
      <ConfirmDialog {...confirmState} onCancel={hideConfirm} />
    </div>
  );
}
