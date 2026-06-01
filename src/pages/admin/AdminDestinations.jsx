import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppContext } from '../../context/AppContext';
import { compressImage } from '../../utils/compressor';
import ConfirmDialog, { useConfirmDialog } from '../../components/ConfirmDialog';
import { useDebounce } from '../../hooks/useDebounce';
import { 
  HiOutlineLocationMarker, 
  HiOutlinePlus, 
  HiOutlineTrash, 
  HiOutlinePencilAlt, 
  HiOutlineX,
  HiOutlineCheckCircle
} from 'react-icons/hi';

export default function AdminDestinations() {
  const {
    destinations,
    destinationLoading,
    destinationError,
    destinationPagination,
    resolveImage,
    fetchDestinations,
    saveDestination,
    deleteDestination
  } = useAppContext();

  // states
  const [destSearch, setDestSearch] = useState('');
  const debouncedSearch = useDebounce(destSearch, 500);
  const [currentPage, setCurrentPage] = useState(1);
  const [showDestModal, setShowDestModal] = useState(false);
  const [editingDest, setEditingDest] = useState(null); 
  const [formError, setFormError] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [destForm, setDestForm] = useState({
    id: 0,
    name: '',
    location: '',
    desc: '',
    image: null
  });
  const [destImagePreview, setDestImagePreview] = useState(null);
  const destinationsPerPage = 9;
  const { confirmState, showConfirm, hideConfirm } = useConfirmDialog();

  useEffect(() => {
    fetchDestinations({ page: currentPage, limit: destinationsPerPage, search: debouncedSearch });
  }, [currentPage, debouncedSearch]);

  // Reset pagination to first page whenever search changes
  useEffect(() => {
    setCurrentPage(1);
  }, [debouncedSearch]);

  const openAddDest = () => {
    setEditingDest(null);
    setFormError('');
    setDestForm({ id: 0, name: '', location: '', desc: '', image: null });
    setDestImagePreview(null);
    setShowDestModal(true);
  };

  const openEditDest = (dest) => {
    setEditingDest(dest);
    setFormError('');
    setDestForm({
      id: dest.id,
      name: dest.name,
      location: dest.location,
      desc: dest.desc || '',
      image: null,
    });
    setDestImagePreview(dest.img ? resolveImage(dest.img) : null);
    setShowDestModal(true);
  };

  const handleDestImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    try {
      const compressed = await compressImage(file);
      setDestForm(prev => ({ ...prev, image: compressed }));
      setDestImagePreview(URL.createObjectURL(compressed));
    } catch (err) {
      setDestForm(prev => ({ ...prev, image: file }));
      setDestImagePreview(URL.createObjectURL(file));
    }
  };

  const handleDestSubmit = async (e) => {
    e.preventDefault();
    setFormError('');
    setIsSaving(true);

    try {
      await saveDestination({
        id: editingDest?.id || 0,
        name: destForm.name,
        location: destForm.location,
        desc: destForm.desc,
        image: destForm.image,
      });
      setShowDestModal(false);
      fetchDestinations({ page: currentPage, limit: destinationsPerPage, search: destSearch });
    } catch (error) {
      setFormError(error.message || 'Failed to save destination.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteDestination = (id) => {
    showConfirm({
      title: 'Delete Destination',
      message: 'Are you sure you want to delete this destination? This action cannot be undone.',
      variant: 'danger',
      confirmLabel: 'Delete',
      onConfirm: async () => {
        setDeletingId(id);
        try {
          await deleteDestination(id);
          const nextPage = destinations.length === 1 && currentPage > 1 ? currentPage - 1 : currentPage;
          setCurrentPage(nextPage);
          fetchDestinations({ page: nextPage, limit: destinationsPerPage, search: destSearch });
        } finally {
          setDeletingId(null);
        }
      },
    });
  };

  const skeletonCards = Array.from({ length: 6 }, (_, index) => index);

  return (
    <div className="space-y-8">
      {/* Header and Controls */}
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <span className="text-accent font-alt font-bold uppercase tracking-[0.2em] text-[10px] sm:text-xs block mb-1">
            Card Manager
          </span>
          <h1 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-charcoal">
            Popular Destinations
          </h1>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-3">
          <input 
            type="text"
            placeholder="Search destinations..."
            value={destSearch}
            onChange={(e) => {
              setCurrentPage(1);
              setDestSearch(e.target.value);
            }}
            className="bg-white border border-charcoal/10 rounded-xl px-4 py-2.5 text-xs text-charcoal placeholder-charcoal/30 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all"
          />
          <button
            onClick={openAddDest}
            className="bg-accent hover:bg-accent-dark text-white font-bold text-xs uppercase tracking-widest px-5 py-2.5 rounded-xl shadow-md transition-all flex items-center gap-2 cursor-pointer shrink-0"
          >
            <HiOutlinePlus className="text-sm" /> Add New
          </button>
        </div>
      </div>

      {/* Grid display */}
      {destinationError && (
        <div className="bg-red-50 border border-red-100 text-red-700 rounded-2xl p-4 text-sm">
          {destinationError}
        </div>
      )}

      {destinationLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skeletonCards.map((item) => (
            <div key={item} className="bg-white border border-charcoal/5 rounded-2xl overflow-hidden shadow-sm animate-pulse">
              <div className="h-44 bg-slate-100" />
              <div className="p-5 space-y-3">
                <div className="h-3 bg-slate-100 rounded w-1/3" />
                <div className="h-5 bg-slate-100 rounded w-2/3" />
                <div className="h-3 bg-slate-100 rounded" />
                <div className="h-3 bg-slate-100 rounded w-4/5" />
              </div>
            </div>
          ))}
        </div>
      ) : destinations.length === 0 ? (
        <div className="bg-white border border-charcoal/5 rounded-3xl p-12 text-center shadow-xs">
          <p className="text-charcoal-light/50 text-sm italic">No destinations found matching your criteria.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {destinations.map((dest) => (
            <div key={dest.id} className="bg-white border border-charcoal/5 rounded-2xl overflow-hidden shadow-sm flex flex-col justify-between group hover:shadow-md transition-shadow">
              <div className="relative h-44 overflow-hidden bg-slate-100">
                <img 
                  src={resolveImage(dest.img)} 
                  alt={dest.name} 
                  className="w-full h-full object-cover select-none group-hover:scale-105 transition-transform duration-700"
                />
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="flex items-center gap-1.5 text-accent text-[10px] font-bold uppercase tracking-wider font-alt">
                    <HiOutlineLocationMarker /> {dest.location}
                  </div>
                  <h4 className="font-heading text-lg font-bold text-charcoal">{dest.name}</h4>
                  <p className="text-charcoal-light text-xs leading-relaxed font-light line-clamp-3">
                    {dest.desc}
                  </p>
                </div>

                <div className="flex items-center justify-end pt-4 mt-4 border-t border-charcoal/5">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => openEditDest(dest)}
                      className="bg-cream/50 border border-charcoal/10 hover:border-charcoal/20 text-charcoal hover:bg-cream p-2 rounded-xl transition-all cursor-pointer shadow-xs"
                      title="Edit Destination"
                    >
                      <HiOutlinePencilAlt />
                    </button>
                    <button
                      onClick={() => handleDeleteDestination(dest.id)}
                      disabled={deletingId === dest.id}
                      className="bg-red-50 border border-red-200 hover:bg-red-100 text-red-650 hover:text-red-700 p-2 rounded-xl transition-all cursor-pointer shadow-xs"
                      title="Delete Destination"
                    >
                      <HiOutlineTrash />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {!destinationLoading && destinationPagination.totalPages > 1 && (
        <div className="flex items-center justify-between gap-4 bg-white border border-charcoal/5 rounded-2xl px-5 py-4">
          <p className="text-xs font-bold uppercase tracking-widest text-charcoal-light/60">
            Page {destinationPagination.page} of {destinationPagination.totalPages} • {destinationPagination.total} destinations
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
              disabled={currentPage >= destinationPagination.totalPages}
              onClick={() => setCurrentPage((page) => page + 1)}
              className="px-4 py-2 rounded-xl border border-charcoal/10 text-xs font-bold uppercase tracking-wider disabled:opacity-40"
            >
              Next
            </button>
          </div>
        </div>
      )}

      {/* CRUD DIALOG MODAL: DESTINATIONS */}
      <AnimatePresence>
        {showDestModal && (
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
              className="bg-white rounded-3xl border border-charcoal/10 shadow-2xl w-full max-w-lg overflow-hidden flex flex-col justify-between"
            >
              {/* Modal Header */}
              <div className="px-6 py-4 bg-cream/45 border-b border-charcoal/5 flex items-center justify-between">
                <h3 className="font-heading text-lg font-bold text-charcoal">
                  {editingDest ? 'Modify Destination' : 'Add Destination Sanctuary'}
                </h3>
                <button 
                  onClick={() => setShowDestModal(false)}
                  className="p-1.5 rounded-full hover:bg-charcoal/5 text-charcoal-light hover:text-charcoal cursor-pointer"
                >
                  <HiOutlineX />
                </button>
              </div>

              {/* Form Input Container */}
              <form onSubmit={handleDestSubmit} className="p-6 space-y-5">
                {/* Name */}
                <div className="space-y-1.5">
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-charcoal-light font-alt">Destination Name</label>
                  <input 
                    type="text"
                    required
                    value={destForm.name}
                    onChange={(e) => setDestForm(prev => ({ ...prev, name: e.target.value }))}
                    placeholder="e.g. Bali Yoga Retreat"
                    className="w-full bg-slate-50 border border-charcoal/10 rounded-xl px-4 py-3 text-xs text-charcoal focus:outline-none focus:border-accent focus:bg-white transition-all"
                  />
                </div>

                {/* Location */}
                <div className="space-y-1.5">
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-charcoal-light font-alt">Location</label>
                  <input 
                    type="text"
                    required
                    value={destForm.location}
                    onChange={(e) => setDestForm(prev => ({ ...prev, location: e.target.value }))}
                    placeholder="e.g. Ubud, Bali"
                    className="w-full bg-slate-50 border border-charcoal/10 rounded-xl px-4 py-3 text-xs text-charcoal focus:outline-none focus:border-accent focus:bg-white transition-all"
                  />
                </div>

                {/* Description */}
                <div className="space-y-1.5">
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-charcoal-light font-alt"> Description</label>
                  <textarea 
                    rows="3"
                    required
                    value={destForm.desc}
                    onChange={(e) => setDestForm(prev => ({ ...prev, desc: e.target.value }))}
                    placeholder="Give a serene description of the healing retreat."
                    className="w-full bg-slate-50 border border-charcoal/10 rounded-xl px-4 py-3 text-xs text-charcoal focus:outline-none focus:border-accent focus:bg-white transition-all resize-none"
                  ></textarea>
                </div>

                {/* Image Upload */}
                <div className="space-y-1.5">
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-charcoal-light font-alt"> Image </label>
                  <div className="flex gap-4 items-center">
                    {/* Preview box */}
                    <div className="w-16 h-16 rounded-xl border border-charcoal/10 bg-slate-50 overflow-hidden flex items-center justify-center shrink-0">
                      {destImagePreview ? (
                        <img src={destImagePreview} alt="preview" className="w-full h-full object-cover" />
                      ) : (
                        <span className="text-[10px] text-charcoal-light/30">None</span>
                      )}
                    </div>

                    <input 
                      type="file"
                      accept="image/*"
                      onChange={handleDestImageUpload}
                      className="text-xs text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-accent/10 file:text-accent hover:file:bg-accent/20 file:cursor-pointer"
                    />
                  </div>
                </div>

                {formError && (
                  <div className="bg-red-50 border border-red-100 text-red-700 rounded-xl px-4 py-3 text-xs">
                    {formError}
                  </div>
                )}

                {/* Submit Panel */}
                <div className="border-t border-charcoal/5 pt-4 mt-6 flex items-center justify-end gap-2">
                  <button 
                    type="button"
                    onClick={() => setShowDestModal(false)}
                    className="bg-cream/40 border border-charcoal/10 hover:border-charcoal/20 text-charcoal hover:bg-cream px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit"
                    disabled={isSaving}
                    className="bg-accent hover:bg-accent-dark text-white px-6 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 cursor-pointer shadow-md"
                  >
                    {isSaving ? 'Saving...' : editingDest ? 'Update ' : 'Create '}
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
