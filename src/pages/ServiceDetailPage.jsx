import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { FileText, Home, Users, TrendingUp, Gavel, Scale, CheckCircle, ArrowLeft, Phone, Calendar } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';

const ServiceDetailPage = () => {
  const { serviceId } = useParams();
  const { toast } = useToast();

  const serviceDetails = {
    notaris: {
      icon: FileText,
      title: 'Layanan Kenotariatan',
      description: 'Pembuatan akta otentik untuk berbagai keperluan hukum perdata, dari pendirian perusahaan hingga perjanjian pribadi.',
      fullDescription: 'Sebagai notaris, kami berwenang membuat akta otentik mengenai semua perbuatan, perjanjian, dan ketetapan yang diharuskan oleh peraturan perundang-undangan dan/atau yang dikehendaki oleh yang berkepentingan untuk dinyatakan dalam akta otentik. Kami menjamin kepastian, ketertiban, dan perlindungan hukum bagi para pihak.',
      services: [
        'Akta Pendirian & Perubahan Anggaran Dasar (PT, Yayasan, Koperasi)',
        'Akta Perjanjian (jual beli, sewa-menyewa, utang-piutang, kerjasama)',
        'Akta Wasiat (Testament) & Hibah',
        'Akta Pernyataan Keputusan RUPS',
        'Akta Jaminan Fidusia',
        'Akta Perjanjian Kawin & Pemisahan Harta',
      ],
    },
    ppat: {
      icon: Home,
      title: 'Layanan Pertanahan / PPAT',
      description: 'Pengurusan akta otentik terkait peralihan atau pembebanan hak atas tanah dengan jaminan keamanan hukum.',
      fullDescription: 'Sebagai Pejabat Pembuat Akta Tanah (PPAT), kami melayani pembuatan akta-akta otentik mengenai perbuatan hukum tertentu terkait hak atas tanah atau Hak Milik Atas Satuan Rumah Susun. Kami memastikan setiap transaksi pertanahan berjalan sesuai prosedur dan aman.',
      services: [
        'Akta Jual Beli (AJB)',
        'Akta Hibah Hak Atas Tanah dan Bangunan',
        'Akta Tukar-Menukar Hak Atas Tanah',
        'Akta Pembagian Hak Bersama (APHB)',
        'Akta Pemasukan Ke Dalam Perusahaan (Inbreng)',
        'Akta Pemberian Hak Tanggungan (APHT) & Roya',
      ],
    },
    konsultasi: {
      icon: Users,
      title: 'Konsultasi Hukum',
      description: 'Dapatkan nasihat dan analisis hukum yang mendalam untuk individu maupun korporasi dalam bentuk produk hukum tertulis.',
      fullDescription: 'Layanan konsultasi kami menyediakan analisis dan pandangan hukum yang komprehensif untuk membantu Anda mengambil keputusan yang tepat. Produk dari konsultasi ini dapat berupa pendapat hukum tertulis yang dapat dipertanggungjawabkan.',
      services: [
        'Legal Opinion (LO) – pendapat hukum tertulis',
        'Legal Memorandum – analisis hukum terkait kasus tertentu',
        'Penyusunan & Review Draf Dokumen Hukum',
        'Pemberian Nasihat Strategi Hukum',
        'Checklist Kelengkapan Dokumen Legal',
      ],
    },
    investment: {
      icon: TrendingUp,
      title: 'Investment Advisory',
      description: 'Pendampingan hukum komprehensif bagi investor untuk memastikan investasi Anda aman dan sesuai regulasi.',
      fullDescription: 'Kami membantu investor, baik domestik maupun asing, dalam menavigasi kompleksitas hukum investasi di Indonesia. Dari pendirian perusahaan hingga restrukturisasi, kami menyediakan solusi hukum yang strategis untuk mengamankan dan mengoptimalkan investasi Anda.',
      services: [
        'Akta Pendirian PT Penanaman Modal Asing (PMA)',
        'Akta Perubahan Modal / Kepemilikan Saham',
        'Perjanjian Joint Venture / Kerja Sama',
        'Shareholders Agreement (SHA)',
        'Akta Penyertaan Modal (Inbreng)',
        'Akta Pembubaran & Likuidasi Perusahaan',
      ],
    },
    litigasi: {
      icon: Gavel,
      title: 'Dukungan Litigasi',
      description: 'Menyediakan dokumen otentik sebagai alat bukti kuat untuk mendukung proses litigasi Anda di pengadilan.',
      fullDescription: 'Meskipun notaris/PPAT tidak beracara di pengadilan, kami memainkan peran krusial dalam menyediakan dokumen-dokumen otentik yang dapat menjadi alat bukti yang sempurna dalam proses litigasi. Kami juga dapat berkoordinasi dengan advokat rekanan Anda.',
      services: [
        'Akta Pernyataan / Akta Pengakuan Utang',
        'Akta Perdamaian (dapat dibuat di hadapan notaris)',
        'Akta Kuasa Khusus untuk menunjuk advokat',
        'Pembuatan Risalah RUPS sebagai bukti hukum',
        'Legalisasi dokumen untuk pembuktian',
      ],
    },
    corporate: {
      icon: Scale,
      title: 'Corporate Legal Services',
      description: 'Layanan hukum korporasi terpadu untuk menjaga kepatuhan dan mendukung setiap langkah strategis perusahaan Anda.',
      fullDescription: 'Kami menyediakan layanan hukum korporasi yang lengkap, mulai dari fase pendirian, operasional, hingga restrukturisasi atau likuidasi. Layanan kami memastikan perusahaan Anda selalu patuh pada peraturan yang berlaku dan terlindungi secara hukum.',
      services: [
        'Akta Pendirian & Perubahan Anggaran Dasar',
        'Akta Pernyataan Keputusan Pemegang Saham (PKPS)',
        'Akta Perjanjian Bisnis (Kerja Sama, Franchise, dll.)',
        'Akta Restrukturisasi (merger, akuisisi, konsolidasi)',
        'Akta Likuidasi & Pembubaran Badan Usaha',
        'Akta Berita Acara RUPS / Rapat Direksi',
      ],
    }
  };

  const service = serviceDetails[serviceId];

  if (!service) {
    return (
      <div className="pt-32 pb-20 text-center">
        <h1 className="text-4xl font-bold text-white mb-4">Layanan Tidak Ditemukan</h1>
        <Link to="/layanan" className="btn-primary">
          Kembali ke Layanan
        </Link>
      </div>
    );
  }

  const handleConsultation = () => {
    toast({
      title: "🚧 Fitur Konsultasi",
      description: "🚧 This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀",
    });
  };

  const handleAppointment = () => {
    toast({
      title: "🚧 Fitur Janji Temu",
      description: "🚧 This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀",
    });
  };

  return (
    <>
      <Helmet>
        <title>{service.title} - Kutamaya Legal & Notary Services</title>
        <meta name="description" content={service.description} />
      </Helmet>

      <section className="pt-32 pb-20 bg-gradient-to-b from-black to-gray-900">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Link 
              to="/layanan" 
              className="inline-flex items-center text-yellow-400 hover:text-yellow-300 mb-8 transition-colors"
            >
              <ArrowLeft className="h-5 w-5 mr-2" />
              Kembali ke Semua Layanan
            </Link>

            <div className="flex items-start space-x-6 mb-8">
              <service.icon className="h-16 w-16 text-yellow-400 flex-shrink-0" />
              <div>
                <h1 className="text-4xl md:text-6xl font-bold mb-4 font-heading">
                  <span className="gold-gradient">{service.title}</span>
                </h1>
                <p className="text-xl text-gray-300 leading-relaxed max-w-3xl">
                  {service.description}
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/konsultasi" className="btn-primary flex items-center justify-center">
                <Phone className="h-5 w-5 mr-2" />
                Konsultasi Sekarang
              </Link>
              <Link to="/buat-janji" className="btn-secondary flex items-center justify-center">
                <Calendar className="h-5 w-5 mr-2" />
                Buat Janji Temu
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="section-padding bg-gradient-to-b from-gray-900 to-black">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-12">
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
              >
                <h2 className="text-3xl font-bold text-white mb-6 font-heading">Deskripsi Layanan</h2>
                <p className="text-gray-300 leading-relaxed text-lg">
                  {service.fullDescription}
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
              >
                <h2 className="text-3xl font-bold text-white mb-8 font-heading">Cakupan Layanan</h2>
                <div className="space-y-4">
                  {service.services.map((item, index) => (
                    <div key={index} className="flex items-start space-x-4">
                      <CheckCircle className="h-6 w-6 text-yellow-400 mt-1 flex-shrink-0" />
                      <span className="text-gray-300 text-lg">{item}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>

            <div className="space-y-8">
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="glass-effect rounded-xl p-8"
              >
                <h3 className="text-2xl font-bold text-white mb-6 font-heading">Butuh Bantuan?</h3>
                <p className="text-gray-300 mb-6">Tim kami siap membantu Anda. Jadwalkan konsultasi untuk membahas kebutuhan spesifik Anda.</p>
                <div className="space-y-3">
                  <Link to="/konsultasi" className="btn-primary w-full">
                    Konsultasi Cepat
                  </Link>
                  <Link to="/buat-janji" className="btn-secondary w-full">
                    Buat Janji Temu
                  </Link>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1 }}
                viewport={{ once: true }}
                className="glass-effect rounded-xl p-8"
              >
                <h3 className="text-2xl font-bold text-white mb-6 font-heading">Layanan Lainnya</h3>
                <div className="space-y-3">
                  {Object.entries(serviceDetails)
                    .filter(([key]) => key !== serviceId)
                    .slice(0, 4)
                    .map(([key, otherService]) => (
                      <Link
                        key={key}
                        to={`/layanan/${key}`}
                        className="block text-gray-300 hover:text-yellow-400 transition-colors"
                      >
                        {otherService.title}
                      </Link>
                    ))}
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ServiceDetailPage;