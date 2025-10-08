import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { FileText, Home, Users, TrendingUp, Gavel, Scale, CheckCircle } from 'lucide-react';

const ServicesPage = () => {
  const services = [
    {
      id: 'notaris',
      icon: FileText,
      title: 'Layanan Kenotariatan',
      description: 'Pembuatan akta otentik untuk berbagai keperluan hukum perdata, dari pendirian perusahaan hingga perjanjian pribadi.',
      features: [
        'Akta Pendirian & Perubahan PT, Yayasan, Koperasi',
        'Akta Perjanjian (Jual Beli, Sewa, Kerjasama)',
        'Akta Wasiat & Hibah',
        'Akta Pernyataan Keputusan RUPS',
        'Akta Fidusia & Perjanjian Kawin'
      ]
    },
    {
      id: 'ppat',
      icon: Home,
      title: 'Layanan Pertanahan / PPAT',
      description: 'Pengurusan akta otentik terkait peralihan atau pembebanan hak atas tanah dengan jaminan keamanan hukum.',
      features: [
        'Akta Jual Beli (AJB)',
        'Akta Hibah & Tukar-Menukar Tanah',
        'Akta Pembagian Hak Bersama (APHB)',
        'Akta Pemberian Hak Tanggungan (APHT)',
        'Roya Hak Tanggungan'
      ]
    },
    {
      id: 'konsultasi',
      icon: Users,
      title: 'Konsultasi Hukum',
      description: 'Dapatkan nasihat dan analisis hukum yang mendalam untuk individu maupun korporasi dalam bentuk produk hukum tertulis.',
      features: [
        'Legal Opinion (Pendapat Hukum)',
        'Legal Memorandum (Analisis Kasus)',
        'Drafting & Review Dokumen Hukum',
        'Checklist Persyaratan Legal',
        'Strategi Penyelesaian Sengketa'
      ]
    },
    {
      id: 'investment',
      icon: TrendingUp,
      title: 'Investment Advisory',
      description: 'Pendampingan hukum komprehensif bagi investor untuk memastikan investasi Anda aman dan sesuai regulasi.',
      features: [
        'Akta Pendirian PT PMA',
        'Perjanjian Joint Venture & Shareholders Agreement',
        'Akta Perubahan Modal & Kepemilikan Saham',
        'Akta Penyertaan Modal (Inbreng)',
        'Akta Pembubaran & Likuidasi'
      ]
    },
    {
      id: 'litigasi',
      icon: Gavel,
      title: 'Dukungan Litigasi',
      description: 'Menyediakan dokumen otentik sebagai alat bukti kuat untuk mendukung proses litigasi Anda di pengadilan.',
      features: [
        'Akta Pernyataan & Pengakuan Utang',
        'Akta Perdamaian (dading)',
        'Akta Kuasa Khusus untuk Advokat',
        'Risalah RUPS sebagai Bukti Hukum',
        'Koordinasi dengan Advokat Rekanan'
      ]
    },
    {
      id: 'corporate',
      icon: Scale,
      title: 'Corporate Legal Services',
      description: 'Layanan hukum korporasi terpadu untuk menjaga kepatuhan dan mendukung setiap langkah strategis perusahaan Anda.',
      features: [
        'Akta Pendirian & Perubahan Anggaran Dasar',
        'Akta Pernyataan Keputusan Pemegang Saham',
        'Akta Restrukturisasi (Merger, Akuisisi)',
        'Akta Likuidasi & Pembubaran',
        'Akta Berita Acara RUPS/Rapat Direksi'
      ]
    }
  ];

  return (
    <>
      <Helmet>
        <title>Layanan Hukum Profesional - Kutamaya Legal & Notary Services</title>
        <meta name="description" content="Jelajahi layanan hukum lengkap kami di Sumedang: Notaris, PPAT, Konsultasi Hukum, Investment Advisory, Dukungan Litigasi, dan Corporate Legal." />
      </Helmet>

      <section className="pt-32 pb-20 bg-gradient-to-b from-black to-gray-900">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              <span className="text-white">Layanan Hukum</span>
              <br />
              <span className="gold-gradient">Profesional Kami</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Solusi hukum komprehensif dengan standar internasional untuk memenuhi semua kebutuhan legal Anda di Sumedang dan sekitarnya.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="section-padding bg-gradient-to-b from-gray-900 to-black">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="service-card"
              >
                <div className="flex items-start space-x-6">
                  <div className="flex-shrink-0">
                    <service.icon className="h-12 w-12 text-yellow-400" />
                  </div>
                  
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-white mb-3 font-heading">{service.title}</h3>
                    <p className="text-gray-300 mb-6 leading-relaxed">{service.description}</p>
                    
                    <div>
                      <h4 className="text-yellow-400 font-semibold mb-3">Layanan Meliputi:</h4>
                      <ul className="space-y-2">
                        {service.features.map((feature, idx) => (
                          <li key={idx} className="flex items-center space-x-2 text-sm text-gray-300">
                            <CheckCircle className="h-4 w-4 text-yellow-400 flex-shrink-0" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div className="mt-8 flex flex-col sm:flex-row gap-3">
                      <Link 
                        to={`/layanan/${service.id}`}
                        className="btn-primary text-center z-10"
                      >
                        Detail Layanan
                      </Link>
                      <Link 
                        to="/buat-janji"
                        className="btn-secondary text-center z-10"
                      >
                        Konsultasi Sekarang
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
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
              Butuh Bantuan Hukum?
            </h2>
            <p className="text-xl text-black/80 mb-8 max-w-3xl mx-auto">
              Jangan tunggu masalah menjadi lebih besar. Konsultasikan kebutuhan hukum Anda dengan ahlinya sekarang juga.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                to="/konsultasi" 
                className="bg-black text-yellow-400 font-semibold px-8 py-4 rounded-lg hover:bg-gray-900 transition-colors text-lg"
              >
                Konsultasi Cepat
              </Link>
              <Link 
                to="/kontak" 
                className="bg-transparent border-2 border-black text-black font-semibold px-8 py-4 rounded-lg hover:bg-black hover:text-yellow-400 transition-colors text-lg"
              >
                Hubungi Kami
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default ServicesPage;