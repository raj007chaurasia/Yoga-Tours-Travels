import { createContext, useContext, useState, useEffect } from 'react';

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

  const [packages, setPackages] = useState(() => {
    const saved = localStorage.getItem('yt_packages');
    return saved ? JSON.parse(saved) : defaultPackages;
  });

  const [gallery, setGallery] = useState(() => {
    const saved = localStorage.getItem('yt_gallery');
    return saved ? JSON.parse(saved) : initialGallery;
  });

  const [footer, setFooter] = useState(() => {
    const saved = localStorage.getItem('yt_footer');
    return saved ? JSON.parse(saved) : initialFooter;
  });

  const [messages, setMessages] = useState(() => {
    const saved = localStorage.getItem('yt_messages');
    return saved ? JSON.parse(saved) : initialMessages;
  });

  // --- 3. PERSIST CHANGES TO LOCAL STORAGE ---
  useEffect(() => {
    localStorage.setItem('yt_destinations', JSON.stringify(destinations));
  }, [destinations]);

  useEffect(() => {
    localStorage.setItem('yt_packages', JSON.stringify(packages));
  }, [packages]);

  useEffect(() => {
    localStorage.setItem('yt_gallery', JSON.stringify(gallery));
  }, [gallery]);

  useEffect(() => {
    localStorage.setItem('yt_footer', JSON.stringify(footer));
  }, [footer]);

  useEffect(() => {
    localStorage.setItem('yt_messages', JSON.stringify(messages));
  }, [messages]);

  // --- 4. IMAGE RESOLUTION SYSTEM FOR ASSETS ---
  const resolveImage = (imgSrc) => {
    if (!imgSrc) return destBali;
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

  // --- 5. CRUD ACTION IMPLEMENTATIONS ---

  // Destinations CRUD
  const addDestination = (dest) => {
    setDestinations(prev => [
      ...prev,
      { ...dest, id: prev.length > 0 ? Math.max(...prev.map(d => d.id)) + 1 : 1 }
    ]);
  };

  const updateDestination = (id, updatedDest) => {
    setDestinations(prev => prev.map(d => d.id === id ? { ...d, ...updatedDest } : d));
  };

  const deleteDestination = (id) => {
    setDestinations(prev => prev.filter(d => d.id !== id));
  };

  // Packages CRUD
  const addPackage = (pkg) => {
    setPackages(prev => [
      ...prev,
      { ...pkg, id: prev.length > 0 ? Math.max(...prev.map(p => p.id)) + 1 : 1 }
    ]);
  };

  const updatePackage = (id, updatedPkg) => {
    setPackages(prev => prev.map(p => p.id === id ? { ...p, ...updatedPkg } : p));
  };

  const deletePackage = (id) => {
    setPackages(prev => prev.filter(p => p.id !== id));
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

  // Footer Updater
  const updateFooterDetails = (updatedFooter) => {
    setFooter(prev => ({ ...prev, ...updatedFooter }));
  };

  // Contact Messages CRUD
  const addContactMessage = (msg) => {
    setMessages(prev => [
      {
        ...msg,
        id: prev.length > 0 ? Math.max(...prev.map(m => m.id)) + 1 : 1,
        date: new Date().toISOString()
      },
      ...prev
    ]);
  };

  const deleteContactMessage = (id) => {
    setMessages(prev => prev.filter(m => m.id !== id));
  };

  return (
    <AppContext.Provider value={{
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
