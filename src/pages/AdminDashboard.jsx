import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppContext } from '../context/AppContext';
import CustomSelect from '../components/CustomSelect';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../store/slices/authSlice';
import { 
  HiOutlineLocationMarker, 
  HiOutlineFolder, 
  HiOutlineMail, 
  HiOutlinePhotograph, 
  HiOutlineCog, 
  HiOutlinePlus, 
  HiOutlineTrash, 
  HiOutlinePencilAlt, 
  HiOutlineArrowLeft, 
  HiOutlineCheckCircle, 
  HiOutlineX,
  HiOutlineChartBar
} from 'react-icons/hi';
import { GiLotus } from 'react-icons/gi';
import { Link } from 'react-router-dom';

const PACKAGE_IMAGE_LIMIT = 5 * 1024 * 1024;
const PACKAGE_VIDEO_LIMIT = 50 * 1024 * 1024;

const formatFileSize = (bytes) => {
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
};

const compressImage = (file, maxWidth = 1920, maxHeight = 1080, quality = 0.82) => {
  return new Promise((resolve) => {
    if (!file.type.startsWith('image/')) {
      return resolve(file);
    }
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = (event) => {
      const img = new Image();
      img.src = event.target.result;
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let width = img.width;
        let height = img.height;

        if (width > height) {
          if (width > maxWidth) {
            height = Math.round((height * maxWidth) / width);
            width = maxWidth;
          }
        } else {
          if (height > maxHeight) {
            width = Math.round((width * maxHeight) / height);
            height = maxHeight;
          }
        }

        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);

        canvas.toBlob(
          (blob) => {
            if (!blob) {
              return resolve(file);
            }
            const compressedFile = new File([blob], file.name.replace(/\.\w+$/, '.webp'), {
              type: 'image/webp',
              lastModified: Date.now(),
            });
            resolve(compressedFile);
          },
          'image/webp',
          quality
        );
      };
      img.onerror = () => resolve(file);
    };
    reader.onerror = () => resolve(file);
  });
};

