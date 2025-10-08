import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { Scale, FileText, Home, Users, TrendingUp, Gavel, Award, CheckCircle, ArrowRight, Star } from 'lucide-react';

const HomePage = () => {
  const services = [
    { icon: FileText, title: 'Layanan Kenotariatan', description: 'Pembuatan akta otentik untuk segala keperluan hukum perdata Anda.', link: '/layanan/notaris' },
    { icon: Home, title: 'Layanan Pertanahan / PPAT', description: 'Pengurusan akta peralihan hak atas tanah yang aman dan terpercaya.', link: '/layanan/ppat' },
    { icon: Users, title: 'Konsultasi Hukum', description: 'Dapatkan nasihat hukum yang akurat dan solusi strategis dari ahli.', link: '/layanan/konsultasi' },
  ];

  const trustIndicators = [
    { icon: Award, number: '10+', label: 'Tahun Pengalaman' },
    { icon: Users, number: '1000+', label: 'Klien Terlayani' },
    { icon: CheckCircle, number: '1000+', label: 'Kasus Selesai' },
    { icon: Star, number: '4.9/5', label: 'Rating Kepuasan' }
  ];

  return (
    <>
      <Helmet>
        <title>Kutamaya Legal & Notary Services - Solusi Hukum Terpercaya</title>
        <meta name="description" content="Kutamaya Legal & Notary Services menyediakan layanan hukum profesional di Sumedang. Dipimpin Dr. Hj. Aris Yulia, S.H., M.Kn. Layanan notaris, PPAT, dan konsultasi hukum terpercaya." />
      </Helmet>

      <section className="relative min-h-screen flex items-center justify-center hero-pattern overflow-hidden pt-24">
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-black"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }} 
              animate={{ opacity: 1, x: 0 }} 
              transition={{ duration: 0.8, ease: 'easeOut' }} 
              className="space-y-8 text-center lg:text-left"
            >
              <div className="space-y-6">
                <motion.h1 
                  initial={{ opacity: 0, y: 20 }} 
                  animate={{ opacity: 1, y: 0 }} 
                  transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }} 
                  className="text-5xl md:text-7xl font-bold leading-tight"
                >
                  <span className="text-white">Kutamaya Legal</span>
                  <br />
                  <span className="gold-gradient text-shadow-gold">& Notary Services</span>
                </motion.h1>
                
                <motion.p 
                  initial={{ opacity: 0, y: 20 }} 
                  animate={{ opacity: 1, y: 0 }} 
                  transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }} 
                  className="text-xl text-gray-300 max-w-xl mx-auto lg:mx-0 leading-relaxed"
                >
                  Solusi Hukum Terpercaya untuk Masa Depan yang Aman. Dipimpin oleh <span className="text-yellow-400 font-semibold">Dr. Hj. Aris Yulia, S.H., M.Kn.</span>
                </motion.p>
              </div>

              <motion.div 
                initial={{ opacity: 0, y: 20 }} 
                animate={{ opacity: 1, y: 0 }} 
                transition={{ duration: 0.8, delay: 0.6, ease: 'easeOut' }} 
                className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
              >
                <Link to="/konsultasi" className="btn-primary">
                  Konsultasi Cepat
                </Link>
                <Link to="/buat-janji" className="btn-secondary">
                  Buat Janji Temu
                </Link>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, y: 20 }} 
                animate={{ opacity: 1, y: 0 }} 
                transition={{ duration: 0.8, delay: 0.8, ease: 'easeOut' }} 
                className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-8"
              >
                {trustIndicators.map((item, index) => (
                  <div key={index} className="text-center">
                    <item.icon className="h-10 w-10 text-yellow-400 mx-auto mb-3" />
                    <div className="text-3xl font-bold text-white">{item.number}</div>
                    <div className="text-sm text-gray-400 uppercase tracking-wider">{item.label}</div>
                  </div>
                ))}
              </motion.div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }} 
              animate={{ opacity: 1, scale: 1 }} 
              transition={{ duration: 1, delay: 0.4, ease: 'easeOut' }} 
              className="relative hidden lg:block"
            >
              <div className="relative z-10 p-2 glass-effect rounded-2xl">
                <img alt="Dr. Hj. Aris Yulia, S.H., M.Kn. professional portrait" className="w-full h-auto rounded-xl premium-shadow" src="https://horizons-cdn.hostinger.com/d5d08c61-42e6-49a8-b4a0-0c85649b6d78/dr.-aris-yulia-s.h.-m.kn_-7A0W1.webp" />
              </div>
              <div className="absolute -top-4 -right-4 w-full h-full bg-gradient-to-br from-yellow-400/10 to-transparent rounded-2xl -z-10"></div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-black">
        <div className="container mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: 50 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.8 }} 
            viewport={{ once: true }} 
            className="text-center mb-16"
          >
            <h2 className="text-5xl md:text-6xl font-bold mb-6">
              <span className="text-white">Layanan Unggulan</span>
              <span className="gold-gradient"> Kami</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Kami menyediakan berbagai layanan hukum dengan standar profesional tertinggi untuk memenuhi kebutuhan Anda.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div 
                key={index} 
                initial={{ opacity: 0, y: 50 }} 
                whileInView={{ opacity: 1, y: 0 }} 
                transition={{ duration: 0.5, delay: index * 0.1 }} 
                viewport={{ once: true }}
              >
                <Link to={service.link} className="block h-full group">
                  <div className="service-card h-full flex flex-col">
                    <div className="flex-grow">
                      <service.icon className="h-12 w-12 text-yellow-400 mb-6" />
                      <h3 className="text-2xl font-semibold text-white mb-4 font-heading">{service.title}</h3>
                      <p className="text-gray-300 mb-6 leading-relaxed">{service.description}</p>
                    </div>
                    <div className="flex items-center text-yellow-400 font-bold mt-auto">
                      <span>Pelajari Lebih Lanjut</span>
                      <ArrowRight className="h-5 w-5 ml-2 transition-transform group-hover:translate-x-1" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-16">
            <Link to="/layanan" className="btn-primary text-lg">
              Lihat Semua Layanan
            </Link>
          </div>
        </div>
      </section>

      <section className="section-padding bg-gray-900/50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }} 
              whileInView={{ opacity: 1, x: 0 }} 
              transition={{ duration: 0.8 }} 
              viewport={{ once: true }} 
              className="relative"
            >
              <div className="p-2 glass-effect rounded-2xl">
                <img alt="Kutamaya Legal Services team discussion" className="w-full h-auto rounded-xl premium-shadow" src="https://horizons-cdn.hostinger.com/d5d08c61-42e6-49a8-b4a0-0c85649b6d78/dr.-aris-yulia-s.h.-m.kn_-MQShS.webp" />
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 50 }} 
              whileInView={{ opacity: 1, x: 0 }} 
              transition={{ duration: 0.8 }} 
              viewport={{ once: true }} 
              className="space-y-8"
            >
              <div>
                <h2 className="text-5xl md:text-6xl font-bold mb-6">
                  <span className="text-white">Dipimpin oleh</span>
                  <br />
                  <span className="gold-gradient">Ahli Hukum Berpengalaman</span>
                </h2>
                <p className="text-xl text-gray-300 leading-relaxed">
                  <span className="text-yellow-400 font-semibold">Dr. Hj. Aris Yulia, S.H., M.Kn.</span> adalah Notaris/PPAT dengan pengalaman lebih dari 10 tahun, berdedikasi memberikan layanan hukum terbaik untuk masyarakat.
                </p>
              </div>

              <div className="space-y-4">
                <p className="text-gray-300">Kami menyediakan informasi hukum, edukasi kenotariatan, pendampingan pertanahan, dan layanan hukum perusahaan sebagai upaya mendukung masyarakat memahami hak dan kewajibannya secara tepat.</p>
                <p className="text-sm text-gray-500 italic">Catatan: Layanan ini bersifat edukatif dan konsultasi awal. Bukan pengganti akta resmi atau layanan hukum berbayar yang sah menurut peraturan notaris/PPAT.</p>
              </div>

              <Link to="/tentang-kami" className="btn-primary inline-block">
                Profil Lengkap
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-gradient-to-r from-yellow-600/90 to-yellow-500/90">
        <div className="container mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: 50 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.8 }} 
            viewport={{ once: true }} 
            className="text-center"
          >
            <h2 className="text-5xl md:text-6xl font-bold text-black mb-6">
              Siap untuk Konsultasi?
            </h2>
            <p className="text-xl text-black/80 mb-8 max-w-3xl mx-auto">
              Jangan biarkan masalah hukum mengganggu rencana Anda. Hubungi kami sekarang untuk konsultasi dan dapatkan solusi terbaik.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/konsultasi" className="bg-black text-yellow-400 font-semibold px-8 py-4 rounded-lg hover:bg-gray-900 transition-colors text-lg">
                Konsultasi Cepat
              </Link>
              <Link to="/kontak" className="bg-transparent border-2 border-black text-black font-semibold px-8 py-4 rounded-lg hover:bg-black hover:text-yellow-400 transition-colors text-lg">
                Hubungi Kami
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
};
export default HomePage;