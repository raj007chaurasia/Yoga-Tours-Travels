import { createContext, useContext, useState, useEffect } from 'react';
import { API_BASE_URL, API_ORIGIN } from '../config/api';

// Default Packages Import
import { packagesData as defaultPackages } from '../data/packagesData';

// Default Destination Images
import destBali from '../assets/dest-bali.png';
import destRishikesh from '../assets/dest-rishikesh.png';
import destSwiss from '../assets/dest-swiss.png';
import destKerala from '../assets/dest-kerala.png';
import destHimalayas from '../assets/dest-himalayas.png';

// Default Gallery Images
import beachImg from '../assets/gallery-beach.png';
import poolImg from '../assets/gallery-pool.png';
import interiorImg from '../assets/gallery-interior.png';
import spaImg from '../assets/gallery-spa.png';
import restaurantImg from '../assets/gallery-restaurant.png';
import lobbyImg from '../assets/gallery-lobby.png';
import roomOceanImg from '../assets/room-ocean.png';
import honeymoonImg from '../assets/offer-honeymoon.png';
import roomDeluxeImg from '../assets/room-deluxe.png';
import offerFamilyImg from '../assets/offer-family.png';

const AppContext = createContext();
const LOCAL_MEDIA_PREFIX = 'yt-media:';
const MEDIA_DB_NAME = 'yoga-tour-media';
const MEDIA_STORE_NAME = 'uploads';

const openMediaDatabase = () => new Promise((resolve, reject) => {
  const request = indexedDB.open(MEDIA_DB_NAME, 1);
  request.onupgradeneeded = () => {
    if (!request.result.objectStoreNames.contains(MEDIA_STORE_NAME)) {
      request.result.createObjectStore(MEDIA_STORE_NAME);
    }
  };
  request.onsuccess = () => resolve(request.result);
  request.onerror = () => reject(request.error);
});

const putMediaBlob = async (key, file) => {
  const db = await openMediaDatabase();
  await new Promise((resolve, reject) => {
    const transaction = db.transaction(MEDIA_STORE_NAME, 'readwrite');
    transaction.objectStore(MEDIA_STORE_NAME).put(file, key);
    transaction.oncomplete = resolve;
    transaction.onerror = () => reject(transaction.error);
  });
  db.close();
};

