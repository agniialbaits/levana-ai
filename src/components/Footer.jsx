import React from 'react';
import { Link } from 'react-router-dom';
import { Scale, MapPin, Phone, Mail, ExternalLink } from 'lucide-react';

const Footer = () => {
  const services = [
    { name: 'Layanan Kenotariatan', path: '/layanan/notaris' },
    { name: 'Layanan Pertanahan/PPAT', path: '/layanan/ppat' },
    { name: 'Konsultasi Hukum', path: '/layanan/konsultasi' },
    { name: 'Investment Advisory', path: '/layanan/investment' },
    { name: 'Dukungan Litigasi', path: '/layanan/litigasi' },
    { name: 'Corporate Legal Services', path: '/layanan/corporate' }
  ];

  const governmentLinks = [
    { name: 'Kementerian Hukum dan HAM', url: 'https://www.kemenkumham.go.id' },
    { name: 'Kementerian ATR / BPN', url: 'https://www.atrbpn.go.id' },
    { name: 'Kementerian Investasi/BKPM', url: 'https://www.bkpm.go.id' },
    { name: 'Ikatan Notaris Indonesia (INI)', url: 'https://www.ini.id' },
    { name: 'Ikatan PPAT (IPPAT)', url: 'https://www.ippat.or.id' }
  ];

  return (
    <footer className="bg-black border-t border-gray-800/50 mt-20">
      <div className="container mx-auto px-4 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="space-y-6">
            <div className="flex items-center space-x-3">
              <Scale className="h-9 w-9 text-yellow-400" />
              <div>
                <div className="text-xl font-bold gold-gradient font-heading">Kutamaya Legal</div>
                <div className="text-xs text-gray-400 tracking-widest">NOTARY SERVICES</div>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Solusi hukum terpercaya untuk masa depan yang aman.
            </p>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-yellow-400 mt-1 flex-shrink-0" />
                <span className="text-gray-300 text-sm">
                  Jl. Kutamaya Ruko Perum GHI Blok A Nomor 03A, Kotakulon, Sumedang Selatan, Sumedang, Jawa Barat 45311
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-yellow-400" />
                <a href="tel:+6281122268888" className="text-gray-300 text-sm hover-gold transition-colors">+62 811-222-6888</a>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-yellow-400" />
                <a href="mailto:arisyulia.notaris@gmail.com" className="text-gray-300 text-sm hover-gold transition-colors">arisyulia.notaris@gmail.com</a>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <p className="text-lg font-semibold text-yellow-400 font-heading">Layanan Kami</p>
            <ul className="space-y-3">
              {services.map((service, index) => (
                <li key={index}>
                  <Link to={service.path} className="text-gray-300 text-sm hover-gold transition-colors">
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-6">
            <p className="text-lg font-semibold text-yellow-400 font-heading">Tautan Cepat</p>
            <ul className="space-y-3">
              <li><Link to="/" className="text-gray-300 text-sm hover-gold transition-colors">Beranda</Link></li>
              <li><Link to="/tentang-kami" className="text-gray-300 text-sm hover-gold transition-colors">Tentang Kami</Link></li>
              <li><Link to="/layanan" className="text-gray-300 text-sm hover-gold transition-colors">Layanan</Link></li>
              <li><Link to="/berita" className="text-gray-300 text-sm hover-gold transition-colors">Berita & Artikel</Link></li>
              <li><Link to="/kontak" className="text-gray-300 text-sm hover-gold transition-colors">Kontak Kami</Link></li>
            </ul>
          </div>

          <div className="space-y-6">
            <p className="text-lg font-semibold text-yellow-400 font-heading">Tautan Instansi</p>
            <ul className="space-y-3">
              {governmentLinks.map((link, index) => (
                <li key={index}>
                  <a href={link.url} target="_blank" rel="noopener noreferrer" className="text-gray-300 text-sm hover-gold transition-colors flex items-center space-x-2">
                    <span>{link.name}</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800/50 mt-16 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-500 text-sm">
              © {new Date().getFullYear()} Kutamaya Legal & Notary Services. Hak cipta dilindungi.
            </p>
            <div className="flex space-x-6">
              <Link to="/privacy" className="text-gray-500 text-sm hover-gold transition-colors">Kebijakan Privasi</Link>
              <Link to="/terms" className="text-gray-500 text-sm hover-gold transition-colors">Syarat & Ketentuan</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;