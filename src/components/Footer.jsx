import { motion } from 'framer-motion';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  HiOutlineMail,
  HiOutlinePhone,
  HiOutlineLocationMarker,
} from 'react-icons/hi';
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaYoutube,
} from 'react-icons/fa';
import { GiLotusFlower } from 'react-icons/gi';
import logoImg from '../assets/logo.jpeg';
import { useAppContext } from '../context/AppContext';


const quickLinks = [
  { name: 'Home', path: '/' },
  { name: 'About Us', path: '/about' },
  { name: 'Packages', path: '/packages' },
  { name: 'Blog', path: '/blog' },
  { name: 'Contact Us', path: '/contact' },
];

const socials = [
  { icon: <FaFacebookF />, href: '#', label: 'Facebook' },
  { icon: <FaInstagram />, href: '#', label: 'Instagram' },
  { icon: <FaTwitter />, href: '#', label: 'Twitter' },
  { icon: <FaYoutube />, href: '#', label: 'YouTube' },
];

const smooth = { type: 'spring', stiffness: 60, damping: 18 };

export default function Footer() {
  const { footer, resolveImage } = useAppContext();
  const [email, setEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    setEmail('');
  };

  const activeLogo = footer.logo ? resolveImage(footer.logo) : logoImg;
  const brandName = footer.brandName || "YOGA TOURS";

  const dynamicSocials = [
    { icon: <FaFacebookF />, href: footer.facebook || '#', label: 'Facebook' },
    { icon: <FaInstagram />, href: footer.instagram || '#', label: 'Instagram' },
    { icon: <FaTwitter />, href: footer.twitter || '#', label: 'Twitter' },
    { icon: <FaYoutube />, href: footer.youtube || '#', label: 'YouTube' },
  ];

  return (
    <footer id="footer" className="bg-charcoal text-white relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-0 right-0 w-56 sm:w-72 h-56 sm:h-72 bg-primary/4 rounded-full blur-3xl translate-x-1/3 -translate-y-1/3" />
      <div className="absolute bottom-0 left-0 w-48 sm:w-64 h-48 sm:h-64 bg-accent/4 rounded-full blur-3xl -translate-x-1/3 translate-y-1/3" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ ...smooth }}
          className="grid grid-cols-1 sm:grid-cols-1 lg:grid-cols-3 gap-8 sm:gap-10 lg:gap-12"
        >
          {/* Column 1 — Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="relative w-11 h-11 rounded-full overflow-hidden border border-white/10 shadow-sm shrink-0 bg-white/5 flex items-center justify-center">
                <img 
                  src={activeLogo} 
                  alt={`${brandName} Logo`} 
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="font-heading text-xl sm:text-2xl font-bold">
                {brandName.includes(' ') 
                  ? <>{brandName.split(' ')[0]}<span className="text-accent font-alt font-light">{brandName.split(' ').slice(1).join(' ')}</span></>
                  : brandName
                }
              </h3>
            </div>
            <p className="text-white/40 text-sm leading-relaxed mb-5 sm:mb-6 max-w-xs">
              {footer.tagline}
            </p>
            <div className="flex gap-2.5">
              {dynamicSocials.map((s, i) => (
                <motion.a
                  key={i}
                  href={s.href}
                  target={s.href !== '#' ? '_blank' : undefined}
                  rel={s.href !== '#' ? 'noopener noreferrer' : undefined}
                  aria-label={s.label}
                  whileHover={{ scale: 1.15, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/6 flex items-center justify-center text-white/40 hover:bg-accent/20 hover:text-accent transition-colors duration-500"
                >
                  {s.icon}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Column 2 — Quick Links */}
          <div>
            <h4 className="font-heading text-base sm:text-lg font-semibold mb-4 sm:mb-5">
              Quick Links
            </h4>
            <ul className="space-y-2.5 sm:space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-white/40 hover:text-accent text-sm transition-colors duration-500 flex items-center gap-2 group"
                  >
                    <span className="w-0 group-hover:w-2.5 h-px bg-accent transition-all duration-500" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 — Contact */}
          <div>
            <h4 className="font-heading text-base sm:text-lg font-semibold mb-4 sm:mb-5">
              Contact Us
            </h4>
            <ul className="space-y-3 sm:space-y-4">
              <li className="flex items-start gap-2.5 sm:gap-3">
                <HiOutlineLocationMarker className="text-accent text-lg sm:text-xl mt-0.5 shrink-0" />
                <span className="text-white/40 text-sm">
                  {footer.location}
                </span>
              </li>
              <li className="flex items-center gap-2.5 sm:gap-3">
                <HiOutlinePhone className="text-accent text-lg sm:text-xl shrink-0" />
                <span className="text-white/40 text-sm">
                  {footer.phone1}{footer.phone2 ? ` / ${footer.phone2}` : ''}
                </span>
              </li>
              <li className="flex items-center gap-2.5 sm:gap-3">
                <HiOutlineMail className="text-accent text-lg sm:text-xl shrink-0" />
                <span className="text-white/40 text-sm">{footer.email}</span>
              </li>
            </ul>
          </div>

         
        </motion.div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 sm:py-6 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4">
          <p className="text-white/25 text-xs sm:text-sm text-center sm:text-left">
            {footer.copyright}
          </p>
          <div className="flex items-center gap-4 sm:gap-6">
            <a href="https://adryter.in" target="_blank" rel="noopener noreferrer" className="text-white/25 hover:text-accent text-xs transition-colors duration-500">
              Designed and Developed by Adryter
            </a>
          </div>
          <div className="flex items-center gap-4 sm:gap-6">
            <Link to="/privacy" className="text-white/25 hover:text-accent text-xs transition-colors duration-500">
              Privacy Policy
            </Link>
            <Link to="/terms" className="text-white/25 hover:text-accent text-xs transition-colors duration-500">
              Terms of Service
            </Link>
            <Link to="/refund" className="text-white/25 hover:text-accent text-xs transition-colors duration-500">
              Refund Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
