import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppContext } from '../context/AppContext';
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

export default function AdminDashboard() {
  const {
    destinations,
    packages,
    gallery,
    footer,
    messages,
    resolveImage,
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

  // Navigation tabs: 'overview' | 'destinations' | 'packages' | 'gallery' | 'footer' | 'messages'
  const [activeTab, setActiveTab] = useState('overview');

  // --- CRUD MODAL STATES ---
  const [showDestModal, setShowDestModal] = useState(false);
  const [editingDest, setEditingDest] = useState(null); 
  const [destForm, setDestForm] = useState({
    name: '',
    location: '',
    duration: '',
    price: '',
    desc: '',
    tag: '',
    img: ''
  });

  const [showPkgModal, setShowPkgModal] = useState(false);
  const [editingPkg, setEditingPkg] = useState(null); 
  const [pkgForm, setPkgForm] = useState({
    title: '',
    price: 0,
    destination: '',
    duration: 1,
    difficulty: 'Easy',
    desc: '',
    img: '',
    highlights: '',
    inclusions: '',
    exclusions: '',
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
    setDestForm({ name: '', location: '', duration: '', price: '', desc: '', tag: '', img: '' });
    setShowDestModal(true);
  };

  const openEditDest = (dest) => {
    setEditingDest(dest);
    setDestForm({ ...dest });
    setShowDestModal(true);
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
    setPkgForm({
      title: '',
      price: 15000,
      destination: destinations[0]?.name || 'Bali',
      duration: 5,
      difficulty: 'Easy',
      desc: '',
      img: '',
      highlights: '',
      inclusions: '',
      exclusions: '',
      itinerary: [{ day: 1, title: 'Arrival', desc: 'Settle down at our luxury nature cottage.' }]
    });
    setShowPkgModal(true);
  };

  const openEditPkg = (pkg) => {
    setEditingPkg(pkg);
    setPkgForm({
      ...pkg,
      highlights: pkg.highlights.join('\n'),
      inclusions: pkg.inclusions.join('\n'),
      exclusions: pkg.exclusions ? pkg.exclusions.join('\n') : '',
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

  const handlePkgSubmit = (e) => {
    e.preventDefault();
    const formattedPkg = {
      ...pkgForm,
      price: Number(pkgForm.price),
      duration: Number(pkgForm.duration),
      highlights: pkgForm.highlights.split('\n').filter(l => l.trim()),
      inclusions: pkgForm.inclusions.split('\n').filter(l => l.trim()),
      exclusions: pkgForm.exclusions ? pkgForm.exclusions.split('\n').filter(l => l.trim()) : [],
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
              { id: 'overview', name: 'Overview', icon: <HiOutlineChartBar /> },
              { id: 'destinations', name: 'Destinations', icon: <HiOutlineLocationMarker /> },
              { id: 'packages', name: 'Retreat Packages', icon: <HiOutlineFolder /> },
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

        {/* Return Button */}
        <Link 
          to="/"
          className="flex items-center justify-center gap-2 border border-charcoal/10 hover:border-charcoal/20 bg-cream/40 hover:bg-cream text-charcoal-light hover:text-charcoal px-4 py-3.5 rounded-xl text-xs font-bold uppercase tracking-widest transition-all duration-300 shadow-sm"
        >
          <HiOutlineArrowLeft /> View Live Site
        </Link>
      </aside>

      {/* --- MAIN CORE PANEL --- */}
      <main className="flex-1 p-8 sm:p-12 overflow-y-auto z-10 max-h-screen">
        
        {/* --- TAB 1: OVERVIEW INDEX --- */}
        {activeTab === 'overview' && (
          <div className="space-y-10">
            <div>
              <span className="text-accent font-alt font-bold uppercase tracking-[0.2em] text-[10px] sm:text-xs block mb-1">
                Admin Console
              </span>
              <h1 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-charcoal">
                Dashboard Overview
              </h1>
            </div>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { label: 'Total Packages', value: packages.length, icon: <HiOutlineFolder className="text-amber-500" /> },
                { label: 'Destinations', value: destinations.length, icon: <HiOutlineLocationMarker className="text-emerald-600" /> },
                { label: 'Gallery Assets', value: gallery.length, icon: <HiOutlinePhotograph className="text-sky-500" /> },
                { label: 'Unread Enquiries', value: messages.length, icon: <HiOutlineMail className="text-pink-500" /> },
              ].map((stat, i) => (
                <div key={i} className="bg-white border border-charcoal/5 rounded-2xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.015)] flex items-center justify-between">
                  <div>
                    <span className="block text-charcoal-light/70 text-[10px] font-bold uppercase tracking-wider mb-1 font-alt">{stat.label}</span>
                    <span className="text-charcoal text-3xl font-bold tracking-tight">{stat.value}</span>
                  </div>
                  <div className="w-12 h-12 rounded-xl bg-[#FAF9F5] flex items-center justify-center text-xl border border-charcoal/5">
                    {stat.icon}
                  </div>
                </div>
              ))}
            </div>

            {/* Recent Enquiries Preview */}
            <div className="bg-white border border-charcoal/5 rounded-3xl p-6 sm:p-8 shadow-[0_12px_40px_rgba(0,0,0,0.015)]">
              <h3 className="font-heading text-lg font-bold text-charcoal mb-6 flex items-center gap-2">
                <HiOutlineMail className="text-pink-500 text-xl" /> Recent Enquiries
              </h3>
              {messages.length === 0 ? (
                <p className="text-charcoal-light/50 text-xs italic">No enquiries received yet.</p>
              ) : (
                <div className="space-y-4">
                  {messages.slice(0, 3).map((msg) => (
                    <div key={msg.id} className="bg-cream/30 border border-charcoal/5 rounded-2xl p-5 flex flex-col sm:flex-row items-start justify-between gap-4 transition-all hover:bg-cream/50 shadow-xs">
                      <div className="space-y-1.5 min-w-0">
                        <div className="flex items-center gap-2.5 flex-wrap">
                          <span className="font-bold text-charcoal text-sm truncate uppercase">{msg.name}</span>
                          <span className="text-charcoal-light/60 text-[10px] sm:text-xs tracking-wider font-alt truncate">{msg.email} | {msg.phone}</span>
                        </div>
                        <p className="text-charcoal-light text-xs leading-relaxed max-w-2xl font-medium italic">
                          "{msg.message}"
                        </p>
                      </div>
                      <span className="text-charcoal-light/50 text-[10px] font-bold uppercase font-alt shrink-0">
                        {new Date(msg.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                      </span>
                    </div>
                  ))}
                  {messages.length > 3 && (
                    <button 
                      onClick={() => setActiveTab('messages')}
                      className="text-accent hover:text-accent-dark text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer block mt-4"
                    >
                      View All {messages.length} Messages →
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        )}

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
                      <span className="absolute top-3 left-3 bg-charcoal/40 border border-white/10 backdrop-blur-md text-[9px] font-bold text-white px-2.5 py-1 rounded-full">
                        {dest.tag || 'Retreat'}
                      </span>
                      <span className="absolute bottom-3 right-3 bg-accent text-white text-xs font-bold px-3 py-1.5 rounded-xl shadow font-alt tracking-wide">
                        {dest.price}
                      </span>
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

                      <div className="flex items-center justify-between pt-4 mt-4 border-t border-charcoal/5">
                        <span className="text-charcoal-light/70 text-[10px] font-bold uppercase tracking-wider font-alt">
                          {dest.duration} Journey
                        </span>
                        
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
                <span className="text-accent font-alt font-bold uppercase tracking-[0.2em] text-[10px] sm:text-xs block mb-1">
                  Retreat Database
                </span>
                <h1 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-charcoal">
                  Spiritual Retreat Packages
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
                        <th className="px-6 py-4">Price / Seeker</th>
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

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {/* Duration days */}
                  <div>
                    <label className="block text-[9px] font-bold uppercase tracking-widest text-charcoal-light/80 mb-1 font-alt">Duration *</label>
                    <input 
                      type="text" required
                      placeholder="e.g. 10 Days"
                      value={destForm.duration}
                      onChange={(e) => setDestForm(prev => ({ ...prev, duration: e.target.value }))}
                      className="w-full bg-slate-50 border border-charcoal/10 rounded-xl px-4 py-2.5 text-xs text-charcoal focus:outline-none focus:border-accent focus:bg-white transition-all"
                    />
                  </div>
                  {/* Price Seat */}
                  <div>
                    <label className="block text-[9px] font-bold uppercase tracking-widest text-charcoal-light/80 mb-1 font-alt">Price tag *</label>
                    <input 
                      type="text" required
                      placeholder="e.g. ₹28,000"
                      value={destForm.price}
                      onChange={(e) => setDestForm(prev => ({ ...prev, price: e.target.value }))}
                      className="w-full bg-slate-50 border border-charcoal/10 rounded-xl px-4 py-2.5 text-xs text-charcoal focus:outline-none focus:border-accent focus:bg-white transition-all"
                    />
                  </div>
                  {/* Badge Tag */}
                  <div>
                    <label className="block text-[9px] font-bold uppercase tracking-widest text-charcoal-light/80 mb-1 font-alt">Badge Tag</label>
                    <input 
                      type="text"
                      placeholder="e.g. Best Value, Popular"
                      value={destForm.tag}
                      onChange={(e) => setDestForm(prev => ({ ...prev, tag: e.target.value }))}
                      className="w-full bg-slate-50 border border-charcoal/10 rounded-xl px-4 py-2.5 text-xs text-charcoal focus:outline-none focus:border-accent focus:bg-white transition-all"
                    />
                  </div>
                </div>

                {/* Cover Image */}
                <div>
                  <label className="block text-[9px] font-bold uppercase tracking-widest text-charcoal-light/80 mb-1 font-alt">Cover Image URL / Asset Key</label>
                  <input 
                    type="text"
                    placeholder="Enter an image URL, or destBali / destRishikesh / destSwiss fallback"
                    value={destForm.img}
                    onChange={(e) => setDestForm(prev => ({ ...prev, img: e.target.value }))}
                    className="w-full bg-slate-50 border border-charcoal/10 rounded-xl px-4 py-2.5 text-xs text-charcoal focus:outline-none focus:border-accent focus:bg-white transition-all"
                  />
                </div>

                {/* Description story */}
                <div>
                  <label className="block text-[9px] font-bold uppercase tracking-widest text-charcoal-light/80 mb-1 font-alt">Brief Description *</label>
                  <textarea 
                    rows="3" required
                    placeholder="Write a brief attractive story for the destination card..."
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
              className="bg-white border border-charcoal/10 max-w-3xl w-full rounded-3xl overflow-hidden shadow-2xl relative p-6 sm:p-8 max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <button 
                onClick={() => setShowPkgModal(false)}
                className="absolute top-4 right-4 bg-cream/50 hover:bg-cream text-charcoal-light p-2.5 rounded-full border border-charcoal/10 cursor-pointer"
              >
                <HiOutlineX className="text-base" />
              </button>

              <h2 className="font-heading text-2xl font-bold text-charcoal mb-6">
                {editingPkg ? 'Edit Retreat Package details' : 'Add New Spiritual Package'}
              </h2>

              <form onSubmit={handlePkgSubmit} className="space-y-6">
                {/* Section 1: Basic Info */}
                <div className="space-y-4">
                  <span className="block text-[9px] font-bold uppercase tracking-widest text-accent font-alt">1. Basic Package Details</span>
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
                      <select 
                        value={pkgForm.destination}
                        onChange={(e) => setPkgForm(prev => ({ ...prev, destination: e.target.value }))}
                        className="w-full bg-slate-50 border border-charcoal/10 rounded-xl px-4 py-2.5 text-xs text-charcoal focus:outline-none focus:border-accent focus:bg-white transition-all font-semibold"
                      >
                        {destinations.map((d) => (
                          <option key={d.id} value={d.name}>{d.name}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                    {/* Price Seeker */}
                    <div>
                      <label className="block text-[9px] font-bold uppercase tracking-widest text-charcoal-light/80 mb-1 font-alt">Price per Seeker (₹) *</label>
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
                    {/* Difficulty Level */}
                    <div>
                      <label className="block text-[9px] font-bold uppercase tracking-widest text-charcoal-light/80 mb-1 font-alt">Difficulty *</label>
                      <select 
                        value={pkgForm.difficulty}
                        onChange={(e) => setPkgForm(prev => ({ ...prev, difficulty: e.target.value }))}
                        className="w-full bg-slate-50 border border-charcoal/10 rounded-xl px-4 py-2.5 text-xs text-charcoal focus:outline-none focus:border-accent focus:bg-white transition-all font-semibold"
                      >
                        <option value="Easy">Easy Level</option>
                        <option value="Moderate">Moderate Level</option>
                        <option value="Advanced">Advanced Level</option>
                      </select>
                    </div>
                    {/* Cover Photo */}
                    <div>
                      <label className="block text-[9px] font-bold uppercase tracking-widest text-charcoal-light/80 mb-1 font-alt">Cover Image Key/URL</label>
                      <input 
                        type="text"
                        placeholder="e.g. destRishikesh, poolImg or absolute URL"
                        value={pkgForm.img}
                        onChange={(e) => setPkgForm(prev => ({ ...prev, img: e.target.value }))}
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
                </div>

                {/* Section 2: Inclusions & Highlights */}
                <div className="space-y-4 pt-4 border-t border-charcoal/10">
                  <span className="block text-[9px] font-bold uppercase tracking-widest text-accent font-alt">2. Highlights, Inclusions & Exclusions (One point per line)</span>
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

                {/* Section 3: Itinerary Map */}
                <div className="space-y-4 pt-4 border-t border-charcoal/10">
                  <div className="flex items-center justify-between">
                    <span className="block text-[9px] font-bold uppercase tracking-widest text-accent font-alt">3. Day-by-Day Spiritual Itinerary Map</span>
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

                <div className="border-t border-charcoal/10 pt-6 flex justify-end gap-3 mt-8">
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
                  <select 
                    value={galleryForm.category}
                    onChange={(e) => setGalleryForm(prev => ({ ...prev, category: e.target.value }))}
                    className="w-full bg-slate-50 border border-charcoal/10 rounded-xl px-4 py-2.5 text-xs text-charcoal focus:outline-none focus:border-accent focus:bg-white transition-all font-semibold font-sans"
                  >
                    <option value="yoga">Yoga & Zen</option>
                    <option value="spaces">Retreat Spaces</option>
                    <option value="wellness">Wellness & Spa</option>
                    <option value="dining">Gastronomy</option>
                    <option value="destinations">Destinations</option>
                  </select>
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
