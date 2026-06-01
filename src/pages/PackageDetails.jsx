import { useState, useEffect, useMemo, useRef } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  HiOutlineClock, 
  HiStar, 
  HiCheck, 
  HiX, 
  HiArrowLeft, 
  HiOutlinePhone, 
  HiOutlineMail, 
  HiOutlineUser, 
  HiOutlineCalendar, 
  HiLockClosed, 
  HiPrinter,
  HiOutlineLocationMarker
} from 'react-icons/hi';
import { GiLotus } from 'react-icons/gi';

import { useAppContext } from '../context/AppContext';


// Import gallery images
import galleryInterior from '../assets/gallery-interior.png';
import gallerySpa from '../assets/gallery-spa.png';
import galleryBeach from '../assets/gallery-beach.png';
import galleryPool from '../assets/gallery-pool.png';
import galleryRestaurant from '../assets/gallery-restaurant.png';
import galleryLobby from '../assets/gallery-lobby.png';
import retreatVideo from '../assets/retreat-tour.mp4';

// Animation configs
const smooth = { type: 'spring', stiffness: 100, damping: 22 };
const fadeUp = {
  hidden: { opacity: 0, y: 15 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } }
};

export default function PackageDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { packages, packageLoading, resolveImage, resolveMedia, fetchPackage, bookRetreat } = useAppContext();

  // Media states
  const [isPlayingVideo, setIsPlayingVideo] = useState(false);
  const [showLightbox, setShowLightbox] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  // Custom Video Player States & Refs
  const videoRef = useRef(null);
  const containerRef = useRef(null);
  const controlsTimeoutRef = useRef(null);
  const [videoPlaying, setVideoPlaying] = useState(false);
  const [videoMuted, setVideoMuted] = useState(false);
  const [videoVolume, setVideoVolume] = useState(1);
  const [videoProgress, setVideoProgress] = useState(0);
  const [videoCurrentTimeStr, setVideoCurrentTimeStr] = useState('00:00');
  const [videoDurationStr, setVideoDurationStr] = useState('00:00');
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Premium Custom States
  const [isBuffering, setIsBuffering] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [hoverTimeStr, setHoverTimeStr] = useState('00:00');
  const [hoverTooltipLeft, setHoverTooltipLeft] = useState('0%');
  const [showTooltip, setShowTooltip] = useState(false);

  const formatVideoTime = (seconds) => {
    if (isNaN(seconds) || seconds === Infinity) return '00:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const resetControlsTimeout = () => {
    setShowControls(true);
    if (controlsTimeoutRef.current) {
      clearTimeout(controlsTimeoutRef.current);
    }
    if (videoPlaying) {
      controlsTimeoutRef.current = setTimeout(() => {
        setShowControls(false);
      }, 2500);
    }
  };

  const handleMouseMove = () => {
    resetControlsTimeout();
  };

  const handleVideoTimeUpdate = () => {
    if (!videoRef.current) return;
    const current = videoRef.current.currentTime;
    const duration = videoRef.current.duration;
    if (duration > 0) {
      setVideoProgress((current / duration) * 100);
    }
    setVideoCurrentTimeStr(formatVideoTime(current));
  };

  const handleVideoLoadedMetadata = () => {
    if (!videoRef.current) return;
    setVideoDurationStr(formatVideoTime(videoRef.current.duration));
  };

  const handleVideoPlayPause = () => {
    if (!videoRef.current) return;
    if (videoPlaying) {
      videoRef.current.pause();
      setVideoPlaying(false);
    } else {
      videoRef.current.play().then(() => {
        setVideoPlaying(true);
      }).catch(err => {
        console.error("Playback interrupted:", err);
      });
    }
  };

  const handleVideoMuteToggle = () => {
    if (!videoRef.current) return;
    const nextMuted = !videoMuted;
    videoRef.current.muted = nextMuted;
    setVideoMuted(nextMuted);
    if (nextMuted) {
      setVideoVolume(0);
    } else {
      const vol = videoRef.current.volume || 1;
      setVideoVolume(vol === 0 ? 1 : vol);
      if (videoRef.current.volume === 0) {
        videoRef.current.volume = 1;
      }
    }
  };

  const handleVideoVolumeChange = (e) => {
    const vol = parseFloat(e.target.value);
    setVideoVolume(vol);
    if (videoRef.current) {
      videoRef.current.volume = vol;
      const nextMuted = vol === 0;
      videoRef.current.muted = nextMuted;
      setVideoMuted(nextMuted);
    }
  };

  const handleVideoProgressChange = (e) => {
    if (!videoRef.current) return;
    const newPercent = parseFloat(e.target.value);
    const duration = videoRef.current.duration;
    if (duration > 0) {
      const newTime = (newPercent / 100) * duration;
      videoRef.current.currentTime = newTime;
      setVideoProgress(newPercent);
      setVideoCurrentTimeStr(formatVideoTime(newTime));
    }
  };

  const handleProgressMouseMove = (e) => {
    if (!videoRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percent = Math.max(0, Math.min(100, (x / rect.width) * 100));
    const duration = videoRef.current.duration;
    if (duration > 0) {
      const hoverTime = (percent / 100) * duration;
      setHoverTimeStr(formatVideoTime(hoverTime));
      setHoverTooltipLeft(`${percent}%`);
    }
  };

  const handleSpeedChange = (speed) => {
    setPlaybackSpeed(speed);
    if (videoRef.current) {
      videoRef.current.playbackRate = speed;
    }
  };

  const handleTogglePiP = async () => {
    if (!videoRef.current) return;
    try {
      if (document.pictureInPictureElement) {
        await document.exitPictureInPicture();
      } else {
        await videoRef.current.requestPictureInPicture();
      }
    } catch (err) {
      console.error("Picture-in-Picture failed:", err);
    }
  };

  const handleVideoFullscreenToggle = () => {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen().then(() => {
        setIsFullscreen(true);
      }).catch(err => {
        console.error("Fullscreen error:", err);
      });
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  // Keyboard controls & auto-hide effect
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (
        document.activeElement.tagName === 'INPUT' ||
        document.activeElement.tagName === 'TEXTAREA' ||
        document.activeElement.isContentEditable
      ) {
        return;
      }
      if (!isPlayingVideo) return;

      switch (e.key) {
        case ' ':
          e.preventDefault();
          handleVideoPlayPause();
          break;
        case 'f':
        case 'F':
          e.preventDefault();
          handleVideoFullscreenToggle();
          break;
        case 'm':
        case 'M':
          e.preventDefault();
          handleVideoMuteToggle();
          break;
        case 'ArrowRight':
          e.preventDefault();
          if (videoRef.current) {
            videoRef.current.currentTime = Math.min(videoRef.current.duration, videoRef.current.currentTime + 5);
          }
          break;
        case 'ArrowLeft':
          e.preventDefault();
          if (videoRef.current) {
            videoRef.current.currentTime = Math.max(0, videoRef.current.currentTime - 5);
          }
          break;
        case 'ArrowUp':
          e.preventDefault();
          if (videoRef.current) {
            const nextVol = Math.min(1, videoRef.current.volume + 0.1);
            videoRef.current.volume = nextVol;
            setVideoVolume(nextVol);
            setVideoMuted(nextVol === 0);
            if (nextVol > 0) videoRef.current.muted = false;
          }
          break;
        case 'ArrowDown':
          e.preventDefault();
          if (videoRef.current) {
            const nextVol = Math.max(0, videoRef.current.volume - 0.1);
            videoRef.current.volume = nextVol;
            setVideoVolume(nextVol);
            setVideoMuted(nextVol === 0);
            if (nextVol === 0) videoRef.current.muted = true;
          }
          break;
        default:
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isPlayingVideo, videoPlaying, videoMuted]);

  useEffect(() => {
    if (videoPlaying) {
      resetControlsTimeout();
    } else {
      setShowControls(true);
      if (controlsTimeoutRef.current) {
        clearTimeout(controlsTimeoutRef.current);
      }
    }
    return () => {
      if (controlsTimeoutRef.current) {
        clearTimeout(controlsTimeoutRef.current);
      }
    };
  }, [videoPlaying]);

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
    };
  }, []);


  // Find matching package
  const pkg = useMemo(() => {
    return packages.find((p) => p.id === parseInt(id));
  }, [packages, id]);

  useEffect(() => {
    fetchPackage(id).catch(() => {
      // Existing not-found UI handles unavailable packages.
    });
  }, [id]);

  const retreatVideoUrl = pkg?.videoUrl ? resolveMedia(pkg.videoUrl) : retreatVideo;

  // Gallery dynamic selector — use admin-uploaded images or fallback to destination-based defaults
  const galleryImages = useMemo(() => {
    if (pkg?.galleryImages && pkg.galleryImages.length > 0) {
      return pkg.galleryImages;
    }
    // Fallback: destination-based defaults using imported assets
    if (!pkg) return [galleryInterior, gallerySpa, galleryPool];
    const dest = pkg.destination.toLowerCase();
    if (dest.includes('bali')) {
      return [galleryPool, galleryBeach, galleryInterior];
    } else if (dest.includes('kerala')) {
      return [galleryBeach, gallerySpa, galleryRestaurant];
    } else if (dest.includes('swiss') || dest.includes('switzerland')) {
      return [galleryInterior, gallerySpa, galleryLobby];
    } else {
      return [galleryPool, gallerySpa, galleryInterior];
    }
  }, [pkg]);


  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const guestsDropdownRef = useRef(null);
  const [isGuestsDropdownOpen, setIsGuestsDropdownOpen] = useState(false);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (guestsDropdownRef.current && !guestsDropdownRef.current.contains(event.target)) {
        setIsGuestsDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Expandable itinerary states (track expanded days)
  const [expandedDays, setExpandedDays] = useState({ 1: true });
  const toggleDay = (day) => {
    setExpandedDays(prev => ({
      ...prev,
      [day]: !prev[day]
    }));
  };
  const [allExpanded, setAllExpanded] = useState(false);
  const toggleAllDays = () => {
    const nextState = !allExpanded;
    setAllExpanded(nextState);
    const newExpanded = {};
    if (pkg) {
      pkg.itinerary.forEach((it) => {
        newExpanded[it.day] = nextState;
      });
    }
    setExpandedDays(newExpanded);
  };

  // Exclusions — use admin-entered data directly
  const exclusionsData = useMemo(() => {
    return pkg?.exclusions || [];
  }, [pkg]);

  // Booking Form State
  const [bookingForm, setBookingForm] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    guests: 1
  });
  const [isCustomGuests, setIsCustomGuests] = useState(false);
  const [formErrors, setFormErrors] = useState({});

  // Payment Gateway Modal State
  const [showPaymentGateway, setShowPaymentGateway] = useState(false);
  const [cardDetails, setCardDetails] = useState({
    number: '',
    name: '',
    expiry: '',
    cvv: ''
  });
  const [cardErrors, setCardErrors] = useState({});
  const [cardFocusedField, setCardFocusedField] = useState(''); // front or back view triggers
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);
  const isProcessingPaymentRef = useRef(false);
  const [paymentProgress, setPaymentProgress] = useState(0);

  // Success Modal State
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);
  const [transactionId, setTransactionId] = useState('');

  // Auto-detect card type
  const cardType = useMemo(() => {
    if (cardDetails.number.startsWith('4')) return 'visa';
    if (cardDetails.number.startsWith('5')) return 'mastercard';
    return 'generic';
  }, [cardDetails.number]);

  // Calculate dynamic pricing
  const totalAmount = useMemo(() => {
    if (!pkg) return 0;
    return pkg.price * bookingForm.guests;
  }, [pkg, bookingForm.guests]);

  // Validation before launching payment gateway
  const handleStartBooking = (e) => {
    e.preventDefault();
    const errors = {};
    if (!bookingForm.name.trim()) {
      errors.name = 'Full name is required';
    } else if (!/^[a-zA-Z\s]+$/.test(bookingForm.name)) {
      errors.name = 'Full name can only contain letters and spaces';
    }

    if (!bookingForm.email.trim()) {
      errors.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(bookingForm.email)) {
      errors.email = 'Invalid email address';
    }
    
    if (!bookingForm.phone.trim()) {
      errors.phone = 'Phone number is required';
    } else if (!/^\+?\d{10,15}$/.test(bookingForm.phone)) {
      errors.phone = 'Please enter a valid phone number (10 to 15 digits)';
    }
    
    if (!bookingForm.date) {
      errors.date = 'Preferred retreat start date is required';
    } else {
      const selectedDate = new Date(bookingForm.date);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (selectedDate < today) {
        errors.date = 'Date cannot be in the past';
      }
    }

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setFormErrors({});
    // Reset credit card state
    setCardDetails({ number: '', name: '', expiry: '', cvv: '' });
    setCardErrors({});
    setShowPaymentGateway(true);
  };

  // Card input formatters
  const handleCardNumberChange = (e) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length > 16) value = value.slice(0, 16);
    // Add spaces every 4 digits
    const formatted = value.match(/.{1,4}/g)?.join(' ') || value;
    setCardDetails(prev => ({ ...prev, number: formatted }));
  };

  const handleExpiryChange = (e) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length > 4) value = value.slice(0, 4);
    if (value.length >= 2) {
      value = `${value.slice(0, 2)}/${value.slice(2)}`;
    }
    setCardDetails(prev => ({ ...prev, expiry: value }));
  };

  const handleCvvChange = (e) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length > 3) value = value.slice(0, 3);
    setCardDetails(prev => ({ ...prev, cvv: value }));
  };

  // Process Mock Payment
  const handleCompletePayment = (e) => {
    e.preventDefault();
    if (isProcessingPaymentRef.current) return;
    
    const errors = {};
    const cleanCardNum = cardDetails.number.replace(/\s/g, '');
    
    if (cleanCardNum.length !== 16) {
      errors.number = '16-digit credit card number is required';
    }
    if (!cardDetails.name.trim()) {
      errors.name = 'Cardholder name is required';
    }
    if (!/^\d{2}\/\d{2}$/.test(cardDetails.expiry)) {
      errors.expiry = 'Use MM/YY format';
    } else {
      const [mm, yy] = cardDetails.expiry.split('/');
      const month = parseInt(mm);
      if (month < 1 || month > 12) errors.expiry = 'Invalid month';
    }
    if (cardDetails.cvv.length !== 3) {
      errors.cvv = '3-digit CVV required';
    }

    if (Object.keys(errors).length > 0) {
      setCardErrors(errors);
      return;
    }

    setCardErrors({});
    isProcessingPaymentRef.current = true;
    setIsProcessingPayment(true);
    setPaymentProgress(0);

    let progressVal = 0;
    const interval = setInterval(() => {
      progressVal += 20;
      setPaymentProgress(progressVal);
      if (progressVal >= 100) {
        clearInterval(interval);
        
        // Submit actual booking to backend via AppContext
        const bookingPayload = {
          packageId: pkg.id,
          name: bookingForm.name,
          email: bookingForm.email,
          phone: bookingForm.phone,
          bookingDate: bookingForm.date,
          guests: bookingForm.guests
        };

        bookRetreat(bookingPayload).then((data) => {
          setIsProcessingPayment(false);
          isProcessingPaymentRef.current = false;
          setShowPaymentGateway(false);
          setTransactionId(`YT-BOOK-${data.id}-${Math.floor(1000 + Math.random() * 9000)}`);
          setShowSuccessPopup(true);
        }).catch((err) => {
          setIsProcessingPayment(false);
          isProcessingPaymentRef.current = false;
          setCardErrors({ generic: err.message || "Failed to process booking. Please try again." });
        });
      }
    }, 200);
  };

  if (!pkg && packageLoading) {
    return (
      <div className="bg-cream min-h-screen pt-32 pb-16 flex items-center justify-center relative">
        <div className="noise-overlay" />
        <div className="max-w-md w-full mx-6 bg-white border border-charcoal/5 rounded-[2.5rem] p-10 shadow-lg animate-pulse space-y-5">
          <div className="h-12 w-12 rounded-full bg-slate-100 mx-auto" />
          <div className="h-6 bg-slate-100 rounded w-2/3 mx-auto" />
          <div className="h-3 bg-slate-100 rounded" />
          <div className="h-3 bg-slate-100 rounded w-4/5 mx-auto" />
        </div>
      </div>
    );
  }

  if (!pkg) {
    return (
      <div className="bg-cream min-h-screen pt-32 pb-16 flex items-center justify-center relative">
        <div className="noise-overlay" />
        <div className="max-w-md w-full mx-6 bg-white border border-charcoal/5 rounded-[2.5rem] p-10 text-center shadow-lg">
          <GiLotus className="text-accent text-5xl mx-auto mb-6 animate-breathe" />
          <h2 className="font-heading text-2xl font-bold text-charcoal mb-3">Package Not Found</h2>
          <p className="text-charcoal-light text-sm mb-8 leading-relaxed">
            The retreat you are looking for has sailed or is temporarily fully booked. Return to explore our packages list.
          </p>
          <Link 
            to="/packages"
            className="inline-flex items-center gap-2 bg-primary hover:bg-primary-light text-white font-bold text-xs uppercase tracking-widest px-8 py-4 rounded-xl shadow-md transition-all duration-300"
          >
            <HiArrowLeft /> Back to Packages
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-cream min-h-screen pb-20 relative">
      <div className="noise-overlay" />

      {/* --- HERO SPLASH BANNER --- */}
      <section className="relative h-[45vh] md:h-[55vh] lg:h-[60vh] overflow-hidden">
        <img 
          src={resolveImage(pkg.img)} 
          alt={pkg.title} 
          className="w-full h-full object-cover select-none"
        />
        <div className="absolute inset-0 bg-linear-to-t from-charcoal via-charcoal/30 to-transparent" />
        
   

        {/* Floating Main Badge & Title Overlay */}
        <div className="absolute bottom-8 left-0 right-0 max-w-7xl mx-auto px-6 z-10 text-white">
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-wrap items-center gap-2 mb-3.5"
          >
            <span className="bg-white/10 backdrop-blur-md text-white/95 text-[9px] font-bold uppercase tracking-[0.2em] px-3.5 py-1.5 rounded-full border border-white/10 shadow-sm flex items-center gap-1.5">
              <HiOutlineLocationMarker className="text-accent text-[11px] shrink-0" />
              <span>{pkg.destination}</span>
            </span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white drop-shadow-sm leading-tight max-w-3xl"
          >
            {pkg.title}
          </motion.h1>
        </div>
      </section>

      {/* --- TWO COLUMNS LAYOUT --- */}
      <main className="max-w-7xl mx-auto px-6 mt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* LEFT AREA: JOURNEY DETAIL SPECS */}
          <section className="lg:col-span-7 space-y-10">
            
            {/* Overview / Story Card */}
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-100px' }}
              variants={fadeUp}
              className="bg-white rounded-4xl border border-charcoal/5 p-6 sm:p-8 shadow-[0_4px_24px_rgba(0,0,0,0.01)]"
            >
              <h2 className="font-heading text-2xl font-bold text-charcoal mb-4 flex items-center gap-2">
                <GiLotus className="text-accent text-2xl" /> The Soul Story
              </h2>
              <p className="text-charcoal-light text-sm sm:text-base leading-relaxed mb-6 font-medium">
                {pkg.desc}
              </p>
              <div className="flex flex-wrap items-center gap-6 border-t border-charcoal/5 pt-5 text-charcoal/70">
                <div className="flex items-center gap-2 text-xs uppercase font-bold tracking-wider font-alt">
                  <HiOutlineClock className="text-base text-primary/70 shrink-0" />
                  <span>{pkg.duration} Days Journey</span>
                </div>
                <div className="flex items-center gap-2 text-xs uppercase font-bold tracking-wider font-alt">
                  <HiStar className="text-base text-primary/70 shrink-0" />
                  <span>{pkg.difficulty} Level</span>
                </div>
              </div>
            </motion.div>

            {/* Experience Highlights / Kya Kya Kara Rahe Hain */}
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-100px' }}
              variants={fadeUp}
              className="bg-white rounded-4xl border border-charcoal/5 p-6 sm:p-8 shadow-[0_4px_24px_rgba(0,0,0,0.01)]"
            >
              <h3 className="font-heading text-xl font-bold text-charcoal mb-6">Experience Highlights</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {pkg.highlights.map((hl, i) => (
                  <div key={i} className="flex items-start gap-3 bg-cream/45 border border-charcoal/2 p-4 rounded-2xl shadow-sm">
                    <GiLotus className="text-accent text-xl shrink-0 mt-1" />
                    <div>
                      <span className="block text-xs font-bold text-charcoal/40 uppercase tracking-wider mb-0.5">Highlight {i + 1}</span>
                      <p className="text-charcoal text-sm font-semibold leading-snug">{hl}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* --- VISUAL SANCTUARY GALLERY & VIDEO TOUR --- */}
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-100px' }}
              variants={fadeUp}
              className="bg-white rounded-[2.5rem] border border-charcoal/5 p-6 sm:p-8 shadow-[0_4px_24px_rgba(0,0,0,0.01)] space-y-6"
            >
              <div className="flex items-center justify-between gap-4 mb-1 flex-wrap">
                <h3 className="font-heading text-xl font-bold text-charcoal flex items-center gap-2">
                  Visual Sanctuary & Video Tour
                </h3>
              </div>
              <p className="text-charcoal-light text-xs sm:text-sm leading-relaxed font-medium">
                {pkg?.videoDesc || pkg?.video_desc || "Sip a virtual cup of herbal tea and take a cinematic drone tour of our premium boutique stay, serene nature deck, and mineral wellness facilities."}
              </p>

              {/* Cinematic Video Player Container */}
              <div 
                ref={containerRef}
                className="relative rounded-3xl overflow-hidden aspect-video bg-charcoal shadow-md border border-charcoal/5 group/player select-none"
                onMouseMove={handleMouseMove}
              >
                {/* The Always-Mounted Video Element */}
                <video 
                  ref={videoRef}
                  src={retreatVideoUrl} 
                  className="w-full h-full object-cover cursor-pointer" 
                  onClick={handleVideoPlayPause}
                  onDoubleClick={handleVideoFullscreenToggle}
                  onTimeUpdate={handleVideoTimeUpdate}
                  onLoadedMetadata={handleVideoLoadedMetadata}
                  muted={videoMuted}
                  onWaiting={() => setIsBuffering(true)}
                  onPlaying={() => setIsBuffering(false)}
                  onSeeking={() => setIsBuffering(true)}
                  onSeeked={() => setIsBuffering(false)}
                />

                {/* Buffering Indicator */}
                {isBuffering && (
                  <div className="absolute inset-0 flex items-center justify-center bg-charcoal/20 z-10 pointer-events-none">
                    <div className="w-12 h-12 rounded-full border-2 border-white/10 border-t-accent animate-spin" />
                  </div>
                )}

                {/* Cover Overlay: shown when not playing or before playing */}
                <AnimatePresence>
                  {!isPlayingVideo && (
                    <motion.div 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="absolute inset-0 w-full h-full flex flex-col justify-between p-4 sm:p-6 cursor-pointer z-20"
                      onClick={() => {
                        setIsPlayingVideo(true);
                        // Wait a tiny tick for state updates, then play
                        setTimeout(() => {
                          if (videoRef.current) {
                            videoRef.current.play().then(() => {
                              setVideoPlaying(true);
                            }).catch(err => console.log("Playback start failed:", err));
                          }
                        }, 50);
                      }}
                    >
                      <img 
                        src={resolveImage(pkg.img)} 
                        alt="Video cover" 
                        className="absolute inset-0 w-full h-full object-cover select-none filter brightness-[0.55] transition-transform duration-1200 group-hover/player:scale-[1.03]"
                      />
                      
                      {/* Top glassmorphic pill */}
                      <div className="z-10 self-start glass px-3.5 py-1.5 rounded-full border border-white/20 text-[9px] font-bold uppercase tracking-[0.15em] text-white shadow-sm flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent animate-ping shrink-0" />
                        <span>CINEMATIC TOUR • 4K HDR</span>
                      </div>

                      {/* Centered clean minimalist play button */}
                      <div className="z-10 self-center relative flex items-center justify-center select-none">
                        <button 
                          onClick={(e) => {
                            e.stopPropagation();
                            setIsPlayingVideo(true);
                            setTimeout(() => {
                              if (videoRef.current) {
                                videoRef.current.play().then(() => {
                                  setVideoPlaying(true);
                                }).catch(err => console.log("Playback start failed:", err));
                              }
                            }, 50);
                          }}
                          className="w-12 h-12 sm:w-20 sm:h-20 rounded-full bg-white/10 backdrop-blur-md border border-white/30 text-white flex items-center justify-center shadow-lg hover:bg-white hover:text-charcoal hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer"
                        >
                          <svg className="w-5 h-5 sm:w-8 sm:h-8 fill-current translate-x-0.5" viewBox="0 0 24 24">
                            <path d="M8 5v14l11-7z" />
                          </svg>
                        </button>
                      </div>

                      {/* Video Meta Info */}
                      <div className="z-10 text-white/90 drop-shadow-sm">
                        <span className="block text-[8px] font-bold uppercase tracking-wider opacity-60 font-alt">Virtual Walkthrough</span>
                        <h4 className="text-xs sm:text-sm font-bold font-heading">{pkg.title} Soulful Preview</h4>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Active Playing Video Controls Layer */}
                {isPlayingVideo && (
                  <>
                    {/* Lotus Brand Watermark on top-right */}
                    <div className="absolute top-4 right-4 z-10 flex items-center gap-1.5 bg-charcoal/40 backdrop-blur-md border border-white/10 px-2.5 py-1 rounded-full pointer-events-none opacity-80 group-hover/player:opacity-100 transition-opacity">
                      <GiLotus className="text-accent text-xs animate-breathe" />
                      <span className="text-[8px] font-bold uppercase tracking-[0.2em] text-white/80 font-alt">NAMASTE</span>
                    </div>

                    {/* Exit Video button on top-left */}
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        if (videoRef.current) {
                          videoRef.current.pause();
                          videoRef.current.currentTime = 0;
                        }
                        setVideoPlaying(false);
                        setIsPlayingVideo(false);
                      }}
                      className="absolute top-4 left-4 z-10 bg-charcoal/40 backdrop-blur-md hover:bg-charcoal/60 text-white/90 border border-white/10 px-3 py-1.5 rounded-full text-[9px] font-bold uppercase tracking-wider transition-all flex items-center gap-1 hover:text-white cursor-pointer"
                    >
                      <HiArrowLeft className="text-xs" /> Exit Video
                    </button>

                    {/* Custom Glassmorphic Controls Bar */}
                    <div 
                      className={`absolute bottom-0 left-0 right-0 p-2 sm:p-4 bg-linear-to-t from-charcoal/90 via-charcoal/40 to-transparent pt-8 sm:pt-12 transition-all duration-300 z-10 ${
                        showControls ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
                      }`}
                    >
                      <div 
                        className="bg-charcoal/85 backdrop-blur-md border border-white/10 rounded-2xl p-2 sm:p-4 space-y-2 sm:space-y-3 shadow-2xl max-w-4xl mx-auto"
                        onClick={(e) => e.stopPropagation()}
                      >
                        
                        {/* Custom Time Progress Bar & Tooltip Wrapper */}
                        <div 
                          className="relative w-full py-1 sm:py-2 group/slider" 
                          onMouseMove={handleProgressMouseMove} 
                          onMouseEnter={() => setShowTooltip(true)} 
                          onMouseLeave={() => setShowTooltip(false)}
                        >
                          {/* Tooltip Tag */}
                          {showTooltip && (
                            <div 
                              className="absolute bottom-full mb-2 bg-charcoal/90 text-white border border-white/10 text-[9px] font-bold px-1.5 py-0.5 rounded shadow-lg pointer-events-none -translate-x-1/2 z-30 transition-all font-alt"
                              style={{ left: hoverTooltipLeft }}
                            >
                              {hoverTimeStr}
                            </div>
                          )}
                          <input 
                            type="range"
                            min="0"
                            max="100"
                            step="0.1"
                            value={videoProgress}
                            onChange={handleVideoProgressChange}
                            className="video-progress-slider w-full h-1 bg-white/20 rounded-lg appearance-none cursor-pointer focus:outline-none accent-accent hover:h-1.5 transition-all"
                            style={{
                              background: `linear-gradient(to right, var(--color-accent) 0%, var(--color-accent) ${videoProgress}%, rgba(255,255,255,0.2) ${videoProgress}%, rgba(255,255,255,0.2) 100%)`
                            }}
                          />
                        </div>

                        {/* Control Buttons & Indicators */}
                        <div className="flex items-center justify-between gap-1.5 sm:gap-4">
                          <div className="flex items-center gap-1.5 sm:gap-4">
                            {/* Play/Pause toggle */}
                            <button 
                              onClick={handleVideoPlayPause}
                              className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/10 hover:bg-white text-white hover:text-primary flex items-center justify-center transition-all duration-200 cursor-pointer border border-white/5 shrink-0"
                              title={videoPlaying ? "Pause" : "Play"}
                            >
                              {videoPlaying ? (
                                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                                  <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
                                </svg>
                              ) : (
                                <svg className="w-3.5 h-3.5 fill-current translate-x-0.5" viewBox="0 0 24 24">
                                  <path d="M8 5v14l11-7z" />
                                </svg>
                              )}
                            </button>

                            {/* Volume Control */}
                            <div className="flex items-center gap-1 sm:gap-2 group/volume shrink-0">
                              <button 
                                onClick={handleVideoMuteToggle}
                                className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/5 hover:bg-white/10 text-white flex items-center justify-center transition-all duration-200 cursor-pointer"
                                title={videoMuted ? "Unmute" : "Mute"}
                              >
                                {videoMuted || videoVolume === 0 ? (
                                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                                    <path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.21.05-.42.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.03c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73 4.27 3zM12 4L9.91 6.09 12 8.18V4z" />
                                  </svg>
                                ) : (
                                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                                    <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z" />
                                  </svg>
                                )}
                              </button>
                              <input 
                                type="range"
                                min="0"
                                max="1"
                                step="0.05"
                                value={videoVolume}
                                onChange={handleVideoVolumeChange}
                                className="w-0 overflow-hidden group-hover/volume:w-16 h-1 bg-white/20 rounded-lg appearance-none cursor-pointer focus:outline-none accent-accent hover:h-1.5 transition-all duration-300 ease-out"
                                style={{
                                  background: `linear-gradient(to right, var(--color-accent) 0%, var(--color-accent) ${videoVolume * 100}%, rgba(255,255,255,0.2) ${videoVolume * 100}%, rgba(255,255,255,0.2) 100%)`
                                }}
                              />
                            </div>

                            {/* Time text indicator */}
                            <div className="text-[9px] sm:text-xs font-alt font-bold tracking-normal sm:tracking-wider text-white/70 whitespace-nowrap">
                              <span>{videoCurrentTimeStr}</span>
                              <span className="mx-1 text-white/30">/</span>
                              <span>{videoDurationStr}</span>
                            </div>
                          </div>

                          <div className="flex items-center gap-1 sm:gap-2 shrink-0">
                            {/* Playback Speed cycle button */}
                            <button 
                              onClick={() => {
                                const speeds = [1, 1.25, 1.5, 2, 0.5];
                                const nextIndex = (speeds.indexOf(playbackSpeed) + 1) % speeds.length;
                                handleSpeedChange(speeds[nextIndex]);
                              }}
                              className="px-1.5 py-0.5 sm:px-2 sm:py-0.5 rounded bg-white/5 hover:bg-white/10 text-white font-alt text-[8px] sm:text-[9px] font-bold transition-all border border-white/5 cursor-pointer uppercase"
                              title="Playback Speed"
                            >
                              {playbackSpeed}x
                            </button>

                            {/* Picture-in-Picture */}
                            {document.pictureInPictureEnabled && (
                              <button 
                                onClick={handleTogglePiP}
                                className="hidden sm:flex w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 text-white items-center justify-center transition-all duration-200 cursor-pointer"
                                title="Picture in Picture"
                              >
                                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                                  <path d="M19 11h-8v6h8v-6zm4 8V4.98C23 3.88 22.1 3 21 3H3c-1.1 0-2 .88-2 1.98V19c0 1.1.9 2 2 2h18c1.1 0 2-.9 2-2zm-2 .02H3V4.97h18v14.05z" />
                                </svg>
                              </button>
                            )}

                            {/* Fullscreen control */}
                            <button 
                              onClick={handleVideoFullscreenToggle}
                              className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/5 hover:bg-white/10 text-white flex items-center justify-center transition-all duration-200 cursor-pointer"
                              title="Toggle Fullscreen"
                            >
                              {isFullscreen ? (
                                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                                  <path d="M5 16h3v3h2v-5H5v2zm3-8H5v2h5V5H8v3zm6 11h2v-3h3v-2h-5v5zm2-11V5h-2v5h5V8h-3z" />
                                </svg>
                              ) : (
                                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                                  <path d="M7 14H5v5h5v-2H7v-3zm-2-4h2V7h3V5H5v5zm12 7h-3v2h5v-5h-2v3zM14 5v2h3v3h2V5h-5z" />
                                </svg>
                              )}
                            </button>
                          </div>
                        </div>

                      </div>
                    </div>
                  </>
                )}

              </div>

              {/* Photo Sanctuary Grid */}
              <div className="space-y-2">
                <span className="block text-[9px] font-bold text-charcoal/40 uppercase tracking-widest font-alt">
                  Sanctuary Photo Gallery (Click to expand)
                </span>
                <div className="grid grid-cols-3 gap-3">
                  {galleryImages.map((imgUrl, idx) => (
                    <div 
                      key={idx} 
                      onClick={() => {
                        setLightboxIndex(idx);
                        setShowLightbox(true);
                      }}
                      className="relative aspect-square rounded-2xl overflow-hidden cursor-pointer border border-charcoal/4 group shadow-sm bg-cream"
                    >
                      <img 
                        src={resolveImage(imgUrl)} 
                        alt={`Sanctuary visual ${idx + 1}`} 
                        className="w-full h-full object-cover transition-transform duration-1200 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/20 transition-colors duration-300 flex items-center justify-center">
                        <span className="text-white text-[10px] font-bold uppercase tracking-wider opacity-0 group-hover:opacity-100 transition duration-300 bg-black/45 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10 scale-95 group-hover:scale-100 transform">
                          view
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Interactive Timeline Map */}
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-100px' }}
              variants={fadeUp}
              className="bg-white rounded-4xl border border-charcoal/5 p-6 sm:p-8 shadow-[0_4px_24px_rgba(0,0,0,0.01)]"
            >
              <div className="flex items-center justify-between gap-4 mb-6 flex-wrap">
                <h3 className="font-heading text-xl font-bold text-charcoal flex items-center gap-2">
                  Day-by-Day Spiritual Map
                </h3>
                <button 
                  onClick={toggleAllDays}
                  className="text-primary hover:text-accent text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
                >
                  {allExpanded ? 'Collapse All' : 'Expand All'}
                </button>
              </div>

              {/* Timeline Items */}
              <div className="relative border-l border-primary/10 ml-2.5 pl-5 sm:pl-8 space-y-6 pb-2">
                {pkg.itinerary.map((it) => {
                  const isExpanded = !!expandedDays[it.day];
                  return (
                    <div key={it.day} className="relative group">
                      {/* Chronological bullet circle indicator */}
                      <button
                        onClick={() => toggleDay(it.day)}
                        className={`absolute -left-[32px] sm:-left-[44px] top-1.5 w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold border-2 transition-all duration-200 z-10 cursor-pointer shadow-sm ${
                          isExpanded 
                            ? 'bg-accent text-white border-accent scale-110 shadow-accent/20' 
                            : 'bg-white text-charcoal border-charcoal/10 hover:border-accent hover:text-accent'
                        }`}
                      >
                        {it.day}
                      </button>

                      <div 
                        onClick={() => toggleDay(it.day)}
                        className={`border rounded-2xl p-3 sm:p-4 transition-all duration-300 cursor-pointer select-none ${
                          isExpanded 
                            ? 'bg-cream/60 border-l-4 border-l-accent border-y-charcoal/10 border-r-charcoal/10 shadow-xs' 
                            : 'bg-cream/35 border-charcoal/1 hover:bg-cream/55 hover:shadow-xs'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 sm:gap-4">
                          <h4 className="font-heading text-sm sm:text-lg font-bold text-charcoal transition-colors duration-200 wrap-break-word flex-1 min-w-0">
                            Day {it.day}: {it.title}
                          </h4>
                          <svg 
                            className={`w-3.5 h-3.5 text-charcoal/30 transition-transform duration-200 ${isExpanded ? 'rotate-180 text-accent' : ''}`}
                            fill="none" 
                            stroke="currentColor" 
                            viewBox="0 0 24 24"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
                          </svg>
                        </div>
                        
                        <AnimatePresence initial={false}>
                          {isExpanded && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ 
                                height: 'auto', 
                                opacity: 1, 
                                transition: { 
                                  height: { duration: 0.009, ease: 'easeOut' },
                                  opacity: { duration: 0.09, ease: 'linear' }
                                }
                              }}
                              exit={{ 
                                height: 0, 
                                opacity: 0, 
                                transition: { 
                                  height: { duration: 0.009, ease: 'easeIn' },
                                  opacity: { duration: 0.09, ease: 'linear' }
                                } 
                              }}
                              className="overflow-hidden"
                            >
                              <p className="text-charcoal-light text-xs sm:text-sm leading-relaxed mt-3 pt-3 border-t border-charcoal/5 select-text">
                                {it.desc}
                              </p>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>

            {/* Inclusions & Exclusions */}
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-100px' }}
              variants={fadeUp}
              className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start"
            >
              {/* Inclusions Card */}
              <div className="bg-white rounded-4xl border border-charcoal/5 p-7 shadow-sm transition-all duration-300 hover:shadow-md">
                <h4 className="font-bold text-xs uppercase text-sage tracking-wider mb-5 flex items-center gap-2.5 font-alt">
                  <div className="w-6 h-6 rounded-full bg-sage/10 flex items-center justify-center text-sage">
                    <HiCheck className="text-xs" />
                  </div>
                  <span>What's Included</span>
                </h4>
                <ul className="space-y-3.5">
                  {pkg.inclusions.map((inc, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-charcoal-light font-semibold leading-snug">
                      <div className="w-5 h-5 rounded-full bg-sage/10 flex items-center justify-center text-sage text-xs shrink-0 mt-0.5">
                        <HiCheck />
                      </div>
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Exclusions Card */}
              {exclusionsData.length > 0 && (
                <div className="bg-white rounded-4xl border border-charcoal/5 p-7 shadow-sm transition-all duration-300 hover:shadow-md">
                  <h4 className="font-bold text-xs uppercase text-accent tracking-wider mb-5 flex items-center gap-2.5 font-alt">
                    <div className="w-6 h-6 rounded-full bg-accent/10 flex items-center justify-center text-accent">
                      <HiX className="text-[10px]" />
                    </div>
                    <span>Journey Exclusions</span>
                  </h4>
                  <ul className="space-y-3.5">
                    {exclusionsData.map((exc, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-charcoal-light font-semibold leading-snug">
                        <div className="w-5 h-5 rounded-full bg-accent/10 flex items-center justify-center text-accent shrink-0 mt-0.5">
                          <HiX className="text-[9px]" />
                        </div>
                        <span>{exc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </motion.div>

          </section>

          {/* RIGHT AREA: STICKY CHECKOUT BOOKING CARD */}
          <section className="lg:col-span-5 lg:sticky lg:top-24 lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto lg:pr-1 lg:scrollbar-thin">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-white border border-charcoal/5 rounded-3xl p-5 sm:p-6 shadow-[0_20px_50px_rgba(15,76,92,0.04)]"
            >
              <div className="border-b border-charcoal/5 pb-3 mb-4 text-center lg:text-left">
                <span className="block text-charcoal/40 text-[9px] font-bold uppercase tracking-widest font-alt mb-1">
                  ALL-INCLUSIVE FARE
                </span>
                <div className="flex items-baseline justify-center lg:justify-start gap-1">
                  <span className="text-accent font-alt font-bold text-2xl leading-none">
                    ₹{pkg.price.toLocaleString()}
                  </span>
                  <span className="text-xs text-charcoal/40 font-bold">/ Person</span>
                </div>
              </div>

              <h4 className="font-heading text-base font-bold text-charcoal mb-3">Secure Your Slot</h4>

              <form onSubmit={handleStartBooking} className="space-y-3">
                {/* Seeker Name */}
                <div>
                  <label className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-charcoal mb-1">
                    <HiOutlineUser className="text-charcoal/30 text-xs" /> Full Name *
                  </label>
                  <input
                    type="text"
                    placeholder="Enter your name"
                    value={bookingForm.name}
                    maxLength={120}
                    onChange={(e) => setBookingForm(prev => ({ ...prev, name: e.target.value.replace(/[^a-zA-Z\s]/g, '') }))}
                    className={`w-full bg-cream/20 hover:bg-cream/45 border rounded-xl px-4 py-2.5 text-xs focus:ring-1 focus:ring-accent focus:border-accent outline-none font-semibold transition-all duration-300 ${
                      formErrors.name ? 'border-accent ring-1 ring-accent bg-accent/5' : 'border-charcoal/10'
                    }`}
                  />
                  {formErrors.name && (
                    <span className="block text-[10px] font-bold text-accent mt-1">{formErrors.name}</span>
                  )}
                </div>

                {/* Seeker Email */}
                <div>
                  <label className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-charcoal  mb-1">
                    <HiOutlineMail className="text-charcoal/30 text-xs" /> Email Address *
                  </label>
                  <input
                    type="email"
                    placeholder="Enter your email"
                    value={bookingForm.email}
                    maxLength={254}
                    onChange={(e) => setBookingForm(prev => ({ ...prev, email: e.target.value.replace(/\s/g, '') }))}
                    className={`w-full bg-cream/20 hover:bg-cream/45 border rounded-xl px-4 py-2.5 text-xs focus:ring-1 focus:ring-accent focus:border-accent outline-none font-semibold transition-all duration-300 ${
                      formErrors.email ? 'border-accent ring-1 ring-accent bg-accent/5' : 'border-charcoal/10'
                    }`}
                  />
                  {formErrors.email && (
                    <span className="block text-[10px] font-bold text-accent mt-1">{formErrors.email}</span>
                  )}
                </div>

                {/* Seeker Phone */}
                <div>
                  <label className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-charcoal mb-1">
                    <HiOutlinePhone className="text-charcoal/30 text-xs" /> Phone Number *
                  </label>
                  <input
                    type="tel"
                    placeholder="Enter your phone number"
                    value={bookingForm.phone}
                    maxLength={15}
                    onChange={(e) => setBookingForm(prev => ({ ...prev, phone: e.target.value.replace(/[^\d+]/g, '') }))}
                    className={`w-full bg-cream/20 hover:bg-cream/45 border rounded-xl px-4 py-2.5 text-xs focus:ring-1 focus:ring-accent focus:border-accent outline-none font-semibold transition-all duration-300 ${
                      formErrors.phone ? 'border-accent ring-1 ring-accent bg-accent/5' : 'border-charcoal/10'
                    }`}
                  />
                  {formErrors.phone && (
                    <span className="block text-[10px] font-bold text-accent mt-1">{formErrors.phone}</span>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {/* Seeker Preferred Date */}
                  <div>
                    <label className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-charcoal mb-1">
                      <HiOutlineCalendar className="text-charcoal/30 text-xs" /> Start Date *
                    </label>
                    <input
                      type="date"
                      min={new Date().toISOString().split('T')[0]}
                      value={bookingForm.date}
                      onChange={(e) => setBookingForm(prev => ({ ...prev, date: e.target.value }))}
                      className={`w-full bg-cream/20 hover:bg-cream/45 border rounded-xl px-3 py-2 text-[11px] focus:ring-1 focus:ring-accent focus:border-accent outline-none font-semibold text-charcoal transition-all duration-300 ${
                        formErrors.date ? 'border-accent ring-1 ring-accent bg-accent/5' : 'border-charcoal/10'
                      }`}
                    />
                    {formErrors.date && (
                      <span className="block text-[10px] font-bold text-accent mt-1">{formErrors.date}</span>
                    )}
                  </div>

                  {/* Seeker Count Custom Dropdown */}
                  <div className="relative" ref={guestsDropdownRef}>
                    {isCustomGuests ? (
                      <div>
                        <label className="block text-[10px] font-bold uppercase tracking-wider text-charcoal mb-1">
                          Persons
                        </label>
                        <div className="flex gap-2 items-center">
                          <input
                            type="number"
                            min="1"
                            max="100"
                            placeholder="Count"
                            value={bookingForm.guests}
                            onChange={(e) => {
                              let val = parseInt(e.target.value);
                              if (isNaN(val)) val = '';
                              setBookingForm(prev => ({ ...prev, guests: val }));
                            }}
                            onBlur={(e) => {
                              let val = parseInt(e.target.value);
                              if (isNaN(val) || val < 1) val = 1;
                              if (val > 100) val = 100;
                              setBookingForm(prev => ({ ...prev, guests: val }));
                            }}
                            className="w-full bg-cream/35 hover:bg-cream/45 border border-charcoal/10 rounded-xl px-3 py-1.5 text-xs outline-none font-semibold text-charcoal focus:ring-1 focus:ring-accent focus:border-accent transition-all duration-200 h-[34px] [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                          />
                          <button
                            type="button"
                            onClick={() => {
                              setIsCustomGuests(false);
                              setBookingForm(prev => ({ ...prev, guests: 1 }));
                            }}
                            className="text-[10px] font-bold text-accent hover:text-accent-dark uppercase tracking-wider shrink-0 transition-colors cursor-pointer"
                            title="Choose from list"
                          >
                            Use List
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div>
                        <label className="block text-[10px] font-bold uppercase tracking-wider text-charcoal mb-1">
                          Persons
                        </label>
                        <button
                          type="button"
                          onClick={() => setIsGuestsDropdownOpen(!isGuestsDropdownOpen)}
                          className="w-full bg-cream/35 hover:bg-cream/45 border border-charcoal rounded-xl px-3 py-2 text-xs outline-none font-semibold text-charcoal flex items-center justify-between transition-all duration-200 cursor-pointer h-[34px]"
                        >
                          <span>
                            {bookingForm.guests} {bookingForm.guests === 1 ? 'Person' : 'Persons'}
                          </span>
                          <svg 
                            className={`w-3.5 h-3.5 text-charcoal/40 transition-transform duration-200 ${isGuestsDropdownOpen ? 'rotate-180' : ''}`}
                            fill="none" 
                            stroke="currentColor" 
                            viewBox="0 0 24 24"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
                          </svg>
                        </button>

                        <AnimatePresence>
                          {isGuestsDropdownOpen && (
                            <motion.div
                              initial={{ opacity: 0, y: 8, scale: 0.95 }}
                              animate={{ opacity: 1, y: 0, scale: 1 }}
                              exit={{ opacity: 0, y: 8, scale: 0.95 }}
                              transition={{ duration: 0.15, ease: 'easeOut' }}
                              className="absolute right-0 left-0 mt-1.5 bg-white border border-charcoal/10 rounded-2xl shadow-xl z-30 max-h-56 overflow-y-auto overflow-x-hidden pr-0.5 scrollbar-thin py-1.5"
                            >
                              {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => {
                                const isSelected = bookingForm.guests === n;
                                return (
                                  <button
                                    key={n}
                                    type="button"
                                    onClick={() => {
                                      setBookingForm(prev => ({ ...prev, guests: n }));
                                      setIsGuestsDropdownOpen(false);
                                    }}
                                    className={`w-full text-left px-4 py-2 text-xs font-semibold flex items-center justify-between transition-all duration-150 cursor-pointer ${
                                      isSelected 
                                        ? 'bg-primary/5 text-primary' 
                                        : 'text-charcoal hover:bg-cream/45 hover:text-primary'
                                    }`}
                                  >
                                    <span>{n} {n === 1 ? 'Person' : 'Persons'}</span>
                                    {isSelected && (
                                      <svg className="w-3.5 h-3.5 text-primary shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                                      </svg>
                                    )}
                                  </button>
                                );
                              })}
                              <button
                                type="button"
                                onClick={() => {
                                  setIsCustomGuests(true);
                                  setIsGuestsDropdownOpen(false);
                                  setBookingForm(prev => ({ ...prev, guests: 9 }));
                                }}
                                className="w-full text-left px-4 py-2 text-xs font-semibold text-accent hover:bg-primary/5 hover:text-accent-dark transition-all duration-150 cursor-pointer border-t border-charcoal/5 flex items-center justify-between"
                              >
                                <span>Custom Persons...</span>
                                <span className="text-[10px] opacity-60 font-normal">1 to 100</span>
                              </button>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    )}
                  </div>
                </div>

                {/* Dynamic Price Calculation */}
                <div className="bg-cream/45 rounded-2xl p-3.5 border border-charcoal/10 mt-4 space-y-1.5">
                  <div className="flex justify-between text-xs font-bold text-charcoal">
                    <span>Retreat Seat Price</span>
                    <span>₹{pkg.price.toLocaleString()} x {bookingForm.guests}</span>
                  </div>
                  <div className="flex justify-between text-xs font-bold text-charcoal">
                    <span>Luxury Local Taxes</span>
                    <span className="text-sage">INCLUDED</span>
                  </div>
                  <div className="border-t border-charcoal/5 pt-2 flex justify-between items-baseline mt-2">
                    <span className="text-xs font-bold text-charcoal">Subtotal Amount</span>
                    <span className="text-primary font-alt font-bold text-xl">₹{totalAmount.toLocaleString()}</span>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-primary hover:bg-primary-light text-white font-bold text-xs uppercase tracking-widest py-3.5 rounded-xl shadow-lg hover:shadow-[0_4px_16px_rgba(15,76,92,0.2)] transition-all duration-300 flex items-center justify-center gap-2 mt-4 cursor-pointer"
                >
                  <HiLockClosed className="text-sm" /> Secure Book Seat
                </button>
              </form>
            </motion.div>
          </section>

        </div>
      </main>

      {/* --- MOCK CREDIT CARD PAYMENT GATEWAY OVERLAY --- */}
      <AnimatePresence>
        {showPaymentGateway && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 overflow-y-auto bg-charcoal/70 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.95, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 30 }}
              transition={smooth}
              className="bg-white max-w-lg w-full rounded-[2.5rem] overflow-hidden shadow-2xl border border-charcoal/5 relative p-6 sm:p-8 flex flex-col items-center"
            >
              {/* Close Gateway */}
              <button
                onClick={() => {
                  if (!isProcessingPayment) setShowPaymentGateway(false);
                }}
                disabled={isProcessingPayment}
                className="absolute top-4 right-4 bg-charcoal/5 hover:bg-charcoal/10 text-charcoal p-2.5 rounded-full transition-colors cursor-pointer"
              >
                <HiX className="text-lg" />
              </button>

              <div className="text-center w-full mb-6">
                <div className="flex items-center justify-center gap-1.5 mb-1.5">
                  <GiLotus className="text-primary text-xl" />
                  <span className="font-heading font-bold text-lg text-charcoal">Namaste Checkout</span>
                </div>
                <p className="text-[10px] font-bold text-charcoal/40 uppercase tracking-wider">
                  Real-time Secure Mock Payment Gateway
                </p>
              </div>

              {/* CARD FLIPPING CONTAINER */}
              <div className="w-full max-w-[340px] aspect-[1.586/1] perspective-1000 mb-8 select-none">
                <div 
                  className={`w-full h-full relative transition-transform duration-700 transform-style-3d ${
                    cardFocusedField === 'cvv' ? 'rotate-y-180' : ''
                  }`}
                >
                  {/* FRONT SIDE CARD VIEW */}
                  <div className="absolute inset-0 w-full h-full rounded-2xl bg-linear-to-br from-[#103a45] via-primary to-[#185e6d] p-5 text-white flex flex-col justify-between shadow-xl backface-hidden z-10 border border-white/15 overflow-hidden">
                    {/* Glowing background gold accent orb */}
                    <div className="absolute -right-16 -top-16 w-36 h-36 bg-accent/25 rounded-full blur-2xl pointer-events-none animate-breathe" />
                    
                    <div className="flex items-center justify-between z-10">
                      {/* Chip icon with beautiful premium gold-metallic details */}
                      <div className="w-10 h-8 rounded bg-linear-to-tr from-amber-200 via-yellow-400 to-amber-500 border border-amber-200/50 flex items-center justify-center relative overflow-hidden shadow-[inset_0_1px_3px_rgba(255,255,255,0.4)]">
                        <div className="absolute left-1/3 top-0 bottom-0 w-px bg-black/15" />
                        <div className="absolute right-1/3 top-0 bottom-0 w-px bg-black/15" />
                        <div className="absolute top-1/2 left-0 right-0 h-px bg-black/15" />
                      </div>
                      {/* Card network badge */}
                      {cardType === 'visa' && (
                        <span className="font-sans italic font-black text-2xl tracking-tighter text-amber-200 drop-shadow-sm">VISA</span>
                      )}
                      {cardType === 'mastercard' && (
                        <div className="flex items-center -space-x-2">
                          <div className="w-6 h-6 rounded-full bg-red-500" />
                          <div className="w-6 h-6 rounded-full bg-yellow-500 opacity-80" />
                        </div>
                      )}
                      {cardType === 'generic' && (
                        <span className="font-alt font-black tracking-widest text-xs uppercase opacity-40">CARD</span>
                      )}
                    </div>

                    {/* Card number display */}
                    <div className="font-alt font-bold tracking-[0.18em] text-base sm:text-lg text-center my-3 transition-all duration-300 text-amber-100 drop-shadow-sm z-10">
                      {cardDetails.number || '•••• •••• •••• ••••'}
                    </div>

                    <div className="flex justify-between items-end z-10">
                      <div className="min-w-0 pr-4">
                        <span className="block text-[8px] uppercase tracking-wider text-white/50 font-bold mb-0.5">Cardholder</span>
                        <span className="block text-xs font-semibold font-alt truncate uppercase tracking-wider text-white">
                          {cardDetails.name || 'YOUR FULL NAME'}
                        </span>
                      </div>
                      <div className="shrink-0 text-right">
                        <span className="block text-[8px] uppercase tracking-wider text-white/50 font-bold mb-0.5">Expires</span>
                        <span className="block text-xs font-semibold font-alt tracking-wider text-white">
                          {cardDetails.expiry || 'MM/YY'}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* BACK SIDE CARD VIEW (CVV FOCUS) */}
                  <div className="absolute inset-0 w-full h-full rounded-2xl bg-linear-to-br from-[#103a45] via-primary to-[#185e6d] text-white flex flex-col justify-between shadow-xl backface-hidden rotate-y-180 border border-white/15 overflow-hidden">
                    <div className="absolute -left-16 -bottom-16 w-36 h-36 bg-accent/25 rounded-full blur-2xl pointer-events-none" />
                    <div className="h-4" />
                    {/* Magnetic strip */}
                    <div className="w-full h-10 bg-charcoal-light/95 shadow-inner" />
                    
                    <div className="px-5 py-2 z-10">
                      <div className="flex justify-end items-center gap-2">
                        <span className="text-[7px] uppercase tracking-wider text-white/50 font-bold">Sec Code</span>
                        {/* CVV strip box */}
                        <div className="bg-white text-charcoal font-alt font-black text-xs tracking-widest italic rounded px-2.5 py-1 shadow-inner min-w-[50px] text-center">
                          {cardDetails.cvv || '•••'}
                        </div>
                      </div>
                    </div>
                    {/* Concierge stamp signature */}
                    <div className="px-5 pb-4 flex justify-between items-center text-[7px] font-bold font-alt text-white/50 tracking-wider z-10">
                      <span>NAMASTE RETREATS PRESTIGE</span>
                      <span className="text-accent-light">YT-PRESTIGE</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* CARD DETAILS FORM */}
              <form onSubmit={handleCompletePayment} className="w-full space-y-4">
                
                {cardErrors.generic && (
                  <div className="w-full bg-red-50 border border-red-100 text-accent font-bold text-[10px] rounded-xl px-4 py-2.5 uppercase tracking-wider mb-2">
                    {cardErrors.generic}
                  </div>
                )}
                
                {/* Credit Card Number */}
                <div>
                  <label className="block text-[9px] font-bold uppercase tracking-wider text-charcoal/40 mb-1">
                    Card Number
                  </label>
                  <input
                    type="text"
                    required
                    disabled={isProcessingPayment}
                    placeholder="4111 2222 3333 4444"
                    value={cardDetails.number}
                    onChange={handleCardNumberChange}
                    onFocus={() => setCardFocusedField('number')}
                    className={`w-full bg-cream/35 border rounded-xl px-4 py-2.5 text-xs focus:ring-1 focus:ring-accent focus:border-accent outline-none font-semibold ${
                      cardErrors.number ? 'border-accent ring-1 ring-accent' : 'border-charcoal/10'
                    }`}
                  />
                  {cardErrors.number && (
                    <span className="block text-[9px] font-bold text-accent mt-0.5">{cardErrors.number}</span>
                  )}
                </div>

                {/* Cardholder name */}
                <div>
                  <label className="block text-[9px] font-bold uppercase tracking-wider text-charcoal/40 mb-1">
                    Cardholder Name
                  </label>
                  <input
                    type="text"
                    required
                    disabled={isProcessingPayment}
                    placeholder="e.g. ANJALI SHARMA"
                    value={cardDetails.name}
                    onChange={(e) => setCardDetails(prev => ({ ...prev, name: e.target.value }))}
                    onFocus={() => setCardFocusedField('name')}
                    className={`w-full bg-cream/35 border rounded-xl px-4 py-2.5 text-xs focus:ring-1 focus:ring-accent focus:border-accent outline-none font-semibold ${
                      cardErrors.name ? 'border-accent ring-1 ring-accent' : 'border-charcoal/10'
                    }`}
                  />
                  {cardErrors.name && (
                    <span className="block text-[9px] font-bold text-accent mt-0.5">{cardErrors.name}</span>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {/* Expiry MM/YY */}
                  <div>
                    <label className="block text-[9px] font-bold uppercase tracking-wider text-charcoal/40 mb-1">
                      Expiry Date
                    </label>
                    <input
                      type="text"
                      required
                      disabled={isProcessingPayment}
                      placeholder="MM/YY"
                      value={cardDetails.expiry}
                      onChange={handleExpiryChange}
                      onFocus={() => setCardFocusedField('expiry')}
                      className={`w-full bg-cream/35 border rounded-xl px-4 py-2.5 text-xs focus:ring-1 focus:ring-accent focus:border-accent outline-none font-semibold ${
                        cardErrors.expiry ? 'border-accent ring-1 ring-accent' : 'border-charcoal/10'
                      }`}
                    />
                    {cardErrors.expiry && (
                      <span className="block text-[9px] font-bold text-accent mt-0.5">{cardErrors.expiry}</span>
                    )}
                  </div>

                  {/* CVV */}
                  <div>
                    <label className="block text-[9px] font-bold uppercase tracking-wider text-charcoal/40 mb-1">
                      CVV Code
                    </label>
                    <input
                      type="password"
                      required
                      disabled={isProcessingPayment}
                      placeholder="123"
                      value={cardDetails.cvv}
                      onChange={handleCvvChange}
                      onFocus={() => setCardFocusedField('cvv')}
                      onBlur={() => setCardFocusedField('')}
                      className={`w-full bg-cream/35 border rounded-xl px-4 py-2.5 text-xs focus:ring-1 focus:ring-accent focus:border-accent outline-none font-semibold ${
                        cardErrors.cvv ? 'border-accent ring-1 ring-accent' : 'border-charcoal/10'
                      }`}
                    />
                    {cardErrors.cvv && (
                      <span className="block text-[9px] font-bold text-accent mt-0.5">{cardErrors.cvv}</span>
                    )}
                  </div>
                </div>

                <div className="border-t border-charcoal/5 pt-4 mt-6">
                  <div className="flex justify-between items-center text-xs font-bold text-charcoal mb-4">
                    <span>Total Amount Charged</span>
                    <span className="text-accent text-sm font-alt">₹{totalAmount.toLocaleString()}</span>
                  </div>

                  {/* BANK PROCESSING LOADER OR STANDARD SUBMIT BUTTON */}
                  {isProcessingPayment ? (
                    <div className="w-full space-y-3.5 py-2">
                      <div className="flex items-center justify-between text-[10px] font-bold uppercase text-primary tracking-widest">
                        <span className="flex items-center gap-1.5">
                          <GiLotus className="animate-spin text-sm" /> Securely communicating with bank...
                        </span>
                        <span>{paymentProgress}%</span>
                      </div>
                      {/* Custom premium processing progress bar */}
                      <div className="w-full h-1.5 bg-cream rounded-full overflow-hidden border border-charcoal/4 shadow-inner">
                        <motion.div 
                          className="h-full bg-linear-to-r from-primary to-accent"
                          initial={{ width: 0 }}
                          animate={{ width: `${paymentProgress}%` }}
                          transition={{ duration: 0.3 }}
                        />
                      </div>
                    </div>
                  ) : (
                    <button
                      type="submit"
                      className="w-full bg-accent hover:bg-accent-dark text-white font-bold text-xs uppercase tracking-widest py-4 rounded-xl shadow-md hover:shadow-lg transition-all cursor-pointer"
                    >
                      Authenticate & Pay ₹{totalAmount.toLocaleString()}
                    </button>
                  )}
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* --- CONFETTI INSPIRED SUCCESS PURCHASE POPUP OVERLAY --- */}
      <AnimatePresence>
        {showSuccessPopup && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 overflow-y-auto bg-charcoal/75 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.95, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 30 }}
              transition={smooth}
              className="bg-white max-w-xl w-full rounded-[3rem] overflow-hidden shadow-2xl border border-charcoal/5 relative p-6 sm:p-10 flex flex-col items-center"
            >
              {/* Confetti lotus anim */}
              <div className="w-20 h-20 rounded-full bg-sage/10 text-sage flex items-center justify-center text-4xl mb-6 shadow-inner animate-breathe">
                <GiLotus className="animate-float" />
              </div>

              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-charcoal text-center mb-3">
                Retreat Booking Secured!
              </h2>
              <span className="text-sage text-xs font-bold uppercase tracking-widest mb-6 block font-alt">
                Namaste, Your Soul Journey Is Active
              </span>

              {/* RECEIPT BOX WIDGET */}
              <div id="receipt-card" className="w-full bg-cream/45 border border-charcoal/4 rounded-3xl p-5 sm:p-6 mb-8 shadow-sm space-y-4">
                <div className="flex items-center justify-between border-b border-charcoal/5 pb-3">
                  <div>
                    <span className="block text-[8px] font-bold text-charcoal/45 uppercase tracking-wider">Transaction Id</span>
                    <span className="text-xs font-bold font-alt text-charcoal tracking-wide">{transactionId}</span>
                  </div>
                  <div className="text-right">
                    <span className="block text-[8px] font-bold text-charcoal/45 uppercase tracking-wider">Status</span>
                    <span className="text-[9px] font-bold bg-sage/15 text-sage px-2 py-0.5 rounded uppercase tracking-wider">SUCCESSFUL</span>
                  </div>
                </div>

                <div className="space-y-2 text-xs">
                  <div className="flex justify-between font-semibold text-charcoal/50">
                    <span>Retreat Name:</span>
                    <span className="text-charcoal font-bold text-right max-w-[200px] truncate">{pkg.title}</span>
                  </div>
                  <div className="flex justify-between font-semibold text-charcoal/50">
                    <span>Primary Traveler:</span>
                    <span className="text-charcoal font-bold truncate uppercase">{bookingForm.name}</span>
                  </div>
                  <div className="flex justify-between font-semibold text-charcoal/50">
                    <span>Email & Phone:</span>
                    <span className="text-charcoal font-bold text-right truncate">
                      {bookingForm.email} | {bookingForm.phone}
                    </span>
                  </div>
                  <div className="flex justify-between font-semibold text-charcoal/50">
                    <span>Check-in Date:</span>
                    <span className="text-charcoal font-bold">{bookingForm.date}</span>
                  </div>
                  <div className="flex justify-between font-semibold text-charcoal/50">
                    <span>Traveler Count:</span>
                    <span className="text-charcoal font-bold">{bookingForm.guests} {bookingForm.guests === 1 ? 'Person' : 'Persons'}</span>
                  </div>
                  <div className="border-t border-charcoal/5 pt-3 flex justify-between items-baseline mt-3">
                    <span className="text-charcoal font-bold">Total Fare Charged:</span>
                    <span className="text-primary font-alt font-black text-xl">₹{totalAmount.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              {/* ACTION CTAs */}
              <div className="flex flex-col sm:flex-row gap-3 w-full justify-center">
                <button
                  onClick={() => {
                    window.print();
                  }}
                  className="bg-cream hover:bg-charcoal/5 border border-charcoal/10 text-charcoal font-bold text-xs uppercase tracking-widest px-6 py-4 rounded-xl shadow-sm transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <HiPrinter className="text-sm" /> Print Invoice
                </button>
                <button
                  onClick={() => {
                    setShowSuccessPopup(false);
                    navigate('/packages');
                  }}
                  className="bg-primary hover:bg-primary-light text-white font-bold text-xs uppercase tracking-widest px-8 py-4 rounded-xl shadow-md transition-all cursor-pointer"
                >
                  Return to Stays
                </button>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* --- FULL SCREEN PHOTO LIGHTBOX OVERLAY --- */}
      <AnimatePresence>
        {showLightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-charcoal/95 backdrop-blur-md flex items-center justify-center p-4 select-none"
            onClick={() => setShowLightbox(false)}
          >
            {/* Close Lightbox */}
            <button
              onClick={() => setShowLightbox(false)}
              className="absolute top-6 right-6 bg-white/10 hover:bg-white/20 text-white p-3 rounded-full transition-all cursor-pointer border border-white/10"
            >
              <HiX className="text-xl" />
            </button>

            {/* Left Nav Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIndex((prev) => (prev === 0 ? galleryImages.length - 1 : prev - 1));
              }}
              className="absolute left-4 sm:left-8 bg-white/10 hover:bg-white/20 text-white p-3.5 rounded-full transition-all cursor-pointer border border-white/10"
            >
              <span className="text-xl font-bold font-alt">←</span>
            </button>

            {/* Lightbox Image Viewport */}
            <motion.div
              key={lightboxIndex}
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="max-w-4xl max-h-[75vh] w-full flex flex-col items-center gap-4"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={resolveImage(galleryImages[lightboxIndex])}
                alt={`Sanctuary Visual zoom ${lightboxIndex + 1}`}
                className="max-w-full max-h-[70vh] rounded-3xl object-contain shadow-2xl border border-white/10"
              />
              <span className="text-white/60 text-xs font-bold font-alt tracking-widest uppercase">
                Sanctuary View {lightboxIndex + 1} of {galleryImages.length}
              </span>
            </motion.div>

            {/* Right Nav Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIndex((prev) => (prev === galleryImages.length - 1 ? 0 : prev + 1));
              }}
              className="absolute right-4 sm:right-8 bg-white/10 hover:bg-white/20 text-white p-3.5 rounded-full transition-all cursor-pointer border border-white/10"
            >
              <span className="text-xl font-bold font-alt">→</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
