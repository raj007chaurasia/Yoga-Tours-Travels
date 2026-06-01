import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppContext } from '../../context/AppContext';
import { compressImage } from '../../utils/compressor';
import CustomSelect from '../../components/CustomSelect';
import ConfirmDialog, { useConfirmDialog } from '../../components/ConfirmDialog';
import { useDebounce } from '../../hooks/useDebounce';
import {    
  HiOutlineFolder,
  HiOutlinePlus,
  HiOutlineTrash,
  HiOutlinePencilAlt,
  HiOutlineX
} from 'react-icons/hi';

const PACKAGE_IMAGE_LIMIT = 5 * 1024 * 1024;
const PACKAGE_VIDEO_LIMIT = 50 * 1024 * 1024;
const cleanTextRegex = /^[A-Za-z0-9][A-Za-z0-9\s.,'&()\-:/+!?%]*$/;

const emptyForm = {
  id: 0,
  title: '',
  pricePerPerson: "",
  destinationId: '',
  durationDays: "",
  difficulty: 'All Levels',
  categoryId: '',
  description: '',
  coverImage: null,
  coverPreview: '',
  existingCover: '',
  highlights: '',
  inclusions: '',
  exclusions: '',
  galleryImageFiles: [],
  galleryPreviews: [],
  existingGalleryImages: [],
  videoFile: null,
  videoUrl: '',
  videoPreview: '',
  videoDesc: '',
  itinerary: [{ day: 1, title: '', desc: '' }]
};

const splitLines = (value) => value.split('\n').map((item) => item.trim()).filter(Boolean);
const optionize = (items, labelKey = 'name') => items.map((item) => ({ value: String(item.id), label: item[labelKey] }));

function validateClean(value, label, min = 2) {
  const trimmed = String(value || '').trim();
  if (trimmed.length < min) return `${label} is required.`;
  return '';
}

export default function AdminPackages() {
  const {
    destinations,
    destinationLoading,
    packages,
    packageLoading,
    packageError,
    packagePagination,
    packageCategories,
    resolveImage,
    resolveMedia,
    fetchDestinations,
    fetchPackages,
    fetchPackageCategories,
    addPackage,
    updatePackage,
    deletePackage,
    createPackageCategory,
    deletePackageCategory
  } = useAppContext();

  const [pkgSearch, setPkgSearch] = useState('');
  const debouncedSearch = useDebounce(pkgSearch, 500);
  const [currentPage, setCurrentPage] = useState(1);
  const [showPkgModal, setShowPkgModal] = useState(false);
  const [editingPkg, setEditingPkg] = useState(null);
  const [pkgMediaNotice, setPkgMediaNotice] = useState('');
  const [formError, setFormError] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [pkgForm, setPkgForm] = useState(emptyForm);
  const packagesPerPage = 10;
  const { confirmState, showConfirm, hideConfirm } = useConfirmDialog();

  useEffect(() => {
    fetchDestinations({ page: 1, limit: 50 });
    fetchPackageCategories();
  }, []);

  useEffect(() => {
    fetchPackages({ page: currentPage, limit: packagesPerPage, search: debouncedSearch });
  }, [currentPage, debouncedSearch]);

  // Reset page to 1 on search change
  useEffect(() => {
    setCurrentPage(1);
  }, [debouncedSearch]);

  const destinationOptions = useMemo(() => optionize(destinations), [destinations]);
  const categoryOptions = useMemo(() => optionize(packageCategories), [packageCategories]);

  const resetForm = () => {
    setFormError('');
    setPkgMediaNotice('');
    setPkgForm({
      ...emptyForm,
      destinationId: destinations[0]?.id ? String(destinations[0].id) : '',
      categoryId: packageCategories[0]?.id ? String(packageCategories[0].id) : '',
    });
  };

  const openAddPkg = () => {
    setEditingPkg(null);
    resetForm();
    setShowPkgModal(true);
  };

  const openEditPkg = (pkg) => {
    setEditingPkg(pkg);
    setFormError('');
    setPkgMediaNotice('');
    setPkgForm({
      ...emptyForm,
      id: pkg.id,
      title: pkg.title || '',
      pricePerPerson: pkg.pricePerPerson ?? pkg.price ?? 0,
      destinationId: String(pkg.destinationId || ''),
      durationDays: pkg.durationDays ?? pkg.duration ?? 1,
      difficulty: pkg.difficulty || 'All Levels',
      categoryId: String(pkg.categoryId || ''),
      description: pkg.description || pkg.desc || '',
      existingCover: pkg.coverImagePath || pkg.img || '',
      highlights: (pkg.highlights || []).join('\n'),
      inclusions: (pkg.inclusions || []).join('\n'),
      exclusions: (pkg.exclusions || []).join('\n'),
      existingGalleryImages: pkg.galleryImages || [],
      videoUrl: pkg.videoUrl || '',
      videoDesc: pkg.videoDesc || pkg.video_desc || '',
      itinerary: pkg.itinerary?.length ? pkg.itinerary.map((it, index) => ({
        day: index + 1,
        title: it.title || '',
        desc: it.desc || it.details || '',
      })) : [{ day: 1, title: '', desc: '' }],
    });
    setShowPkgModal(true);
  };

  const addItineraryDay = () => {
    setPkgForm(prev => ({
      ...prev,
      itinerary: [...prev.itinerary, { day: prev.itinerary.length + 1, title: '', desc: '' }]
    }));
  };

  const removeItineraryDay = (index) => {
    if (pkgForm.itinerary.length <= 1) return;
    setPkgForm(prev => ({
      ...prev,
      itinerary: prev.itinerary.filter((_, idx) => idx !== index).map((it, idx) => ({ ...it, day: idx + 1 }))
    }));
  };

  const updateItineraryField = (index, field, value) => {
    setPkgForm(prev => ({
      ...prev,
      itinerary: prev.itinerary.map((it, idx) => idx === index ? { ...it, [field]: value } : it)
    }));
  };

  const handlePkgGalleryUpload = async (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;

    const remaining = 6 - (pkgForm.galleryImageFiles.length || 0);
    const validFiles = files.filter((file) => file.type.startsWith('image/')).slice(0, remaining);

    if (validFiles.length !== files.length) {
      setPkgMediaNotice('Some gallery files were skipped. Only images are allowed.');
    } else {
      setPkgMediaNotice('');
    }

    if (!validFiles.length) {
      e.target.value = '';
      return;
    }

    try {
      const compressedFiles = await Promise.all(validFiles.map(file => compressImage(file)));
      setPkgForm(prev => ({
        ...prev,
        galleryImageFiles: [...prev.galleryImageFiles, ...compressedFiles].slice(0, 6),
        galleryPreviews: [...prev.galleryPreviews, ...compressedFiles.map((file) => URL.createObjectURL(file))].slice(0, 6),
        existingGalleryImages: compressedFiles.length ? [] : prev.existingGalleryImages,
      }));
    } catch (err) {
      setPkgForm(prev => ({
        ...prev,
        galleryImageFiles: [...prev.galleryImageFiles, ...validFiles].slice(0, 6),
        galleryPreviews: [...prev.galleryPreviews, ...validFiles.map((file) => URL.createObjectURL(file))].slice(0, 6),
        existingGalleryImages: validFiles.length ? [] : prev.existingGalleryImages,
      }));
    }
    e.target.value = '';
  };

  const removePkgGalleryImage = (index) => {
    setPkgForm(prev => ({
      ...prev,
      galleryImageFiles: prev.galleryImageFiles.filter((_, i) => i !== index),
      galleryPreviews: prev.galleryPreviews.filter((_, i) => i !== index)
    }));
  };

  const handlePkgCoverUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setPkgMediaNotice('Cover image must be an image file.');
      e.target.value = '';
      return;
    }

    try {
      const compressed = await compressImage(file);
      setPkgForm(prev => ({
        ...prev,
        coverImage: compressed,
        coverPreview: URL.createObjectURL(compressed),
      }));
      setPkgMediaNotice(`Cover image selected and compressed: ${compressed.name}.`);
    } catch (err) {
      setPkgForm(prev => ({
        ...prev,
        coverImage: file,
        coverPreview: URL.createObjectURL(file),
      }));
      setPkgMediaNotice(`Cover image selected: ${file.name}.`);
    }
    e.target.value = '';
  };

  const handlePkgVideoUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('video/') || file.size > PACKAGE_VIDEO_LIMIT) {
      setPkgMediaNotice('Tour video must be an MP4 or WebM file under 50 MB.');
      e.target.value = '';
      return;
    }

    setPkgForm(prev => {
      if (prev.videoPreview) URL.revokeObjectURL(prev.videoPreview);
      return {
        ...prev,
        videoFile: file,
        videoUrl: file.name,
        videoPreview: URL.createObjectURL(file)
      };
    });
    setPkgMediaNotice(`Tour video selected: ${file.name}.`);
    e.target.value = '';
  };

  const validateForm = () => {
    const titleError = validateClean(pkgForm.title, 'Package title', 3);
    if (titleError) return titleError;
    if (!pkgForm.destinationId) return 'Destination selection is required.';
    if (!pkgForm.categoryId) return 'Category selection is required.';
    if (Number(pkgForm.pricePerPerson) < 0) return 'Price cannot be less than 0.';
    if (Number(pkgForm.durationDays) < 1) return 'Duration must be at least 1 day.';
    if (pkgForm.description.trim().length < 20) return 'Description must be at least 20 characters long.';
    if (splitLines(pkgForm.highlights).length === 0) return 'At least one highlight is required.';
    if (splitLines(pkgForm.inclusions).length === 0) return 'At least one inclusion is required.';
    if (!editingPkg && !pkgForm.coverImage) return 'Cover image is required.';

    for (let i = 0; i < pkgForm.itinerary.length; i++) {
      const item = pkgForm.itinerary[i];
      const title = item.title.trim();
      const desc = item.desc.trim();
      if (title.length < 2) return `Day ${i + 1}: Title must be at least 2 characters.`;
      if (title.length > 140) return `Day ${i + 1}: Title must be under 140 characters.`;
      if (desc.length < 10) return `Day ${i + 1}: Description must be at least 10 characters (currently ${desc.length}).`;
      if (desc.length > 1200) return `Day ${i + 1}: Description must be under 1200 characters.`;
    }
    return '';
  };

  const handlePkgSubmit = async (e) => {
    e.preventDefault();
    setFormError('');
    const error = validateForm();
    if (error) {
      setFormError(error);
      return;
    }

    setIsSaving(true);
    try {
      const payload = {
        id: editingPkg?.id || 0,
        title: pkgForm.title.trim(),
        pricePerPerson: Number(pkgForm.pricePerPerson),
        destinationId: Number(pkgForm.destinationId),
        durationDays: Number(pkgForm.durationDays),
        difficulty: pkgForm.difficulty.trim(),
        categoryId: Number(pkgForm.categoryId),
        description: pkgForm.description.trim(),
        videoDesc: pkgForm.videoDesc.trim(),
        coverImage: pkgForm.coverImage,
        highlights: splitLines(pkgForm.highlights),
        inclusions: splitLines(pkgForm.inclusions),
        exclusions: splitLines(pkgForm.exclusions),
        galleryImageFiles: pkgForm.galleryImageFiles,
        videoFile: pkgForm.videoFile,
        itinerary: pkgForm.itinerary.map((it, index) => ({
          day: index + 1,
          title: it.title.trim(),
          desc: it.desc.trim(),
          details: it.desc.trim(),
        }))
      };

      if (editingPkg) {
        await updatePackage(editingPkg.id, payload);
      } else {
        await addPackage(payload);
      }
      setShowPkgModal(false);
      fetchPackages({ page: currentPage, limit: packagesPerPage, search: pkgSearch });
    } catch (saveError) {
      setFormError(saveError.message || 'Failed to save package.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeletePackage = (id) => {
    showConfirm({
      title: 'Delete Package',
      message: 'Are you sure you want to delete this package? This action cannot be undone.',
      variant: 'danger',
      confirmLabel: 'Delete',
      onConfirm: async () => {
        setDeletingId(id);
        try {
          await deletePackage(id);
          const nextPage = packages.length === 1 && currentPage > 1 ? currentPage - 1 : currentPage;
          setCurrentPage(nextPage);
          fetchPackages({ page: nextPage, limit: packagesPerPage, search: pkgSearch });
        } finally {
          setDeletingId(null);
        }
      },
    });
  };

  const handleCreateCategory = async (name) => {
    try {
      const category = await createPackageCategory(name);
      setPkgForm(prev => ({ ...prev, categoryId: String(category.id) }));
    } catch (err) {
      showConfirm({
        title: 'Error',
        message: err.message || 'Failed to save category.',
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
      message: 'Are you sure you want to delete this category? Categories with linked packages cannot be deleted.',
      variant: 'danger',
      confirmLabel: 'Delete',
      onConfirm: async () => {
        try {
          await deletePackageCategory(id);
          setPkgForm(prev => {
            if (String(id) === String(prev.categoryId)) {
              return { ...prev, categoryId: '' };
            }
            return prev;
          });
        } catch (err) {
          showConfirm({
            title: 'Cannot Delete',
            message: err.message || 'This category has linked packages. Remove them first.',
            variant: 'warning',
            confirmLabel: 'OK',
            showCancel: false,
            onConfirm: () => {},
          });
        }
      },
    });
  };

  const skeletonRows = Array.from({ length: 6 }, (_, index) => index);

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <h1 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-charcoal">
            Packages
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <input
            type="text"
            placeholder="Search packages..."
            value={pkgSearch}
            onChange={(e) => {
              setCurrentPage(1);
              setPkgSearch(e.target.value);
            }}
            className="bg-white border border-charcoal/10 rounded-xl px-4 py-2.5 text-xs text-charcoal placeholder-charcoal/30 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all"
          />
          <button
            onClick={openAddPkg}
            className="bg-accent hover:bg-accent-dark text-white font-bold text-xs uppercase tracking-widest px-5 py-2.5 rounded-xl shadow-md transition-all flex items-center gap-2 cursor-pointer shrink-0"
          >
            <HiOutlinePlus className="text-sm" /> Add Package
          </button>
        </div>
      </div>

      {packageError && (
        <div className="bg-red-50 border border-red-100 text-red-700 rounded-2xl p-4 text-sm">
          {packageError}
        </div>
      )}

      {packageLoading ? (
        <div className="bg-white border border-charcoal/5 rounded-2xl overflow-hidden shadow-sm">
          {skeletonRows.map((row) => (
            <div key={row} className="grid grid-cols-5 gap-4 px-6 py-5 border-b border-charcoal/5 animate-pulse">
              <div className="h-4 bg-slate-100 rounded col-span-1" />
              <div className="h-4 bg-slate-100 rounded col-span-1" />
              <div className="h-4 bg-slate-100 rounded col-span-1" />
              <div className="h-4 bg-slate-100 rounded col-span-1" />
              <div className="h-4 bg-slate-100 rounded col-span-1" />
            </div>
          ))}
        </div>
      ) : packages.length === 0 ? (
        <div className="bg-white border border-charcoal/5 rounded-3xl p-12 text-center shadow-xs">
          <p className="text-charcoal-light/50 text-sm italic">No packages found matching your criteria.</p>
        </div>
      ) : (
        <div className="bg-white border border-charcoal/5 rounded-2xl overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-cream/45 border-b border-charcoal/5 text-charcoal-light/75 uppercase tracking-wider font-bold">
                  <th className="px-6 py-4">Package</th>
                  <th className="px-6 py-4">Destination</th>
                  <th className="px-6 py-4">Category</th>
                  <th className="px-6 py-4">Duration</th>
                  <th className="px-6 py-4">Price / Person</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-charcoal/5">
                {packages.map((pkg) => (
                  <tr key={pkg.id} className="hover:bg-cream/20 transition-colors">
                    <td className="px-6 py-4 font-semibold text-charcoal uppercase tracking-wide">
                      {pkg.title}
                    </td>
                    <td className="px-6 py-4 text-charcoal-light">{pkg.destination}</td>
                    <td className="px-6 py-4 text-charcoal-light">{pkg.category}</td>
                    <td className="px-6 py-4 font-bold text-primary uppercase text-[9px] font-alt tracking-widest">
                      {pkg.duration} Days
                    </td>
                    <td className="px-6 py-4 font-bold text-accent font-alt text-sm">
                      ₹{Number(pkg.price || 0).toLocaleString()}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => openEditPkg(pkg)}
                          className="bg-cream/50 border border-charcoal/10 hover:border-charcoal/20 text-charcoal hover:bg-cream p-2 rounded-xl transition-all cursor-pointer shadow-xs"
                          title="Edit Package"
                        >
                          <HiOutlinePencilAlt />
                        </button>
                        <button
                          onClick={() => handleDeletePackage(pkg.id)}
                          disabled={deletingId === pkg.id}
                          className="bg-red-50 border border-red-200 hover:bg-red-100 text-red-650 hover:text-red-700 p-2 rounded-xl transition-all cursor-pointer shadow-xs disabled:opacity-50"
                          title="Delete Package"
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
        </div>
      )}

      {!packageLoading && packagePagination.totalPages > 1 && (
        <div className="flex items-center justify-between gap-4 bg-white border border-charcoal/5 rounded-2xl px-5 py-4">
          <p className="text-xs font-bold uppercase tracking-widest text-charcoal-light/60">
            Page {packagePagination.page} of {packagePagination.totalPages} • {packagePagination.total} packages
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={currentPage <= 1}
              onClick={() => setCurrentPage((page) => Math.max(page - 1, 1))}
              className="px-4 py-2 rounded-xl border border-charcoal/10 text-xs font-bold uppercase tracking-wider disabled:opacity-40"
            >
              Prev
            </button>
            <button
              type="button"
              disabled={currentPage >= packagePagination.totalPages}
              onClick={() => setCurrentPage((page) => page + 1)}
              className="px-4 py-2 rounded-xl border border-charcoal/10 text-xs font-bold uppercase tracking-wider disabled:opacity-40"
            >
              Next
            </button>
          </div>
        </div>
      )}

      <AnimatePresence>
        {showPkgModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal/30 backdrop-blur-md overflow-hidden"
          >
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              className="bg-white rounded-3xl border border-charcoal/10 shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col justify-between"
            >
              <div className="px-6 py-4 bg-cream/45 border-b border-charcoal/5 flex items-center justify-between shrink-0">
                <h3 className="font-heading text-lg font-bold text-charcoal">
                  {editingPkg ? `Modify Package: ${editingPkg.title}` : 'Add Healing Retreat Package'}
                </h3>
                <button
                  onClick={() => setShowPkgModal(false)}
                  className="p-1.5 rounded-full hover:bg-charcoal/5 text-charcoal-light hover:text-charcoal cursor-pointer"
                >
                  <HiOutlineX />
                </button>
              </div>

              <form onSubmit={handlePkgSubmit} className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-6">
                {pkgMediaNotice && (
                  <div className="bg-[#FAF9F5] border border-accent/25 rounded-2xl p-4 text-[10px] leading-relaxed text-slate-700 font-alt font-bold uppercase tracking-wider flex items-center gap-1.5">
                    <HiOutlineFolder className="text-sm shrink-0" /> {pkgMediaNotice}
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="space-y-1.5 md:col-span-2">
                    <label className="block text-[10px] font-bold uppercase tracking-widest text-charcoal-light font-alt">Package Title</label>
                    <input
                      type="text"
                      required
                      minLength={3}
                      maxLength={160}
                      value={pkgForm.title}
                      onChange={(e) => setPkgForm(prev => ({ ...prev, title: e.target.value }))}
                      className="w-full bg-slate-50 border border-charcoal/10 rounded-xl px-4 py-3 text-xs text-charcoal focus:outline-none focus:border-accent focus:bg-white transition-all"
                    />
                    <span className="text-[9px] text-charcoal/70 font-medium">3–160 characters • {pkgForm.title.trim().length}/160</span>
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-[10px] font-bold uppercase tracking-widest text-charcoal-light font-alt">Price per person (INR)</label>
                    <input
                      type="number"
                      required
                      min="0"
                      value={pkgForm.pricePerPerson}
                      onChange={(e) => setPkgForm(prev => ({ ...prev, pricePerPerson: e.target.value }))}
                      className="w-full bg-slate-50 border border-charcoal/10 rounded-xl px-4 py-3 text-xs text-charcoal focus:outline-none focus:border-accent focus:bg-white transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
                  <div className="space-y-1.5">
                    <label className="block text-[10px] font-bold uppercase tracking-widest text-charcoal-light font-alt">Destination</label>
                    <CustomSelect
                      value={String(pkgForm.destinationId)}
                      onChange={(val) => setPkgForm(prev => ({ ...prev, destinationId: val }))}
                      options={destinationOptions}
                      placeholder={destinationLoading ? 'Loading...' : 'Select Destination'}
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-[10px] font-bold uppercase tracking-widest text-charcoal-light font-alt">Duration (Days)</label>
                    <input
                      type="number"
                      required
                      min="1"
                      max="365"
                      value={pkgForm.durationDays}
                      onChange={(e) => setPkgForm(prev => ({ ...prev, durationDays: e.target.value }))}
                      className="w-full bg-slate-50 border border-charcoal/10 rounded-xl px-4 py-3 text-xs text-charcoal focus:outline-none focus:border-accent focus:bg-white transition-all"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-[10px] font-bold uppercase tracking-widest text-charcoal-light font-alt">Difficulty</label>
                    <input
                      type="text"
                      value={pkgForm.difficulty}
                      onChange={(e) => setPkgForm(prev => ({ ...prev, difficulty: e.target.value }))}
                      className="w-full bg-slate-50 border border-charcoal/10 rounded-xl px-4 py-3 text-xs text-charcoal focus:outline-none focus:border-accent focus:bg-white transition-all"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-[10px] font-bold uppercase tracking-widest text-charcoal-light font-alt">Category</label>
                    <CustomSelect
                      value={String(pkgForm.categoryId)}
                      onChange={(val) => setPkgForm(prev => ({ ...prev, categoryId: val }))}
                      options={categoryOptions}
                      placeholder="Select Category"
                      enableAdd={true}
                      onAddOption={handleCreateCategory}
                      enableDelete={true}
                      onDeleteOption={handleDeleteCategory}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-1.5 sm:col-span-2">
                    <label className="block text-[10px] font-bold uppercase tracking-widest text-charcoal-light font-alt">Cover Image File (Under 5 MB)</label>
                    <div className="flex gap-4 items-center">
                      <div className="w-12 h-12 rounded-xl border border-charcoal/10 overflow-hidden flex items-center justify-center shrink-0 bg-slate-100">
                        {(pkgForm.coverPreview || pkgForm.existingCover) ? (
                          <img src={pkgForm.coverPreview || resolveImage(pkgForm.existingCover)} alt="preview" className="w-full h-full object-cover" />
                        ) : (
                          <span className="text-[9px] text-slate-300">None</span>
                        )}
                      </div>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handlePkgCoverUpload}
                        className="text-xs file:mr-4 file:py-1.5 file:px-3 file:rounded-xl file:border-0 file:text-[10px] file:font-bold file:bg-accent/10 file:text-accent hover:file:bg-accent/20 file:cursor-pointer"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-charcoal-light font-alt">Serene Sanctuary Summary</label>
                  <textarea
                    rows="3"
                    required
                    minLength={20}
                    value={pkgForm.description}
                    onChange={(e) => setPkgForm(prev => ({ ...prev, description: e.target.value }))}
                    className="w-full bg-slate-50 border border-charcoal/10 rounded-xl px-4 py-3 text-xs text-charcoal focus:outline-none focus:border-accent focus:bg-white transition-all resize-none"
                  />
                  <span className={`text-[9px] font-medium ${pkgForm.description.trim().length < 20 ? 'text-accent' : 'text-charcoal/70'}`}>Min 20 characters required • {pkgForm.description.trim().length}/5000</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="space-y-1.5">
                    <label className="block text-[10px] font-bold uppercase tracking-widest text-charcoal-light font-alt">Highlights (one per line)</label>
                    <textarea rows="4" required value={pkgForm.highlights} onChange={(e) => setPkgForm(prev => ({ ...prev, highlights: e.target.value }))} className="w-full bg-slate-50 border border-charcoal/10 rounded-xl px-4 py-3 text-xs text-charcoal focus:outline-none focus:border-accent focus:bg-white transition-all resize-none" />
                    <span className="text-[9px] text-charcoal/70 font-medium">Each line = 1 highlight • 2–240 chars per line</span>
                  </div>
                  <div className="space-y-1.5">
                    <label className="block text-[10px] font-bold uppercase tracking-widest text-charcoal-light font-alt">Inclusions (one per line)</label>
                    <textarea rows="4" required value={pkgForm.inclusions} onChange={(e) => setPkgForm(prev => ({ ...prev, inclusions: e.target.value }))} className="w-full bg-slate-50 border border-charcoal/10 rounded-xl px-4 py-3 text-xs text-charcoal focus:outline-none focus:border-accent focus:bg-white transition-all resize-none" />
                    <span className="text-[9px] text-charcoal/70 font-medium">Each line = 1 inclusion • 2–240 chars per line</span>
                  </div>
                  <div className="space-y-1.5">
                    <label className="block text-[10px] font-bold uppercase tracking-widest text-charcoal-light font-alt">Exclusions (one per line, optional)</label>
                    <textarea rows="4" value={pkgForm.exclusions} onChange={(e) => setPkgForm(prev => ({ ...prev, exclusions: e.target.value }))} className="w-full bg-slate-50 border border-charcoal/10 rounded-xl px-4 py-3 text-xs text-charcoal focus:outline-none focus:border-accent focus:bg-white transition-all resize-none" />
                    <span className="text-[9px] text-charcoal/70 font-medium">Optional • Max 240 chars per line</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-charcoal/5 pt-6">
                  <div className="space-y-3">
                    <label className="block text-[10px] font-bold uppercase tracking-widest text-charcoal-light font-alt">Media Gallery (Up to 6 Images, Under 5 MB each)</label>
                    <input type="file" multiple accept="image/*" onChange={handlePkgGalleryUpload} className="text-xs file:mr-4 file:py-1.5 file:px-3 file:rounded-xl file:border-0 file:text-[10px] file:font-bold file:bg-accent/10 file:text-accent hover:file:bg-accent/20 file:cursor-pointer" />
                    <div className="grid grid-cols-6 gap-2 mt-2">
                      {pkgForm.galleryPreviews.map((img, idx) => (
                        <div key={img} className="relative aspect-square border border-charcoal/10 rounded-lg overflow-hidden bg-slate-50 group">
                          <img src={img} alt="gallery" className="w-full h-full object-cover" />
                          <button type="button" onClick={() => removePkgGalleryImage(idx)} className="absolute inset-0 bg-red-650/80 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-xs cursor-pointer">
                            <HiOutlineTrash />
                          </button>
                        </div>
                      ))}
                      {pkgForm.galleryPreviews.length === 0 && pkgForm.existingGalleryImages.map((img) => (
                        <div key={img} className="aspect-square border border-charcoal/10 rounded-lg overflow-hidden bg-slate-50">
                          <img src={resolveImage(img)} alt="gallery" className="w-full h-full object-cover" />
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-3">
                    <label className="block text-[10px] font-bold uppercase tracking-widest text-charcoal-light font-alt">Tour Cinematic Video File (MP4/WebM, Under 50 MB)</label>
                    <input type="file" accept="video/*" onChange={handlePkgVideoUpload} className="text-xs file:mr-4 file:py-1.5 file:px-3 file:rounded-xl file:border-0 file:text-[10px] file:font-bold file:bg-accent/10 file:text-accent hover:file:bg-accent/20 file:cursor-pointer" />
                    {pkgForm.videoPreview || pkgForm.videoUrl ? (
                      <div className="space-y-3">
                        <div className="relative rounded-xl border border-charcoal/10 overflow-hidden bg-slate-50 max-w-xs shadow-sm group">
                          <video
                            src={pkgForm.videoPreview || resolveMedia(pkgForm.videoUrl)}
                            controls
                            className="w-full aspect-video object-cover"
                          />
                          <button
                            type="button"
                            onClick={() => {
                              setPkgForm(prev => {
                                if (prev.videoPreview) URL.revokeObjectURL(prev.videoPreview);
                                return { ...prev, videoFile: null, videoUrl: '', videoPreview: '', videoDesc: '' };
                              });
                            }}
                            className="absolute top-2 right-2 p-1.5 rounded-full bg-red-650/80 hover:bg-red-700 text-white cursor-pointer transition-colors shadow-md flex items-center justify-center"
                            title="Remove video"
                          >
                            <HiOutlineX className="text-xs" />
                          </button>
                        </div>

                        <div className="space-y-1">
                          <label className="block text-[8px] font-bold uppercase tracking-wider text-charcoal-light/80 font-alt">Video Description / Caption</label>
                          <input
                            type="text"
                            placeholder="e.g. Sip a virtual cup of herbal tea..."
                            maxLength={255}
                            value={pkgForm.videoDesc}
                            onChange={(e) => setPkgForm(prev => ({ ...prev, videoDesc: e.target.value }))}
                            className="w-full bg-slate-50 border border-charcoal/10 rounded-lg px-3 py-2 text-xs text-charcoal focus:outline-none focus:border-accent"
                          />
                        </div>
                      </div>
                    ) : (
                      <span className="block text-[9px] text-slate-400 font-bold font-alt mt-1.5 uppercase tracking-wider">No video selected.</span>
                    )}
                  </div>
                </div>

                <div className="border-t border-charcoal/5 pt-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <label className="block text-[10px] font-bold uppercase tracking-widest text-charcoal-light font-alt">
                      Day-by-Day Journey Itinerary ({pkgForm.itinerary.length} {pkgForm.itinerary.length === 1 ? 'Day' : 'Days'})
                    </label>
                  </div>

                  <div className="space-y-3.5">
                    {pkgForm.itinerary.map((it, idx) => (
                      <div key={it.day} className="bg-slate-50/50 border border-charcoal/5 rounded-2xl p-4 sm:p-5 flex items-start gap-4 transition-all hover:bg-slate-50/80 group">
                        {/* Beautiful chronological circle */}
                        <div className="w-8 h-8 rounded-full bg-accent/10 text-accent font-alt font-bold flex items-center justify-center text-xs shrink-0 shadow-sm border border-accent/5">
                          {idx + 1}
                        </div>
                        
                        <div className="flex-1 space-y-3">
                          <div className="space-y-1">
                            <input 
                              type="text" 
                              required 
                              maxLength={140}
                              placeholder={`Day ${idx + 1} Title (e.g. Awakening Meditation & Sound Bath)`} 
                              value={it.title} 
                              onChange={(e) => updateItineraryField(idx, 'title', e.target.value)} 
                              className="w-full bg-white border border-charcoal/10 rounded-xl px-4 py-2.5 text-xs text-charcoal font-semibold focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all shadow-2xs" 
                            />
                            <span className={`text-[9px] font-medium ${it.title.trim().length > 0 && it.title.trim().length < 2 ? 'text-accent' : 'text-charcoal/70'}`}>2–140 chars • {it.title.trim().length}/140</span>
                          </div>
                          <div className="space-y-1">
                            <textarea 
                              rows="2.5" 
                              required 
                              maxLength={1200}
                              placeholder="Describe this day's spiritual details, activities, classes, meals, and excursions in detail (min 10 characters)..." 
                              value={it.desc} 
                              onChange={(e) => updateItineraryField(idx, 'desc', e.target.value)} 
                              className="w-full bg-white border border-charcoal/10 rounded-xl px-4 py-2.5 text-xs text-charcoal focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all resize-none shadow-2xs" 
                            />
                            <span className={`text-[9px] font-medium ${it.desc.trim().length > 0 && it.desc.trim().length < 10 ? 'text-accent' : 'text-charcoal/70'}`}>Min 10 chars required • {it.desc.trim().length}/1200</span>
                          </div>
                        </div>

                        {/* Delete action */}
                        {pkgForm.itinerary.length > 1 && (
                          <button 
                            type="button" 
                            onClick={() => removeItineraryDay(idx)} 
                            className="bg-red-50 border border-red-200 text-red-650 hover:bg-red-100 hover:text-red-700 p-2.5 rounded-xl text-xs transition-all shadow-2xs cursor-pointer opacity-50 group-hover:opacity-100 focus:opacity-100 shrink-0 self-center"
                            title="Remove this day"
                          >
                            <HiOutlineTrash className="text-sm" />
                          </button>
                        )}
                      </div>
                    ))}

                    {/* Bottom Add Day Button */}
                    <button 
                      type="button" 
                      onClick={addItineraryDay} 
                      className="w-full py-3.5 border-2 border-dashed border-charcoal/10 hover:border-accent hover:text-accent hover:bg-accent/5 text-charcoal/50 rounded-2xl flex items-center justify-center gap-2 font-bold text-[10px] uppercase tracking-widest transition-all cursor-pointer shadow-2xs mt-2"
                    >
                      <HiOutlinePlus className="text-xs animate-pulse" /> Add Journey Day
                    </button>
                  </div>
                </div>

                {formError && (
                  <div className="bg-red-50 border border-red-100 text-red-700 rounded-xl px-4 py-3 text-xs">
                    {formError}
                  </div>
                )}

                <div className="border-t border-charcoal/5 pt-4 flex items-center justify-end gap-2 shrink-0">
                  <button type="button" onClick={() => setShowPkgModal(false)} className="bg-cream/40 border border-charcoal/10 hover:border-charcoal/20 text-charcoal hover:bg-cream px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer">
                    Cancel
                  </button>
                  <button type="submit" disabled={isSaving} className="bg-accent hover:bg-accent-dark text-white px-6 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 cursor-pointer shadow-md disabled:opacity-60">
                    {isSaving ? 'Saving...' : editingPkg ? 'Update Package' : 'Publish Package'}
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
