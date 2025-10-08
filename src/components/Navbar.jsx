import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronDown, Scale } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Tentang Kami', path: '/tentang-kami' },
    { name: 'Layanan', path: '/layanan' },
    { name: 'Berita & Artikel', path: '/berita' },
    { name: 'Kontak Kami', path: '/kontak' }
  ];

  const services = [
    { name: 'Layanan Kenotariatan', path: '/layanan/notaris' },
    { name: 'Layanan Pertanahan/PPAT', path: '/layanan/ppat' },
    { name: 'Konsultasi Hukum', path: '/layanan/konsultasi' },
    { name: 'Investment Advisory', path: '/layanan/investment' },
    { name: 'Litigasi', path: '/layanan/litigasi' },
    { name: 'Corporate Legal', path: '/layanan/corporate' }
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || isOpen ? 'bg-black/80 backdrop-blur-lg border-b border-gray-800' : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-24">
          <Link to="/" className="flex items-center space-x-3">
            <Scale className="h-9 w-9 text-yellow-400" />
            <div>
              <div className="text-xl font-bold gold-gradient font-heading">Kutamaya Legal</div>
              <div className="text-xs text-gray-400 tracking-widest">NOTARY SERVICES</div>
            </div>
          </Link>

          <div className="hidden lg:flex items-center space-x-10">
            <Link to="/" className={`font-semibold hover-gold transition-colors ${location.pathname === '/' ? 'text-yellow-400' : 'text-white'}`}>Beranda</Link>
            {navItems.map(item => (
              <Link
                key={item.path}
                to={item.path}
                className={`font-semibold hover-gold transition-colors ${
                  location.pathname.startsWith(item.path) && item.path !== '/' ? 'text-yellow-400' : 'text-white'
                }`}
              >
                {item.name}
              </Link>
            ))}
          </div>

          <div className="hidden lg:flex items-center space-x-2">
            <Link to="/konsultasi" className="!px-4 btn-secondary">
              Konsultasi Cepat
            </Link>
            <Link to="/buat-janji" className="!px-4 btn-primary">
              Buat Janji Temu
            </Link>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden text-white hover:text-yellow-400 transition-colors z-50"
          >
            {isOpen ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
          </button>
        </div>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/95 backdrop-blur-sm lg:hidden"
            >
              <motion.div 
                initial={{ y: '-100%' }}
                animate={{ y: 0 }}
                exit={{ y: '-100%' }}
                transition={{ duration: 0.4, ease: 'easeInOut' }}
                className="pt-28 px-8 space-y-6 text-center"
              >
                <Link to="/" className="block text-2xl font-semibold py-2 hover-gold" onClick={() => setIsOpen(false)}>Beranda</Link>
                {navItems.map(item => (
                  <Link
                    key={item.path}
                    to={item.path}
                    className="block text-2xl font-semibold py-2 hover-gold"
                    onClick={() => setIsOpen(false)}
                  >
                    {item.name}
                  </Link>
                ))}
                
                <div className="pt-8 space-y-4">
                  <Link
                    to="/konsultasi"
                    className="btn-secondary w-full text-center"
                    onClick={() => setIsOpen(false)}
                  >
                    Konsultasi Cepat
                  </Link>
                  <Link
                    to="/buat-janji"
                    className="btn-primary w-full text-center"
                    onClick={() => setIsOpen(false)}
                  >
                    Buat Janji Temu
                  </Link>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
};

export default Navbar;