export default function AdminDashboard() {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);

  const handleLogout = () => {
    dispatch(logout());
  };

  const {
    destinations,
    packages,
    gallery,
    footer,
    messages,
    resolveImage,
    resolveMedia,
    storeMediaFile,
    addDestination,
    updateDestination,
    deleteDestination,
    addPackage,
    updatePackage,
    deletePackage,
    addGalleryImage,
    deleteGalleryImage,
    updateFooterDetails,
    deleteContactMessage
  } = useAppContext();

  // Navigation tabs: 'destinations' | 'packages' | 'gallery' | 'footer' | 'messages'
  const [activeTab, setActiveTab] = useState('destinations');

  // --- CRUD MODAL STATES ---
  const [showDestModal, setShowDestModal] = useState(false);
  const [editingDest, setEditingDest] = useState(null); 
  const [destForm, setDestForm] = useState({
    name: '',
    location: '',
    desc: '',
    img: ''
  });
  const [destImagePreview, setDestImagePreview] = useState(null);

  const [showPkgModal, setShowPkgModal] = useState(false);
  const [editingPkg, setEditingPkg] = useState(null); 
  const [pkgMediaNotice, setPkgMediaNotice] = useState('');
  const [pkgForm, setPkgForm] = useState({
    title: '',
    price: 0,
    destination: '',
    duration: 1,
    difficulty: 'Easy',
    category: 'Spiritual',
    badge: '',
    desc: '',
    img: '',
    highlights: '',
    inclusions: '',
    exclusions: '',
    galleryImages: [],
    videoUrl: '',
    itinerary: [{ day: 1, title: '', desc: '' }]
  });

  const [showGalleryModal, setShowGalleryModal] = useState(false);
  const [galleryForm, setGalleryForm] = useState({
    title: '',
    src: '',
    category: 'yoga'
  });

  const [footerForm, setFooterForm] = useState({ ...footer });
  const [footerSavedMsg, setFooterSavedMsg] = useState(false);

  // --- SEARCH FILTERS ---
  const [destSearch, setDestSearch] = useState('');
  const [pkgSearch, setPkgSearch] = useState('');

  // --- 1. DESTINATION ACTION HELPERS ---
  const openAddDest = () => {
    setEditingDest(null);
    setDestForm({ name: '', location: '', desc: '', img: '' });
    setDestImagePreview(null);
    setShowDestModal(true);
  };

  const openEditDest = (dest) => {
    setEditingDest(dest);
    setDestForm({ ...dest });
    setDestImagePreview(dest.img ? resolveImage(dest.img) : null);
    setShowDestModal(true);
  };

  const handleDestImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const compressed = await compressImage(file);
    const reader = new FileReader();
    reader.onloadend = () => {
      setDestForm(prev => ({ ...prev, img: reader.result, image: compressed }));
      setDestImagePreview(reader.result);
    };
    reader.readAsDataURL(compressed);
  };

  const handleDestSubmit = (e) => {
    e.preventDefault();
    if (editingDest) {
      updateDestination(editingDest.id, destForm);
    } else {
      addDestination(destForm);
    }
    setShowDestModal(false);
  };

  // --- 2. PACKAGE ACTION HELPERS ---
  const openAddPkg = () => {
    setEditingPkg(null);
    setPkgMediaNotice('');
    setPkgForm({
      title: '',
      price: 15000,
      destination: destinations[0]?.name || 'Bali',
      duration: 5,
      difficulty: 'Easy',
      category: 'Spiritual',
      badge: '',
      desc: '',
      img: '',
      highlights: '',
      inclusions: '',
      exclusions: '',
      galleryImages: [],
      videoUrl: '',
      itinerary: [{ day: 1, title: 'Arrival', desc: 'Settle down at our luxury nature cottage.' }]
    });
    setShowPkgModal(true);
  };

  const openEditPkg = (pkg) => {
    setEditingPkg(pkg);
    setPkgMediaNotice('');
    setPkgForm({
      ...pkg,
      category: pkg.category || 'Spiritual',
      badge: pkg.badge || '',
      highlights: pkg.highlights.join('\n'),
      inclusions: pkg.inclusions.join('\n'),
      exclusions: pkg.exclusions ? pkg.exclusions.join('\n') : '',
      galleryImages: pkg.galleryImages || [],
      videoUrl: pkg.videoUrl || '',
      itinerary: pkg.itinerary || [{ day: 1, title: '', desc: '' }]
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
    const filtered = pkgForm.itinerary.filter((_, idx) => idx !== index);
    const reordered = filtered.map((it, idx) => ({ ...it, day: idx + 1 }));
    setPkgForm(prev => ({ ...prev, itinerary: reordered }));
  };

  const updateItineraryField = (index, field, value) => {
    const updated = pkgForm.itinerary.map((it, idx) => 
      idx === index ? { ...it, [field]: value } : it
    );
    setPkgForm(prev => ({ ...prev, itinerary: updated }));
  };

  const handlePkgGalleryUpload = (e) => {
    const files = Array.from(e.target.files);
    if (files.length === 0) return;
    const remaining = 6 - (pkgForm.galleryImages?.length || 0);
    const validFiles = files.filter((file) => file.type.startsWith('image/') && file.size <= PACKAGE_IMAGE_LIMIT);
    const toProcess = validFiles.slice(0, remaining);

    if (validFiles.length !== files.length) {
      setPkgMediaNotice('Some gallery files were skipped. Please use JPG, PNG or WebP images under 5 MB.');
    } else if (files.length > remaining) {
      setPkgMediaNotice(`Only ${remaining} more gallery image${remaining === 1 ? '' : 's'} can be added.`);
    } else {
      setPkgMediaNotice('');
    }

    Promise.all(toProcess.map(storeMediaFile)).then((images) => {
      setPkgForm(prev => ({
        ...prev,
        galleryImages: [...(prev.galleryImages || []), ...images].slice(0, 6)
      }));
    }).catch((error) => setPkgMediaNotice(error.message));
    e.target.value = '';
  };

  const removePkgGalleryImage = (index) => {
    setPkgForm(prev => ({
      ...prev,
      galleryImages: prev.galleryImages.filter((_, i) => i !== index)
    }));
  };

  const handlePkgCoverUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/') || file.size > PACKAGE_IMAGE_LIMIT) {
      setPkgMediaNotice('Cover image must be a JPG, PNG or WebP file under 5 MB.');
      e.target.value = '';
      return;
    }

    try {
      const imageReference = await storeMediaFile(file);
      setPkgForm(prev => ({ ...prev, img: imageReference }));
      setPkgMediaNotice(`Cover image selected: ${file.name} (${formatFileSize(file.size)}).`);
    } catch (error) {
      setPkgMediaNotice(error.message);
    }
    e.target.value = '';
  };

  const handlePkgVideoUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('video/') || file.size > PACKAGE_VIDEO_LIMIT) {
      setPkgMediaNotice('Tour video must be an MP4 or WebM file under 50 MB.');
      e.target.value = '';
      return;
    }

    try {
      const videoReference = await storeMediaFile(file);
      setPkgForm(prev => ({ ...prev, videoUrl: videoReference }));
      setPkgMediaNotice(`Tour video selected: ${file.name} (${formatFileSize(file.size)}).`);
    } catch (error) {
      setPkgMediaNotice(error.message);
    }
    e.target.value = '';
  };

  const handlePkgSubmit = (e) => {
    e.preventDefault();
    const formattedPkg = {
      ...pkgForm,
      price: Number(pkgForm.price),
      duration: Number(pkgForm.duration),
      highlights: pkgForm.highlights.split('\n').filter(l => l.trim()),
      inclusions: pkgForm.inclusions.split('\n').filter(l => l.trim()),
      exclusions: pkgForm.exclusions ? pkgForm.exclusions.split('\n').filter(l => l.trim()) : [],
      galleryImages: pkgForm.galleryImages || [],
      videoUrl: pkgForm.videoUrl || '',
      itinerary: pkgForm.itinerary || [{ day: 1, title: '', desc: '' }]
    };

    if (editingPkg) {
      updatePackage(editingPkg.id, formattedPkg);
    } else {
      addPackage(formattedPkg);
    }
    setShowPkgModal(false);
  };

  // --- 3. GALLERY ACTION HELPERS ---
  const handleGallerySubmit = (e) => {
    e.preventDefault();
    addGalleryImage({
      ...galleryForm,
      type: 'photo',
      span: ''
    });
    setGalleryForm({ title: '', src: '', category: 'yoga' });
    setShowGalleryModal(false);
  };

  // --- 4. FOOTER SETTINGS SAVER ---
  const handleFooterSubmit = (e) => {
    e.preventDefault();
    updateFooterDetails(footerForm);
    setFooterSavedMsg(true);
    setTimeout(() => setFooterSavedMsg(false), 3000);
  };

  // --- FILTERED ARRAYS ---
  const filteredDests = destinations.filter(d => 
    d.name.toLowerCase().includes(destSearch.toLowerCase()) || 
    d.location.toLowerCase().includes(destSearch.toLowerCase())
  );

  const filteredPkgs = packages.filter(p => 
    p.title.toLowerCase().includes(pkgSearch.toLowerCase()) || 
    p.destination.toLowerCase().includes(pkgSearch.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#FAF9F5] text-slate-800 flex font-sans selection:bg-accent/20 selection:text-charcoal relative overflow-hidden">
      {/* Background Soft Glowing Ambient Orbs */}
      <div className="absolute top-0 right-0 w-140 h-140 bg-primary/5 rounded-full blur-[140px] pointer-events-none -z-10" />
      <div className="absolute bottom-0 left-0 w-140 h-140 bg-accent/4 rounded-full blur-[140px] pointer-events-none -z-10" />
      <div className="noise-overlay pointer-events-none" />

      {/* --- SIDEBAR WORKSPACE: ELEGANT LIGHT SANCTUARY PANEL --- */}
      <aside className="w-64 bg-white border-r border-charcoal/10 flex flex-col justify-between shrink-0 p-6 select-none z-10 shadow-[4px_0_24px_rgba(0,0,0,0.01)]">
        <div className="space-y-8">
          {/* Brand Header */}
          <Link to="/" className="flex items-center gap-3 group px-2">
            <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center border border-accent/20 shadow-sm group-hover:scale-105 transition-all duration-300">
              <GiLotus className="text-accent text-2xl animate-breathe" />
            </div>
            <h3 className="font-heading text-lg font-bold tracking-wider text-charcoal">
              YOGA<span className="text-accent font-alt font-light">TOUR</span>
              <span className="block text-[8px] tracking-[0.25em] text-accent font-bold uppercase mt-0.5">ADMIN SHELL</span>
            </h3>
          </Link>

          {/* Navigation Links */}
          <nav className="space-y-1.5">
            {[
              { id: 'destinations', name: 'Destinations', icon: <HiOutlineLocationMarker /> },
              { id: 'packages', name: 'Packages', icon: <HiOutlineFolder /> },
              { id: 'gallery', name: 'Gallery Assets', icon: <HiOutlinePhotograph /> },
              { id: 'messages', name: 'Client Enquiries', icon: <HiOutlineMail />, badge: messages.length },
              { id: 'footer', name: 'Footer Settings', icon: <HiOutlineCog /> },
            ].map((link) => {
              const isActive = activeTab === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => setActiveTab(link.id)}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                    isActive 
                      ? 'bg-accent/10 text-accent border border-accent/15 shadow-sm' 
                      : 'text-charcoal-light/75 hover:bg-[#FAF9F5] hover:text-charcoal border border-transparent'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-base">{link.icon}</span>
                    <span>{link.name}</span>
                  </div>
                  {link.badge > 0 && (
                    <span className="bg-accent text-white font-bold text-[9px] px-2 py-0.5 rounded-full shrink-0">
                      {link.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="space-y-4">
          {/* Admin User Profile Card */}
          {user && (
            <div className="border border-charcoal/10 bg-cream/35 rounded-2xl p-4 flex flex-col gap-2.5">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-accent text-white font-bold text-xs flex items-center justify-center shadow-sm shrink-0">
                  {user.name ? user.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase() : 'AD'}
                </div>
                <div className="overflow-hidden">
                  <h4 className="font-bold text-xs text-charcoal truncate uppercase tracking-wider">{user.name}</h4>
                  <span className="text-[9px] text-charcoal-light/75 truncate block font-alt leading-none mt-0.5">{user.email}</span>
                </div>
              </div>
              <button
                onClick={handleLogout}
                className="w-full bg-red-50 hover:bg-red-100 text-red-650 hover:text-red-700 py-2.5 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all cursor-pointer shadow-xs border border-red-200/40 flex items-center justify-center gap-1.5"
              >
                Logout Account
              </button>
            </div>
          )}

          {/* Return Button */}
          <Link 
            to="/"
            className="flex items-center justify-center gap-2 border border-charcoal/10 hover:border-charcoal/20 bg-cream/40 hover:bg-cream text-charcoal-light hover:text-charcoal px-4 py-3.5 rounded-xl text-xs font-bold uppercase tracking-widest transition-all duration-300 shadow-sm w-full"
          >
            <HiOutlineArrowLeft /> View Live Site
          </Link>
        </div>
      </aside>

      {/* --- MAIN CORE PANEL --- */}
      <main className="flex-1 p-8 sm:p-12 overflow-y-auto z-10 max-h-screen">
        
        {/* Destinations view is now active by default. Overview panel removed. */}

        {/* --- TAB 2: DESTINATIONS CONTROL --- */}
        {activeTab === 'destinations' && (
          <div className="space-y-8">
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
                  onChange={(e) => setDestSearch(e.target.value)}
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
            {filteredDests.length === 0 ? (
              <div className="bg-white border border-charcoal/5 rounded-3xl p-12 text-center shadow-xs">
                <p className="text-charcoal-light/50 text-sm italic">No destinations found matching your criteria.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredDests.map((dest) => (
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
                            onClick={() => deleteDestination(dest.id)}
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
          </div>
        )}

        {/* --- TAB 3: PACKAGES CONTROL --- */}
        {activeTab === 'packages' && (
          <div className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
              <div>
             
                <h1 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-charcoal">
                  Packages
                </h1>
              </div>

              {/* Controls */}
              <div className="flex items-center gap-3">
                <input 
                  type="text"
                  placeholder="Search packages..."
                  value={pkgSearch}
                  onChange={(e) => setPkgSearch(e.target.value)}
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

            {/* List display */}
            {filteredPkgs.length === 0 ? (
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
                        <th className="px-6 py-4">Duration & Diff</th>
                        <th className="px-6 py-4">Price / Person</th>
                        <th className="px-6 py-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-charcoal/5">
                      {filteredPkgs.map((pkg) => (
                        <tr key={pkg.id} className="hover:bg-cream/20 transition-colors">
                          <td className="px-6 py-4 font-semibold text-charcoal uppercase tracking-wide">
                            {pkg.title}
                          </td>
                          <td className="px-6 py-4 text-charcoal-light">
                            {pkg.destination}
                          </td>
                          <td className="px-6 py-4 space-y-1">
                            <span className="block font-bold text-primary uppercase text-[9px] font-alt tracking-widest">{pkg.duration} Days</span>
                            <span className="block text-charcoal-light/70 font-bold uppercase text-[9px] tracking-wider font-alt">{pkg.difficulty} Level</span>
                          </td>
                          <td className="px-6 py-4 font-bold text-accent font-alt text-sm">
                            ₹{pkg.price.toLocaleString()}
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
                                onClick={() => deletePackage(pkg.id)}
                                className="bg-red-50 border border-red-200 hover:bg-red-100 text-red-650 hover:text-red-700 p-2 rounded-xl transition-all cursor-pointer shadow-xs"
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
          </div>
        )}

        {/* --- TAB 4: GALLERY CONTROL --- */}
        {activeTab === 'gallery' && (
          <div className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
              <div>
                <span className="text-accent font-alt font-bold uppercase tracking-[0.2em] text-[10px] sm:text-xs block mb-1">
                  Asset Library
                </span>
                <h1 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-charcoal">
                  Gallery Images
                </h1>
              </div>

              {/* Controls */}
              <button
                onClick={() => setShowGalleryModal(true)}
                className="bg-accent hover:bg-accent-dark text-white font-bold text-xs uppercase tracking-widest px-5 py-2.5 rounded-xl shadow-md transition-all flex items-center gap-2 cursor-pointer shrink-0 self-start sm:self-auto"
              >
                <HiOutlinePlus className="text-sm" /> Add Image Asset
              </button>
            </div>

            {/* Grid display */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {gallery.map((img) => (
                <div key={img.id} className="relative aspect-square rounded-2xl overflow-hidden bg-cream/20 group shadow-sm border border-charcoal/5">
                  <img 
                    src={resolveImage(img.src)} 
                    alt={img.title} 
                    className="w-full h-full object-cover select-none transition-transform duration-500 group-hover:scale-105"
                  />
                  {/* Category overlay */}
                  <span className="absolute top-2 left-2 z-10 bg-charcoal/60 backdrop-blur-md border border-white/10 text-[8px] font-bold uppercase tracking-wider text-white px-2 py-0.5 rounded">
                    {img.category}
                  </span>
                  
                  {/* Delete Overlay */}
                  <div className="absolute inset-0 bg-charcoal/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <button
                      onClick={() => deleteGalleryImage(img.id)}
                      className="bg-red-600 hover:bg-red-700 text-white font-bold text-[9px] uppercase tracking-wider px-3.5 py-1.5 rounded-xl shadow-lg transition-all flex items-center gap-1 cursor-pointer border border-red-500/20 scale-90 group-hover:scale-100 duration-300"
                    >
                      <HiOutlineTrash /> Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* --- TAB 5: CLIENT MESSAGES --- */}
        {activeTab === 'messages' && (
          <div className="space-y-8">
            <div>
              <span className="text-accent font-alt font-bold uppercase tracking-[0.2em] text-[10px] sm:text-xs block mb-1">
                Client Inbox
              </span>
              <h1 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-charcoal">
                Contact Form Messages
              </h1>
            </div>

            {/* Listing */}
            {messages.length === 0 ? (
              <div className="bg-white border border-charcoal/5 rounded-3xl p-12 text-center shadow-xs">
                <p className="text-charcoal-light/50 text-sm italic">No messages received yet.</p>
              </div>
            ) : (
              <div className="space-y-6">
                {messages.map((msg) => (
                  <div key={msg.id} className="bg-white border border-charcoal/5 rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-start justify-between gap-6 transition-all hover:border-charcoal/20 shadow-sm">
                    <div className="space-y-4 flex-1">
                      <div className="flex items-center gap-3">
                        {/* Fake Avatar */}
                        <div className="w-10 h-10 rounded-xl bg-cream text-charcoal font-bold text-sm flex items-center justify-center border border-charcoal/10 shrink-0">
                          {msg.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()}
                        </div>
                        <div>
                          <h4 className="font-bold text-charcoal text-base leading-snug uppercase tracking-wide">{msg.name}</h4>
                          <span className="text-charcoal-light/75 text-xs tracking-wider font-alt">{msg.email} | {msg.phone}</span>
                        </div>
                      </div>
                      
                      <div className="bg-cream/45 border border-charcoal/5 rounded-2xl p-5 text-charcoal-light text-xs sm:text-sm leading-relaxed font-light italic">
                        "{msg.message}"
                      </div>
                    </div>

                    <div className="flex flex-row sm:flex-col justify-between items-end self-stretch sm:self-auto shrink-0 gap-4">
                      <span className="text-charcoal-light/60 text-[10px] font-bold uppercase font-alt">
                        {new Date(msg.date).toLocaleString(undefined, { 
                          month: 'short', 
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </span>

                      <button
                        onClick={() => deleteContactMessage(msg.id)}
                        className="bg-red-50 border border-red-200 hover:bg-red-100 text-red-650 hover:text-red-700 px-4 py-2 rounded-xl text-[10px] font-bold uppercase tracking-wider transition-all cursor-pointer shadow-xs flex items-center gap-1.5"
                      >
                        <HiOutlineTrash /> Delete Inquiry
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* --- TAB 6: FOOTER CONFIG --- */}
        {activeTab === 'footer' && (
          <div className="space-y-8 max-w-3xl">
            <div>
              <span className="text-accent font-alt font-bold uppercase tracking-[0.2em] text-[10px] sm:text-xs block mb-1">
                Metadata Settings
              </span>
              <h1 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-charcoal">
                Footer Details Configuration
              </h1>
            </div>

            <form onSubmit={handleFooterSubmit} className="bg-white border border-charcoal/5 rounded-3xl p-6 sm:p-8 space-y-6 shadow-sm">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Brand Name */}
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-charcoal-light mb-2 font-alt">Brand Name</label>
                  <input 
                    type="text"
                    value={footerForm.brandName}
                    onChange={(e) => setFooterForm(prev => ({ ...prev, brandName: e.target.value }))}
                    className="w-full bg-slate-50 border border-charcoal/10 rounded-xl px-4 py-3 text-xs text-charcoal focus:outline-none focus:border-accent focus:bg-white transition-all"
                  />
                </div>
                {/* Support Email */}
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-charcoal-light mb-2 font-alt">Support Email</label>
                  <input 
                    type="email"
                    value={footerForm.email}
                    onChange={(e) => setFooterForm(prev => ({ ...prev, email: e.target.value }))}
                    className="w-full bg-slate-50 border border-charcoal/10 rounded-xl px-4 py-3 text-xs text-charcoal focus:outline-none focus:border-accent focus:bg-white transition-all"
                  />
                </div>
              </div>

              {/* Tagline */}
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-charcoal-light mb-2 font-alt">Brand Tagline</label>
                <input 
                  type="text"
                  value={footerForm.tagline}
                  onChange={(e) => setFooterForm(prev => ({ ...prev, tagline: e.target.value }))}
                  className="w-full bg-slate-50 border border-charcoal/10 rounded-xl px-4 py-3 text-xs text-charcoal focus:outline-none focus:border-accent focus:bg-white transition-all"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Phone 1 */}
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-charcoal-light mb-2 font-alt">Phone Contact 1</label>
                  <input 
                    type="text"
                    value={footerForm.phone1}
                    onChange={(e) => setFooterForm(prev => ({ ...prev, phone1: e.target.value }))}
                    className="w-full bg-slate-50 border border-charcoal/10 rounded-xl px-4 py-3 text-xs text-charcoal focus:outline-none focus:border-accent focus:bg-white transition-all"
                  />
                </div>
                {/* Phone 2 */}
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-charcoal-light mb-2 font-alt">Phone Contact 2</label>
                  <input 
                    type="text"
                    value={footerForm.phone2}
                    onChange={(e) => setFooterForm(prev => ({ ...prev, phone2: e.target.value }))}
                    className="w-full bg-slate-50 border border-charcoal/10 rounded-xl px-4 py-3 text-xs text-charcoal focus:outline-none focus:border-accent focus:bg-white transition-all"
                  />
                </div>
              </div>

              {/* Head Office Address */}
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-charcoal-light mb-2 font-alt">Head Office Address</label>
                <textarea 
                  rows="3"
                  value={footerForm.location}
                  onChange={(e) => setFooterForm(prev => ({ ...prev, location: e.target.value }))}
                  className="w-full bg-slate-50 border border-charcoal/10 rounded-xl px-4 py-3 text-xs text-charcoal focus:outline-none focus:border-accent focus:bg-white transition-all resize-none"
                ></textarea>
              </div>

              {/* Copyright details */}
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-charcoal-light mb-2 font-alt">Copyright Statement</label>
                <input 
                  type="text"
                  value={footerForm.copyright}
                  onChange={(e) => setFooterForm(prev => ({ ...prev, copyright: e.target.value }))}
                  className="w-full bg-slate-50 border border-charcoal/10 rounded-xl px-4 py-3 text-xs text-charcoal focus:outline-none focus:border-accent focus:bg-white transition-all"
                />
              </div>

              <div className="flex items-center justify-between border-t border-charcoal/10 pt-6">
                <div>
                  {footerSavedMsg && (
                    <span className="flex items-center gap-1.5 text-xs text-emerald-600 font-bold uppercase tracking-wider animate-pulse">
                      <HiOutlineCheckCircle className="text-sm" /> Details saved successfully!
                    </span>
                  )}
                </div>
                
                <button
                  type="submit"
                  className="bg-accent hover:bg-accent-dark text-white font-bold text-xs uppercase tracking-widest px-8 py-3.5 rounded-xl shadow-lg transition-all cursor-pointer"
                >
                  Save Configuration
                </button>
              </div>
            </form>
          </div>
        )}
      </main>

      {/* --- CRUD DIALOG MODAL 1: DESTINATIONS --- */}
      <AnimatePresence>
        {showDestModal && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-charcoal/25 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto"
          >
            <motion.div 
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              className="bg-white border border-charcoal/10 max-w-xl w-full rounded-3xl overflow-hidden shadow-2xl relative p-6 sm:p-8"
              onClick={(e) => e.stopPropagation()}
            >
              <button 
                onClick={() => setShowDestModal(false)}
                className="absolute top-4 right-4 bg-cream/50 hover:bg-cream text-charcoal-light p-2.5 rounded-full border border-charcoal/10 cursor-pointer"
              >
                <HiOutlineX className="text-base" />
              </button>

              <h2 className="font-heading text-2xl font-bold text-charcoal mb-6">
                {editingDest ? 'Edit Destination Details' : 'Add New Popular Destination'}
              </h2>

              <form onSubmit={handleDestSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Destination Name */}
                  <div>
                    <label className="block text-[9px] font-bold uppercase tracking-widest text-charcoal-light/80 mb-1 font-alt">Destination Name *</label>
                    <input 
                      type="text" required
                      placeholder="e.g. Rishikesh Awakening"
                      value={destForm.name}
                      onChange={(e) => setDestForm(prev => ({ ...prev, name: e.target.value }))}
                      className="w-full bg-slate-50 border border-charcoal/10 rounded-xl px-4 py-2.5 text-xs text-charcoal focus:outline-none focus:border-accent focus:bg-white transition-all"
                    />
                  </div>
                  {/* Specific Location */}
                  <div>
                    <label className="block text-[9px] font-bold uppercase tracking-widest text-charcoal-light/80 mb-1 font-alt">Specific Location *</label>
                    <input 
                      type="text" required
                      placeholder="e.g. Rishikesh, India"
                      value={destForm.location}
                      onChange={(e) => setDestForm(prev => ({ ...prev, location: e.target.value }))}
                      className="w-full bg-slate-50 border border-charcoal/10 rounded-xl px-4 py-2.5 text-xs text-charcoal focus:outline-none focus:border-accent focus:bg-white transition-all"
                    />
                  </div>
                </div>

                {/* Cover Image Upload */}
                <div>
                  <label className="block text-[9px] font-bold uppercase tracking-widest text-charcoal-light/80 mb-1 font-alt">Cover Image *</label>
                  <div className="flex items-start gap-4">
                    {/* Preview */}
                    <div className="w-28 h-20 rounded-xl overflow-hidden bg-slate-100 border border-charcoal/10 flex items-center justify-center shrink-0">
                      {destImagePreview ? (
                        <img src={destImagePreview} alt="Preview" className="w-full h-full object-cover" />
                      ) : (
                        <HiOutlinePhotograph className="text-charcoal/20 text-2xl" />
                      )}
                    </div>
                    {/* File Input */}
                    <div className="flex-1 space-y-2">
                      <label className="w-full flex items-center justify-center gap-2 bg-slate-50 border-2 border-dashed border-charcoal/15 hover:border-accent/40 rounded-xl px-4 py-3 text-xs text-charcoal-light cursor-pointer transition-all hover:bg-accent/3">
                        <HiOutlinePlus className="text-sm text-accent" />
                        <span className="font-bold uppercase tracking-wider text-[10px]">Choose Image File</span>
                        <input 
                          type="file"
                          accept="image/*"
                          onChange={handleDestImageUpload}
                          className="hidden"
                        />
                      </label>
                      <p className="text-[9px] text-charcoal-light/50 font-alt">Supports JPG, PNG, WEBP. Max recommended size: 2MB</p>
                    </div>
                  </div>
                </div>

                {/* Description story */}
                <div>
                  <label className="block text-[9px] font-bold uppercase tracking-widest text-charcoal-light/80 mb-1 font-alt">Brief Description *</label>
                  <textarea 
                    rows="3" required
                    placeholder="Write a brief attractive story for the destination ..."
                    value={destForm.desc}
                    onChange={(e) => setDestForm(prev => ({ ...prev, desc: e.target.value }))}
                    className="w-full bg-slate-50 border border-charcoal/10 rounded-xl px-4 py-2.5 text-xs text-charcoal focus:outline-none focus:border-accent focus:bg-white transition-all resize-none font-sans"
                  ></textarea>
                </div>

                <div className="border-t border-charcoal/10 pt-4 flex justify-end gap-3 mt-6">
                  <button 
                    type="button"
                    onClick={() => setShowDestModal(false)}
                    className="border border-charcoal/10 hover:border-charcoal/20 bg-cream/40 hover:bg-cream text-charcoal-light px-6 py-2.5 rounded-xl text-xs font-bold uppercase tracking-widest transition-all cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit"
                    className="bg-accent hover:bg-accent-dark text-white font-bold text-xs uppercase tracking-widest px-8 py-2.5 rounded-xl shadow-lg transition-all cursor-pointer"
                  >
                    {editingDest ? 'Update Details' : 'Publish Destination'}
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* --- CRUD DIALOG MODAL 2: PACKAGES --- */}
      <AnimatePresence>
        {showPkgModal && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-charcoal/25 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto"
          >
            <motion.div 
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              className="bg-[#FFFEFC] border border-charcoal/10 max-w-5xl w-full rounded-4xl overflow-hidden shadow-2xl relative max-h-[94vh] flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="shrink-0 bg-white border-b border-charcoal/8 px-6 py-5 sm:px-8 flex items-start justify-between gap-6">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-accent font-alt mb-2">
                    Package Management
                  </p>
                  <h2 className="font-heading text-2xl sm:text-3xl font-bold text-charcoal">
                    {editingPkg ? 'Edit Retreat Package' : 'Add New Spiritual Package'}
                  </h2>
                  <p className="mt-2 text-xs text-charcoal-light/65">
                    Add details and upload media from your device. Required fields are marked with an asterisk.
                  </p>
                </div>
                <button 
                  type="button"
                  onClick={() => setShowPkgModal(false)}
                  aria-label="Close package form"
                  className="bg-cream/50 hover:bg-cream text-charcoal-light p-3 rounded-full border border-charcoal/10 cursor-pointer shrink-0"
                >
                  <HiOutlineX className="text-base" />
                </button>
              </div>

              <form onSubmit={handlePkgSubmit} className="overflow-y-auto">
                <div className="p-5 sm:p-8 space-y-5">
                {pkgMediaNotice && (
                  <div className="rounded-xl border border-accent/20 bg-accent/5 px-4 py-3 text-xs text-charcoal flex items-start gap-2">
                    <HiOutlineCheckCircle className="text-accent text-base mt-px shrink-0" />
                    <span>{pkgMediaNotice}</span>
                  </div>
                )}
                {/* Section 1: Basic Info */}
                <div className="space-y-5 rounded-2xl bg-white border border-charcoal/8 p-5 sm:p-6">
                  <div>
                    <span className="block text-[10px] font-bold uppercase tracking-widest text-accent font-alt">1. Basic Package Details</span>
                    <p className="mt-1 text-xs text-charcoal-light/55">Core information visible to travellers on listing and detail pages.</p>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Retreat Title */}
                    <div>
                      <label className="block text-[9px] font-bold uppercase tracking-widest text-charcoal-light/80 mb-1 font-alt">Retreat Title *</label>
                      <input 
                        type="text" required
                        placeholder="e.g. Rishikesh Meditation Awakening"
                        value={pkgForm.title}
                        onChange={(e) => setPkgForm(prev => ({ ...prev, title: e.target.value }))}
                        className="w-full bg-slate-50 border border-charcoal/10 rounded-xl px-4 py-2.5 text-xs text-charcoal focus:outline-none focus:border-accent focus:bg-white transition-all"
                      />
                    </div>
                    {/* Destination Group */}
                    <div>
                      <label className="block text-[9px] font-bold uppercase tracking-widest text-charcoal-light/80 mb-1 font-alt">Destination Group *</label>
                      <CustomSelect
                        value={pkgForm.destination}
                        onChange={(val) => setPkgForm(prev => ({ ...prev, destination: val }))}
                        options={destinations.map((d) => ({ value: d.name, label: d.name }))}
                        placeholder="Select destination..."
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {/* Price Person */}
                    <div>
                      <label className="block text-[9px] font-bold uppercase tracking-widest text-charcoal-light/80 mb-1 font-alt">Price per Person (₹) *</label>
                      <input 
                        type="number" required
                        placeholder="e.g. 28000"
                        value={pkgForm.price}
                        onChange={(e) => setPkgForm(prev => ({ ...prev, price: e.target.value }))}
                        className="w-full bg-slate-50 border border-charcoal/10 rounded-xl px-4 py-2.5 text-xs text-charcoal focus:outline-none focus:border-accent focus:bg-white transition-all"
                      />
                    </div>
                    {/* Duration in Days */}
                    <div>
                      <label className="block text-[9px] font-bold uppercase tracking-widest text-charcoal-light/80 mb-1 font-alt">Duration (Days) *</label>
                      <input 
                        type="number" required
                        placeholder="e.g. 10"
                        value={pkgForm.duration}
                        onChange={(e) => setPkgForm(prev => ({ ...prev, duration: e.target.value }))}
                        className="w-full bg-slate-50 border border-charcoal/10 rounded-xl px-4 py-2.5 text-xs text-charcoal focus:outline-none focus:border-accent focus:bg-white transition-all"
                      />
                    </div>
                 
                  
                    {/* Category */}
                    <div>
                      <label className="block text-[9px] font-bold uppercase tracking-widest text-charcoal-light/80 mb-1 font-alt">Category</label>
                      <CustomSelect
                        value={pkgForm.category}
                        onChange={(val) => setPkgForm(prev => ({ ...prev, category: val }))}
                        options={[
                          { value: 'Spiritual', label: 'Spiritual' },
                          { value: 'Wellness', label: 'Wellness' },
                          { value: 'Detox', label: 'Detox' },
                          { value: 'Adventure', label: 'Adventure' },
                        ]}
                        placeholder="Select category..."
                      />
                    </div>
                    {/* Badge Tag */}
                    <div>
                      <label className="block text-[9px] font-bold uppercase tracking-widest text-charcoal-light/80 mb-1 font-alt">Badge Tag</label>
                      <input 
                        type="text"
                        placeholder="e.g. Best Seller, Popular"
                        value={pkgForm.badge}
                        onChange={(e) => setPkgForm(prev => ({ ...prev, badge: e.target.value }))}
                        className="w-full bg-slate-50 border border-charcoal/10 rounded-xl px-4 py-2.5 text-xs text-charcoal focus:outline-none focus:border-accent focus:bg-white transition-all"
                      />
                    </div>
                  </div>

                  {/* Soul Story desc */}
                  <div>
                    <label className="block text-[9px] font-bold uppercase tracking-widest text-charcoal-light/80 mb-1 font-alt">Soul Story Description *</label>
                    <textarea 
                      rows="3" required
                      placeholder="Write an deep descriptive narrative about the retreat..."
                      value={pkgForm.desc}
                      onChange={(e) => setPkgForm(prev => ({ ...prev, desc: e.target.value }))}
                      className="w-full bg-slate-50 border border-charcoal/10 rounded-xl px-4 py-2.5 text-xs text-charcoal focus:outline-none focus:border-accent focus:bg-white transition-all resize-none font-sans"
                    ></textarea>
                  </div>

                  <div>
                    <label className="block text-[9px] font-bold uppercase tracking-widest text-charcoal-light/80 mb-2 font-alt">Cover Image</label>
                    <div className="grid grid-cols-1 sm:grid-cols-[180px_1fr] gap-4 items-stretch">
                      <div className="aspect-4/3 rounded-xl overflow-hidden border border-charcoal/10 bg-slate-50">
                        {pkgForm.img ? (
                          <img src={resolveImage(pkgForm.img)} alt="Package cover preview" className="h-full w-full object-cover" />
                        ) : (
                          <div className="h-full flex flex-col items-center justify-center gap-2 text-charcoal-light/45">
                            <HiOutlinePhotograph className="text-2xl" />
                            <span className="text-[10px] uppercase font-bold tracking-wider">No cover yet</span>
                          </div>
                        )}
                      </div>
                      <div className="rounded-xl bg-slate-50 border border-dashed border-charcoal/15 p-4 flex flex-col justify-center">
                        <p className="text-xs font-semibold text-charcoal mb-1">Upload a cover photo from your device</p>
                        <p className="text-[11px] text-charcoal-light/60 mb-3">JPG, PNG or WebP, up to 5 MB. Landscape photos look best.</p>
                        <div className="flex flex-wrap gap-2">
                          <label className="inline-flex items-center gap-2 bg-accent text-white hover:bg-accent-dark px-4 py-2 rounded-lg text-[10px] font-bold uppercase tracking-wider cursor-pointer transition-all">
                            <HiOutlinePlus />
                            {pkgForm.img ? 'Replace Image' : 'Choose Image'}
                            <input type="file" accept="image/jpeg,image/png,image/webp" onChange={handlePkgCoverUpload} className="hidden" />
                          </label>
                          {pkgForm.img && (
                            <button type="button" onClick={() => setPkgForm(prev => ({ ...prev, img: '' }))} className="px-4 py-2 rounded-lg border border-charcoal/10 text-[10px] font-bold uppercase tracking-wider text-charcoal-light hover:bg-white transition-all">
                              Remove
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Section 2: Inclusions & Highlights */}
                <div className="space-y-4 rounded-2xl bg-white border border-charcoal/8 p-5 sm:p-6">
                  <div>
                    <span className="block text-[10px] font-bold uppercase tracking-widest text-accent font-alt">2. Highlights, Inclusions & Exclusions</span>
                    <p className="mt-1 text-xs text-charcoal-light/55">Enter one point per line so the package page stays easy to scan.</p>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {/* Experience Highlights */}
                    <div>
                      <label className="block text-[9px] font-bold uppercase tracking-widest text-charcoal-light/80 mb-1 font-alt">Experience Highlights *</label>
                      <textarea 
                        rows="4" required
                        placeholder="Sunrise Yoga Session&#10;Ganges Temple Tour"
                        value={pkgForm.highlights}
                        onChange={(e) => setPkgForm(prev => ({ ...prev, highlights: e.target.value }))}
                        className="w-full bg-slate-50 border border-charcoal/10 rounded-xl p-3 text-xs text-charcoal focus:outline-none focus:border-accent focus:bg-white transition-all font-sans resize-none"
                      ></textarea>
                    </div>
                    {/* Inclusions */}
                    <div>
                      <label className="block text-[9px] font-bold uppercase tracking-widest text-charcoal-light/80 mb-1 font-alt">What's Included *</label>
                      <textarea 
                        rows="4" required
                        placeholder="Luxury resort lodging&#10;All Sattva vegan meals"
                        value={pkgForm.inclusions}
                        onChange={(e) => setPkgForm(prev => ({ ...prev, inclusions: e.target.value }))}
                        className="w-full bg-slate-50 border border-charcoal/10 rounded-xl p-3 text-xs text-charcoal focus:outline-none focus:border-accent focus:bg-white transition-all font-sans resize-none"
                      ></textarea>
                    </div>
                    {/* Exclusions */}
                    <div>
                      <label className="block text-[9px] font-bold uppercase tracking-widest text-charcoal-light/80 mb-1 font-alt">Journey Exclusions</label>
                      <textarea 
                        rows="4"
                        placeholder="Airfare ticket charges&#10;Personal laundry expenses"
                        value={pkgForm.exclusions}
                        onChange={(e) => setPkgForm(prev => ({ ...prev, exclusions: e.target.value }))}
                        className="w-full bg-slate-50 border border-charcoal/10 rounded-xl p-3 text-xs text-charcoal focus:outline-none focus:border-accent focus:bg-white transition-all font-sans resize-none"
                      ></textarea>
                    </div>
                  </div>
                </div>

                {/* Section 3: Gallery Images */}
                <div className="space-y-4 rounded-2xl bg-white border border-charcoal/8 p-5 sm:p-6">
                  <div className="flex items-end justify-between gap-4">
                    <div>
                      <span className="block text-[10px] font-bold uppercase tracking-widest text-accent font-alt">3. Sanctuary Gallery Images</span>
                      <p className="mt-1 text-xs text-charcoal-light/55">Add up to 6 photos from the device for the Visual Sanctuary gallery.</p>
                    </div>
                    <span className="shrink-0 rounded-full bg-accent/10 text-accent px-3 py-1 text-[10px] font-bold">{pkgForm.galleryImages?.length || 0}/6</span>
                  </div>
                  
                  {/* Existing gallery preview grid */}
                  {pkgForm.galleryImages && pkgForm.galleryImages.length > 0 && (
                    <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
                      {pkgForm.galleryImages.map((imgSrc, idx) => (
                        <div key={idx} className="relative aspect-square rounded-xl overflow-hidden bg-slate-100 border border-charcoal/10 group">
                          <img 
                            src={resolveImage(imgSrc)} 
                            alt={`Gallery ${idx + 1}`} 
                            className="w-full h-full object-cover"
                          />
                          <button
                            type="button"
                            onClick={() => removePkgGalleryImage(idx)}
                            className="absolute top-1 right-1 bg-red-600 text-white w-5 h-5 rounded-full flex items-center justify-center text-[9px] opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer shadow-sm"
                            title="Remove image"
                          >
                            <HiOutlineX />
                          </button>
                          <span className="absolute bottom-1 left-1 bg-charcoal/60 text-white text-[8px] font-bold px-1.5 py-0.5 rounded">{idx + 1}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Upload button */}
                  {(!pkgForm.galleryImages || pkgForm.galleryImages.length < 6) && (
                    <label className="flex flex-col sm:flex-row items-center justify-center gap-2 bg-slate-50 border-2 border-dashed border-charcoal/15 hover:border-accent/40 rounded-xl px-4 py-5 text-xs text-charcoal-light cursor-pointer transition-all hover:bg-accent/3">
                      <HiOutlinePlus className="text-sm text-accent" />
                      <span className="font-bold uppercase tracking-wider text-[10px]">
                        Choose Gallery Images
                      </span>
                      <span className="text-[10px] text-charcoal-light/55">JPG, PNG or WebP, up to 5 MB each</span>
                      <input 
                        type="file"
                        accept="image/*"
                        multiple
                        onChange={handlePkgGalleryUpload}
                        className="hidden"
                      />
                    </label>
                  )}
                </div>

                {/* Section 4: Video Tour */}
                <div className="space-y-4 rounded-2xl bg-white border border-charcoal/8 p-5 sm:p-6">
                  <div>
                    <span className="block text-[10px] font-bold uppercase tracking-widest text-accent font-alt">4. Retreat Tour Video</span>
                    <p className="mt-1 text-xs text-charcoal-light/55">Upload an MP4 or WebM tour video from the device. Leaving this blank uses the default retreat video.</p>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-[250px_1fr] gap-4">
                    <div className="aspect-video rounded-xl overflow-hidden bg-charcoal">
                      {pkgForm.videoUrl ? (
                        <video src={resolveMedia(pkgForm.videoUrl)} controls className="h-full w-full object-cover" />
                      ) : (
                        <div className="h-full flex items-center justify-center text-white/55 text-[10px] uppercase tracking-widest font-bold">Default video</div>
                      )}
                    </div>
                    <div className="rounded-xl bg-slate-50 border border-dashed border-charcoal/15 p-4 flex flex-col justify-center">
                      <p className="text-xs font-semibold text-charcoal mb-1">Select tour video</p>
                      <p className="text-[11px] text-charcoal-light/60 mb-3">MP4 or WebM, up to 50 MB. Media is saved locally on this device.</p>
                      <div className="flex flex-wrap gap-2">
                        <label className="inline-flex items-center gap-2 bg-accent text-white hover:bg-accent-dark px-4 py-2 rounded-lg text-[10px] font-bold uppercase tracking-wider cursor-pointer transition-all">
                          <HiOutlinePlus />
                          {pkgForm.videoUrl ? 'Replace Video' : 'Choose Video'}
                          <input type="file" accept="video/mp4,video/webm" onChange={handlePkgVideoUpload} className="hidden" />
                        </label>
                        {pkgForm.videoUrl && (
                          <button type="button" onClick={() => setPkgForm(prev => ({ ...prev, videoUrl: '' }))} className="px-4 py-2 rounded-lg border border-charcoal/10 text-[10px] font-bold uppercase tracking-wider text-charcoal-light hover:bg-white transition-all">
                            Use Default
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Section 5: Itinerary Map */}
                <div className="space-y-4 rounded-2xl bg-white border border-charcoal/8 p-5 sm:p-6">
                  <div className="flex items-center justify-between">
                    <span className="block text-[9px] font-bold uppercase tracking-widest text-accent font-alt">5. Day-by-Day Spiritual Itinerary Map</span>
                    <button
                      type="button"
                      onClick={addItineraryDay}
                      className="bg-cream/50 border border-charcoal/10 hover:border-charcoal/20 text-charcoal hover:bg-cream px-3.5 py-1.5 rounded-xl text-[10px] font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center gap-1.5"
                    >
                      <HiOutlinePlus /> Add Day
                    </button>
                  </div>

                  <div className="space-y-3">
                    {pkgForm.itinerary.map((it, index) => (
                      <div key={index} className="bg-slate-50 border border-charcoal/5 rounded-2xl p-4 flex gap-4 items-start relative group shadow-xs">
                        <span className="w-8 h-8 rounded-full bg-accent/10 border border-accent/20 text-accent font-bold text-xs flex items-center justify-center shrink-0">
                          {it.day}
                        </span>

                        <div className="flex-1 grid grid-cols-1 sm:grid-cols-4 gap-3">
                          <div className="sm:col-span-1">
                            <input 
                              type="text" required
                              placeholder="Day Title"
                              value={it.title}
                              onChange={(e) => updateItineraryField(index, 'title', e.target.value)}
                              className="w-full bg-white border border-charcoal/10 rounded-xl px-3 py-2 text-xs text-charcoal focus:outline-none focus:border-accent transition-all"
                            />
                          </div>
                          <div className="sm:col-span-3">
                            <input 
                              type="text" required
                              placeholder="Brief day activities description..."
                              value={it.desc}
                              onChange={(e) => updateItineraryField(index, 'desc', e.target.value)}
                              className="w-full bg-white border border-charcoal/10 rounded-xl px-3 py-2 text-xs text-charcoal focus:outline-none focus:border-accent transition-all"
                            />
                          </div>
                        </div>

                        {pkgForm.itinerary.length > 1 && (
                          <button
                            type="button"
                            onClick={() => removeItineraryDay(index)}
                            className="bg-red-50 border border-red-200 hover:bg-red-100 text-red-600 p-1.5 rounded-lg shrink-0 cursor-pointer shadow-xs"
                            title="Remove Day"
                          >
                            <HiOutlineX className="text-xs" />
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                </div>

                <div className="sticky bottom-0 border-t border-charcoal/10 bg-white/95 backdrop-blur-sm px-5 py-4 sm:px-8 flex flex-col-reverse sm:flex-row sm:justify-end gap-3">
                  <button 
                    type="button"
                    onClick={() => setShowPkgModal(false)}
                    className="border border-charcoal/10 hover:border-charcoal/20 bg-cream/40 hover:bg-cream text-charcoal-light px-6 py-2.5 rounded-xl text-xs font-bold uppercase tracking-widest transition-all cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit"
                    className="bg-accent hover:bg-accent-dark text-white font-bold text-xs uppercase tracking-widest px-8 py-2.5 rounded-xl shadow-lg transition-all cursor-pointer"
                  >
                    {editingPkg ? 'Update Retreat' : 'Publish Retreat'}
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* --- CRUD DIALOG MODAL 3: GALLERY MANAGER --- */}
      <AnimatePresence>
        {showGalleryModal && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-charcoal/25 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div 
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              className="bg-white border border-charcoal/10 max-w-md w-full rounded-3xl overflow-hidden shadow-2xl relative p-6 sm:p-8"
              onClick={(e) => e.stopPropagation()}
            >
              <button 
                onClick={() => setShowGalleryModal(false)}
                className="absolute top-4 right-4 bg-cream/50 hover:bg-cream text-charcoal-light p-2.5 rounded-full border border-charcoal/10 cursor-pointer"
              >
                <HiOutlineX className="text-base" />
              </button>

              <h2 className="font-heading text-2xl font-bold text-charcoal mb-6">
                Add Image Asset to Gallery
              </h2>

              <form onSubmit={handleGallerySubmit} className="space-y-4">
                {/* Title */}
                <div>
                  <label className="block text-[9px] font-bold uppercase tracking-widest text-charcoal-light/80 mb-1 font-alt">Image Title *</label>
                  <input 
                    type="text" required
                    placeholder="e.g. Infinity Ocean meditation"
                    value={galleryForm.title}
                    onChange={(e) => setGalleryForm(prev => ({ ...prev, title: e.target.value }))}
                    className="w-full bg-slate-50 border border-charcoal/10 rounded-xl px-4 py-2.5 text-xs text-charcoal focus:outline-none focus:border-accent focus:bg-white transition-all"
                  />
                </div>

                {/* Category Group */}
                <div>
                  <label className="block text-[9px] font-bold uppercase tracking-widest text-charcoal-light/80 mb-1 font-alt">Category *</label>
                  <CustomSelect
                    value={galleryForm.category}
                    onChange={(val) => setGalleryForm(prev => ({ ...prev, category: val }))}
                    options={[
                      { value: 'yoga', label: 'Yoga & Zen' },
                      { value: 'spaces', label: 'Retreat Spaces' },
                      { value: 'wellness', label: 'Wellness & Spa' },
                      { value: 'dining', label: 'Gastronomy' },
                      { value: 'destinations', label: 'Destinations' },
                    ]}
                    placeholder="Select category..."
                  />
                </div>

                {/* Source Image URL */}
                <div>
                  <label className="block text-[9px] font-bold uppercase tracking-widest text-charcoal-light/80 mb-1 font-alt">Image Source URL / Key *</label>
                  <input 
                    type="text" required
                    placeholder="e.g. poolImg, spaImg or https://unsplash.com/..."
                    value={galleryForm.src}
                    onChange={(e) => setGalleryForm(prev => ({ ...prev, src: e.target.value }))}
                    className="w-full bg-slate-50 border border-charcoal/10 rounded-xl px-4 py-2.5 text-xs text-charcoal focus:outline-none focus:border-accent focus:bg-white transition-all"
                  />
                </div>

                <div className="border-t border-charcoal/10 pt-4 flex justify-end gap-3 mt-6">
                  <button 
                    type="button"
                    onClick={() => setShowGalleryModal(false)}
                    className="border border-charcoal/10 hover:border-charcoal/20 bg-cream/40 hover:bg-cream text-charcoal-light px-6 py-2.5 rounded-xl text-xs font-bold uppercase tracking-widest transition-all cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit"
                    className="bg-accent hover:bg-accent-dark text-white font-bold text-xs uppercase tracking-widest px-8 py-2.5 rounded-xl shadow-lg transition-all cursor-pointer"
                  >
                    Upload Asset
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