const getMediaBlob = async (key) => {
  const db = await openMediaDatabase();
  const blob = await new Promise((resolve, reject) => {
    const transaction = db.transaction(MEDIA_STORE_NAME, 'readonly');
    const request = transaction.objectStore(MEDIA_STORE_NAME).get(key);
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
  db.close();
  return blob;
};

export function AppProvider({ children }) {
  // --- 1. SEED DEFAULT DATA ---
  const initialDestinations = [
    {
      id: 1,
      img: 'destBali', // key or url
      name: 'Bali Yoga Retreat',
      location: 'Ubud, Bali',
      duration: '7 Days',
      price: '₹45,000',
      desc: 'Immerse yourself in Balinese spirituality with daily yoga, temple visits, rice terrace walks, and traditional healing ceremonies.',
      tag: 'Most Popular',
    },
    {
      id: 2,
      img: 'destRishikesh',
      name: 'Rishikesh Awakening',
      location: 'Rishikesh, India',
      duration: '10 Days',
      price: '₹28,000',
      desc: 'The yoga capital of the world — practice on the banks of the Ganges, explore ashrams, and find your spiritual center.',
      tag: 'Best Value',
    },
    {
      id: 3,
      img: 'destSwiss',
      name: 'Alpine Meditation',
      location: 'Swiss Alps',
      duration: '5 Days',
      price: '₹72,000',
      desc: 'Meditate among snow-capped peaks with crystal clear mountain air, guided hikes, and luxurious wellness spa sessions.',
      tag: 'Premium',
    },
  ];

  const initialGallery = [
    { id: 1, type: 'photo', src: 'beachImg', span: 'col-span-2 row-span-2', title: 'Sunrise Meditation', category: 'yoga' },
    { id: 2, type: 'video', src: 'https://assets.mixkit.co/videos/preview/mixkit-woman-practicing-yoga-on-a-beach-at-sunset-42171-large.mp4', poster: 'poolImg', span: '', title: 'Vinyasa Sunset Flow', category: 'yoga' },
    { id: 3, type: 'photo', src: 'spaImg', span: '', title: 'Therapy Sanctuary', category: 'wellness' },
    { id: 4, type: 'photo', src: 'interiorImg', span: 'col-span-2', title: 'Zen Living', category: 'spaces' },
    { id: 5, type: 'video', src: 'https://assets.mixkit.co/videos/preview/mixkit-woman-doing-yoga-in-nature-24430-large.mp4', poster: 'destHimalayas', span: 'row-span-2', title: 'Forest Salutation', category: 'yoga' },
    { id: 6, type: 'photo', src: 'roomOceanImg', span: '', title: 'Ocean Pavilion', category: 'spaces' },
    { id: 7, type: 'photo', src: 'destKerala', span: 'col-span-2', title: 'Backwater Retreat', category: 'destinations' },
    { id: 8, type: 'video', src: 'https://assets.mixkit.co/videos/preview/mixkit-meditating-by-the-sea-at-sunset-32943-large.mp4', poster: 'beachImg', span: '', title: 'Sea Mindwave Meditation', category: 'yoga' },
    { id: 9, type: 'photo', src: 'destHimalayas', span: 'col-span-2 row-span-2', title: 'Himalayan Sunrays', category: 'destinations' },
    { id: 10, type: 'photo', src: 'lobbyImg', span: '', title: 'Sylvan Dome Lounge', category: 'spaces' },
    { id: 11, type: 'video', src: 'https://assets.mixkit.co/videos/preview/mixkit-close-up-of-a-burning-incense-stick-33100-large.mp4', poster: 'interiorImg', span: 'row-span-2', title: 'Zen Incense Purification', category: 'wellness' },
    { id: 12, type: 'photo', src: 'honeymoonImg', span: '', title: 'Couples Alignment', category: 'wellness' },
    { id: 13, type: 'photo', src: 'restaurantImg', span: 'col-span-2', title: 'Organic sattva Garden', category: 'dining' },
    { id: 14, type: 'photo', src: 'roomDeluxeImg', span: '', title: 'Deluxe Forest Suite', category: 'spaces' },
    { id: 15, type: 'photo', src: 'offerFamilyImg', span: '', title: 'Family Retreat Play', category: 'destinations' },
    { id: 16, type: 'photo', src: 'https://images.unsplash.com/photo-1545205597-3d9d02c29597?auto=format&fit=crop&w=600&q=80', span: 'col-span-2', title: 'Lotus Mudra Pose', category: 'yoga' },
    { id: 17, type: 'photo', src: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=600&q=80', span: '', title: 'Calming Reiki Stones', category: 'wellness' },
    { id: 18, type: 'photo', src: 'https://images.unsplash.com/photo-1518241353330-0f7941c2d9b5?auto=format&fit=crop&w=600&q=80', span: '', title: 'Forest Sanctuary light', category: 'spaces' },
  ];

  const initialFooter = {
    brandName: 'YOGA TOURS',
    tagline: 'Transformative travel experiences that bring peace to your mind, balance to your body, and joy to your soul.',
    phone1: '+91-7738538548',
    phone2: '+91-8815075867',
    email: 'info@adryter.com',
    location: 'Second Floor, Sylco Sons Square, Near Rathod Patang, Roxy, Gwalior (M.P.), 474001',
    facebook: '#',
    instagram: '#',
    twitter: '#',
    youtube: '#',
    copyright: '© 2026 YOGA Tours & Travels. All rights reserved.'
  };

  const initialMessages = [
    {
      id: 1,
      name: 'Anjali Deshmukh',
      email: 'anjali.d@outlook.com',
      phone: '98765 43210',
      message: 'Hello team, I would like to book the Bali Yoga Retreat for a group of 4 people. Please share if custom activities like sound healing can be added, and what is the best seasonal date to book.',
      date: new Date(Date.now() - 3600000 * 2).toISOString(), // 2 hours ago
    },
    {
      id: 2,
      name: 'Rohan Malhotra',
      email: 'rohan.malhotra@gmail.com',
      phone: '99887 76655',
      message: 'Namaste! Interested in your 10 Days Rishikesh Awakening retreat. Do you assist with domestic flight connections from Delhi to Dehradun? Let me know.',
      date: new Date(Date.now() - 3600000 * 24).toISOString(), // 1 day ago
    }
  ];

  // --- 2. LOAD FROM LOCAL STORAGE OR SEED ---
  const [destinations, setDestinations] = useState(() => {
    const saved = localStorage.getItem('yt_destinations');
    return saved ? JSON.parse(saved) : initialDestinations;
  });
  const [destinationLoading, setDestinationLoading] = useState(false);
  const [destinationError, setDestinationError] = useState('');
  const [destinationPagination, setDestinationPagination] = useState({
    page: 1,
    limit: 9,
    total: initialDestinations.length,
    totalPages: 1,
  });

  const [packages, setPackages] = useState([]);
  const [packageLoading, setPackageLoading] = useState(false);
  const [packageError, setPackageError] = useState('');
  const [packagePagination, setPackagePagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 1,
  });
  const [packageCategories, setPackageCategories] = useState([]);
  const [packageCategoryLoading, setPackageCategoryLoading] = useState(false);

  const [sessionExpired, setSessionExpired] = useState(false);

  const secureFetch = async (url, options = {}) => {
    const response = await fetch(url, options);
    if (response.status === 401) {
      setSessionExpired(true);
      throw new Error('Your session has expired. Please log in again.');
    }
    return response;
  };

  const [gallery, setGallery] = useState(() => {
    const saved = localStorage.getItem('yt_gallery');
    return saved ? JSON.parse(saved) : initialGallery;
  });

  const [settings, setSettings] = useState({
    brandName: 'YOGA TOURS',
    tagline: 'Transformative travel experiences that bring peace to your mind, balance to your body, and joy to your soul.',
    email: 'info@adryter.com',
    phone1: '+91-7738538548',
    phone2: '+91-8815075867',
    location: 'Second Floor, Sylco Sons Square, Near Rathod Patang, Roxy, Gwalior (M.P.), 474001',
    facebook: '#',
    instagram: '#',
    twitter: '#',
    youtube: '#',
    copyright: '© 2026 YOGA Tours & Travels. All rights reserved.',
    logo: null
  });
  const [settingsLoading, setSettingsLoading] = useState(false);

  const [messages, setMessages] = useState([]);
  const [enquiryLoading, setEnquiryLoading] = useState(false);
  const [enquiryPagination, setEnquiryPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 1
  });
  const [mediaUrls, setMediaUrls] = useState({});
  const [bookings, setBookings] = useState([]);
  const [bookingLoading, setBookingLoading] = useState(false);
  const [bookingPagination, setBookingPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 1
  });
  const [bookingSummary, setBookingSummary] = useState({
    totalBookings: 0,
    totalGuests: 0,
    totalRevenue: 0
  });

  // --- 3. PERSIST CHANGES TO LOCAL STORAGE ---
  useEffect(() => {
    localStorage.setItem('yt_destinations', JSON.stringify(destinations));
  }, [destinations]);

  useEffect(() => {
    fetchDestinations({ page: 1, limit: 6 });
    fetchPackages({ page: 1, limit: 100 });
  }, []);

  useEffect(() => {
    localStorage.setItem('yt_gallery', JSON.stringify(gallery));
  }, [gallery]);

  const fetchSettings = async () => {
    setSettingsLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/settings`);
      const result = await response.json();
      if (response.ok) {
        setSettings(result.data);
        localStorage.setItem('yt_cached_settings', JSON.stringify(result.data));
      } else {
        const cached = localStorage.getItem('yt_cached_settings');
        if (cached) setSettings(JSON.parse(cached));
      }
    } catch (error) {
      console.error("Failed to fetch settings:", error.message);
      const cached = localStorage.getItem('yt_cached_settings');
      if (cached) setSettings(JSON.parse(cached));
    } finally {
      setSettingsLoading(false);
    }
  };

  useEffect(() => {
    fetchSettings();
  }, []);



  useEffect(() => {
    const mediaKeys = new Set();
    const addReference = (value) => {
      if (typeof value === 'string' && value.startsWith(LOCAL_MEDIA_PREFIX)) mediaKeys.add(value);
    };

    packages.forEach((pkg) => {
      addReference(pkg.img);
      addReference(pkg.videoUrl);
      (pkg.galleryImages || []).forEach(addReference);
    });

    const missingKeys = [...mediaKeys].filter((key) => !mediaUrls[key]);
    if (!missingKeys.length) return;

    let cancelled = false;
    Promise.all(missingKeys.map(async (key) => {
      const blob = await getMediaBlob(key);
      return blob ? [key, URL.createObjectURL(blob)] : null;
    })).then((items) => {
      if (!cancelled) {
        setMediaUrls((prev) => Object.fromEntries([
          ...Object.entries(prev),
          ...items.filter(Boolean)
        ]));
      }
    }).catch(() => {
      // Missing local files fall back to the existing placeholder rendering.
    });

    return () => {
      cancelled = true;
    };
  }, [packages, mediaUrls]);

  // --- 4. IMAGE RESOLUTION SYSTEM FOR ASSETS ---
  const resolveImage = (imgSrc) => {
    if (!imgSrc) return destBali;
    if (mediaUrls[imgSrc]) return mediaUrls[imgSrc];
    if (imgSrc.startsWith(LOCAL_MEDIA_PREFIX)) return destBali;
    if (imgSrc.startsWith('/uploads/')) return `${API_BASE_URL}${imgSrc}`;
    switch (imgSrc) {
      // Destinationsfallbacks
      case 'destBali': return destBali;
      case 'destRishikesh': return destRishikesh;
      case 'destSwiss': return destSwiss;
      case 'destKerala': return destKerala;
      case 'destHimalayas': return destHimalayas;
      // Galleryfallbacks
      case 'beachImg': return beachImg;
      case 'poolImg': return poolImg;
      case 'interiorImg': return interiorImg;
      case 'spaImg': return spaImg;
      case 'restaurantImg': return restaurantImg;
      case 'lobbyImg': return lobbyImg;
      case 'roomOceanImg': return roomOceanImg;
      case 'honeymoonImg': return honeymoonImg;
      case 'roomDeluxeImg': return roomDeluxeImg;
      case 'offerFamilyImg': return offerFamilyImg;
      default:
        return imgSrc; // Return as-is if it's an external URL link
    }
  };

  const resolveMedia = (mediaSrc) => {
    if (!mediaSrc) return '';
    if (mediaUrls[mediaSrc]) return mediaUrls[mediaSrc];
    if (mediaSrc.startsWith('/uploads/')) return `${API_BASE_URL}${mediaSrc}`;
    return mediaSrc;
  };

  const storeMediaFile = async (file) => {
    const key = `${LOCAL_MEDIA_PREFIX}${crypto.randomUUID()}`;
    await putMediaBlob(key, file);
    setMediaUrls((prev) => ({ ...prev, [key]: URL.createObjectURL(file) }));
    return key;
  };

  // --- 5. CRUD ACTION IMPLEMENTATIONS ---

  // Destinations CRUD
  const fetchDestinations = async ({ page = 1, limit = 9, search = '' } = {}) => {
    setDestinationLoading(true);
    setDestinationError('');

    try {
      const params = new URLSearchParams({
        page: String(page),
        limit: String(limit),
      });

      if (search.trim()) params.set('search', search.trim());

      const response = await fetch(`${API_BASE_URL}/destinations?${params.toString()}`);
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || 'Failed to load destinations');
      }

      setDestinations(result.data.items);
      setDestinationPagination(result.data.pagination);
      return result.data;
    } catch (error) {
      setDestinationError(error.message || 'Failed to load destinations');
      return {
        items: destinations,
        pagination: destinationPagination,
      };
    } finally {
      setDestinationLoading(false);
    }
  };

  const saveDestination = async ({ id = 0, name, location, desc, description, image }) => {
    const token = localStorage.getItem('yt_admin_token');
    const formData = new FormData();

    formData.append('id', String(id || 0));
    formData.append('name', name);
    formData.append('location', location);
    formData.append('description', description || desc);
    if (image) formData.append('image', image);

    const response = await secureFetch(`${API_BASE_URL}/destinations/save`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: formData,
    });
    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || 'Failed to save destination');
    }

    const savedDestination = result.data;
    setDestinations((prev) => {
      if (Number(id) === 0) return [savedDestination, ...prev];
      return prev.map((item) => item.id === savedDestination.id ? savedDestination : item);
    });

    return savedDestination;
  };

  const addDestination = (dest) => saveDestination({ ...dest, id: 0 });

  const updateDestination = (id, updatedDest) => saveDestination({ ...updatedDest, id });

  const deleteDestination = async (id) => {
    const token = localStorage.getItem('yt_admin_token');
    const response = await secureFetch(`${API_BASE_URL}/destinations/${id}`, {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || 'Failed to delete destination');
    }

    setDestinations(prev => prev.filter(d => d.id !== id));
  };

  // Packages CRUD
  const fetchPackages = async ({ page = 1, limit = 10, search = '', destinationId = '', categoryId = '' } = {}) => {
    setPackageLoading(true);
    setPackageError('');

    try {
      const params = new URLSearchParams({
        page: String(page),
        limit: String(limit),
      });

      if (search.trim()) params.set('search', search.trim());
      if (destinationId) params.set('destinationId', String(destinationId));
      if (categoryId) params.set('categoryId', String(categoryId));

      const response = await fetch(`${API_BASE_URL}/packages?${params.toString()}`);
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || 'Failed to load packages');
      }

      setPackages(result.data.items);
      setPackagePagination(result.data.pagination);
      return result.data;
    } catch (error) {
      setPackageError(error.message || 'Failed to load packages');
      return {
        items: packages,
        pagination: packagePagination,
      };
    } finally {
      setPackageLoading(false);
    }
  };

  const fetchPackage = async (id) => {
    setPackageLoading(true);
    setPackageError('');

    try {
      const response = await fetch(`${API_BASE_URL}/packages/${id}`);
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || 'Failed to load package');
      }

      setPackages((prev) => {
        const exists = prev.some((item) => Number(item.id) === Number(result.data.id));
        return exists
          ? prev.map((item) => Number(item.id) === Number(result.data.id) ? result.data : item)
          : [result.data, ...prev];
      });

      return result.data;
    } finally {
      setPackageLoading(false);
    }
  };

  const fetchPackageCategories = async () => {
    setPackageCategoryLoading(true);

    try {
      const response = await fetch(`${API_BASE_URL}/packages/categories`);
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || 'Failed to load categories');
      }

      setPackageCategories(result.data);
      return result.data;
    } finally {
      setPackageCategoryLoading(false);
    }
  };

  const savePackage = async (pkg) => {
    const token = localStorage.getItem('yt_admin_token');
    const formData = new FormData();

    formData.append('id', String(pkg.id || 0));
    formData.append('title', pkg.title);
    formData.append('destinationId', String(pkg.destinationId));
    formData.append('categoryId', String(pkg.categoryId));
    formData.append('pricePerPerson', String(pkg.pricePerPerson ?? pkg.price));
    formData.append('durationDays', String(pkg.durationDays ?? pkg.duration));
    formData.append('difficulty', pkg.difficulty || 'All Levels');
    formData.append('badge', '');
    formData.append('videoDesc', pkg.videoDesc || '');
    formData.append('description', pkg.description || pkg.desc);
    formData.append('highlights', JSON.stringify(pkg.highlights || []));
    formData.append('inclusions', JSON.stringify(pkg.inclusions || []));
    formData.append('exclusions', JSON.stringify(pkg.exclusions || []));
    formData.append('itinerary', JSON.stringify(pkg.itinerary || []));
    if (pkg.coverImage) formData.append('coverImage', pkg.coverImage);
    (pkg.galleryImageFiles || []).forEach((file) => formData.append('galleryImages', file));
    if (pkg.videoFile) formData.append('video', pkg.videoFile);

    const response = await secureFetch(`${API_BASE_URL}/packages/save`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: formData,
    });
    const result = await response.json();

    if (!response.ok) {
      if (result.errors && result.errors.length > 0) {
        const detailMsg = result.errors.map((e) => `${e.field}: ${e.message}`).join(', ');
        throw new Error(`Validation failed - ${detailMsg}`);
      }
      throw new Error(result.message || 'Failed to save package');
    }

    const savedPackage = result.data;
    setPackages((prev) => {
      if (Number(pkg.id || 0) === 0) return [savedPackage, ...prev];
      return prev.map((item) => item.id === savedPackage.id ? savedPackage : item);
    });

    return savedPackage;
  };

  const addPackage = (pkg) => savePackage({ ...pkg, id: 0 });

  const updatePackage = (id, updatedPkg) => savePackage({ ...updatedPkg, id });

  const deletePackage = async (id) => {
    const token = localStorage.getItem('yt_admin_token');
    const response = await secureFetch(`${API_BASE_URL}/packages/${id}`, {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || 'Failed to delete package');
    }

    setPackages(prev => prev.filter(p => p.id !== id));
  };

  const createPackageCategory = async (name) => {
    const token = localStorage.getItem('yt_admin_token');
    const response = await secureFetch(`${API_BASE_URL}/packages/categories`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ name }),
    });
    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || 'Failed to save category');
    }

    await fetchPackageCategories();
    return result.data;
  };

  const deletePackageCategory = async (id) => {
    const token = localStorage.getItem('yt_admin_token');
    const response = await secureFetch(`${API_BASE_URL}/packages/categories/${id}`, {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || 'Failed to delete category');
    }

    setPackageCategories(prev => prev.filter(category => category.id !== id));
  };

  // Bookings Actions
  const fetchBookings = async ({ page = 1, limit = 10, search = '', year = '', month = '' } = {}) => {
    setBookingLoading(true);
    try {
      const token = localStorage.getItem('yt_admin_token');
      const params = new URLSearchParams({
        page: String(page),
        limit: String(limit),
      });
      if (search.trim()) params.set('search', search.trim());
      if (year) params.set('year', String(year));
      if (month) params.set('month', String(month));

      const response = await secureFetch(`${API_BASE_URL}/bookings?${params.toString()}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || 'Failed to fetch bookings');
      }

      setBookings(result.data.items);
      setBookingPagination(result.data.pagination);
      if (result.data.summary) {
        setBookingSummary(result.data.summary);
      }
      return result.data;
    } catch (error) {
      console.error(error.message || 'Failed to load bookings');
      return {
        items: bookings,
        pagination: bookingPagination,
        summary: bookingSummary,
      };
    } finally {
      setBookingLoading(false);
    }
  };

  const bookRetreat = async (bookingPayload) => {
    const response = await fetch(`${API_BASE_URL}/bookings/save`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(bookingPayload),
    });
    const result = await response.json();

    if (!response.ok) {
      if (result.errors && result.errors.length > 0) {
        const detailMsg = result.errors.map((e) => `${e.field}: ${e.message}`).join(', ');
        throw new Error(`Validation failed - ${detailMsg}`);
      }
      throw new Error(result.message || 'Failed to secure booking');
    }

    return result.data;
  };

  // Gallery CRUD
  const addGalleryImage = (img) => {
    setGallery(prev => [
      ...prev,
      { ...img, id: prev.length > 0 ? Math.max(...prev.map(g => g.id)) + 1 : 1 }
    ]);
  };

  const deleteGalleryImage = (id) => {
    setGallery(prev => prev.filter(g => g.id !== id));
  };

  // Settings API CRUD
  const saveSettings = async (settingsPayload) => {
    const token = localStorage.getItem('yt_admin_token');
    const formData = new FormData();
    
    formData.append('brandName', settingsPayload.brandName);
    formData.append('tagline', settingsPayload.tagline);
    formData.append('email', settingsPayload.email);
    formData.append('phone1', settingsPayload.phone1);
    formData.append('phone2', settingsPayload.phone2 || '');
    formData.append('location', settingsPayload.location);
    formData.append('facebook', settingsPayload.facebook || '');
    formData.append('instagram', settingsPayload.instagram || '');
    formData.append('twitter', settingsPayload.twitter || '');
    formData.append('youtube', settingsPayload.youtube || '');
    formData.append('copyright', settingsPayload.copyright);
    if (settingsPayload.logoFile) {
      formData.append('logo', settingsPayload.logoFile);
    }

    const response = await secureFetch(`${API_BASE_URL}/settings/save`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: formData,
    });
    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || 'Failed to save settings');
    }

    setSettings(result.data);
    return result.data;
  };

  const changeAdminPassword = async ({ currentPassword, newPassword, confirmPassword }) => {
    const token = localStorage.getItem('yt_admin_token');
    const response = await secureFetch(`${API_BASE_URL}/auth/change-password`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ currentPassword, newPassword, confirmPassword }),
    });
    const result = await response.json();

    if (!response.ok) {
      if (result.errors && result.errors.length > 0) {
        const detailMsg = result.errors.map((e) => e.message).join(', ');
        throw new Error(detailMsg);
      }
      throw new Error(result.message || 'Failed to change password');
    }

    return result.message;
  };

  // Contact Messages CRUD
  const fetchMessages = async ({ page = 1, limit = 10 } = {}) => {
    setEnquiryLoading(true);
    try {
      const token = localStorage.getItem('yt_admin_token');
      const params = new URLSearchParams({
        page: String(page),
        limit: String(limit),
      });

      const response = await secureFetch(`${API_BASE_URL}/enquiries?${params.toString()}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || 'Failed to fetch messages');
      }

      setMessages(result.data.items);
      setEnquiryPagination(result.data.pagination);
      return result.data;
    } catch (error) {
      console.error(error.message || 'Failed to load messages');
      return {
        items: [],
        pagination: { page: 1, limit: 10, total: 0, totalPages: 1 }
      };
    } finally {
      setEnquiryLoading(false);
    }
  };

  const addContactMessage = async (msg) => {
    const response = await fetch(`${API_BASE_URL}/enquiries/save`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(msg),
    });
    const result = await response.json();

    if (!response.ok) {
      if (result.errors && result.errors.length > 0) {
        const detailMsg = result.errors.map((e) => e.message).join(', ');
        throw new Error(detailMsg);
      }
      throw new Error(result.message || 'Failed to submit enquiry');
    }

    setMessages(prev => [result.data, ...prev]);
    return result.data;
  };

  const deleteContactMessage = async (id) => {
    const token = localStorage.getItem('yt_admin_token');
    const response = await secureFetch(`${API_BASE_URL}/enquiries/${id}`, {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || 'Failed to delete message');
    }

    setMessages(prev => prev.filter(m => m.id !== id));
  };

  return (
    <AppContext.Provider value={{
      destinations,
      destinationLoading,
      destinationError,
      destinationPagination,
      packages,
      packageLoading,
      packageError,
      packagePagination,
      packageCategories,
      packageCategoryLoading,
      gallery,
      footer: settings,
      settings,
      settingsLoading,
      messages,
      enquiryLoading,
      enquiryPagination,
      resolveImage,
      resolveMedia,
      storeMediaFile,
      sessionExpired,
      setSessionExpired,
      bookings,
      bookingLoading,
      bookingPagination,
      bookingSummary,
      fetchBookings,
      bookRetreat,
      fetchDestinations,
      saveDestination,
      addDestination,
      updateDestination,
      deleteDestination,
      fetchPackages,
      fetchPackage,
      fetchPackageCategories,
      savePackage,
      addPackage,
      updatePackage,
      deletePackage,
      createPackageCategory,
      deletePackageCategory,
      addGalleryImage,
      deleteGalleryImage,
      saveSettings,
      changeAdminPassword,
      fetchMessages,
      addContactMessage,
      deleteContactMessage
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
}
