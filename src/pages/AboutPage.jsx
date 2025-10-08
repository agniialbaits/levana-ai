import React from 'react';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { Award, Users, CheckCircle, Star, GraduationCap, Building, Heart, Target, Eye, HeartHandshake as Handshake } from 'lucide-react';

const AboutPage = () => {
  const achievements = [
    { icon: Award, number: '10+', label: 'Tahun Pengalaman' },
    { icon: Users, number: '1000+', label: 'Klien Terlayani' },
    { icon: CheckCircle, number: '1000+', label: 'Kasus Selesai' },
    { icon: Star, number: '4.9/5', label: 'Rating Kepuasan' }
  ];

  const education = [
    {
      degree: 'Program Doktor Ilmu Hukum (Dr.)',
      institution: 'Universitas Diponegoro Semarang',
      year: '2016 - 2019',
      specialization: 'Hukum Kenotariatan dan Pertanahan'
    },
    {
      degree: 'Program Magister Kenotariatan (M.Kn.)',
      institution: 'Universitas Diponegoro Semarang',
      year: '2013 - 2015',
      specialization: 'Kenotariatan dan PPAT'
    },
    {
      degree: 'Program S1 - Sarjana Hukum (S.H.)',
      institution: 'Universitas Sahid Jakarta',
      year: '2005',
      specialization: 'Hukum Perdata dan Bisnis'
    }
  ];

  const certifications = [
    'Notaris Terakreditasi Ikatan Notaris Indonesia (INI)',
    'Pejabat Pembuat Akta Tanah (PPAT) Bersertifikat',
    'Mediator Bersertifikat Mahkamah Agung RI',
    'Arbitrator Badan Arbitrase Nasional Indonesia (BANI)',
    'Certified Corporate Legal Advisor',
    'Sertifikasi LEMHANAS RI',
    'Sertifikat Profesi Hukum Investasi'
  ];

  const values = [
    {
      icon: Target,
      title: 'Profesionalisme',
      description: 'Memberikan layanan hukum dengan standar profesional tertinggi dan integritas yang tidak tergoyahkan.'
    },
    {
      icon: Heart,
      title: 'Kepedulian',
      description: 'Memahami kebutuhan klien dengan empati dan memberikan solusi yang tepat untuk setiap situasi.'
    },
    {
      icon: CheckCircle,
      title: 'Keunggulan',
      description: 'Berkomitmen untuk selalu memberikan hasil terbaik dengan inovasi dan peningkatan berkelanjutan.'
    },
    {
      icon: Handshake,
      title: 'Kepercayaan',
      description: 'Membangun hubungan jangka panjang berdasarkan kepercayaan, transparansi, dan keandalan.'
    }
  ];

  return (
    <>
      <Helmet>
        <title>Tentang Kami - Dr. Hj. Aris Yulia, S.H., M.Kn. | Kutamaya Legal & Notary Services</title>
        <meta name="description" content="Profil Dr. Hj. Aris Yulia, S.H., M.Kn. - Notaris dan PPAT berpengalaman 10+ tahun di Sumedang. Pendidikan doktor hukum dengan spesialisasi kenotariatan dan pertanahan." />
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
              <span className="text-white">Tentang</span>
              <span className="gold-gradient"> Kutamaya Legal</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Dipimpin oleh ahli hukum berpengalaman dengan dedikasi tinggi untuk memberikan layanan hukum terbaik bagi masyarakat Sumedang dan sekitarnya.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            {achievements.map((item, index) => (
              <div key={index} className="text-center">
                <item.icon className="h-12 w-12 text-yellow-400 mx-auto mb-4" />
                <div className="text-3xl font-bold text-white mb-2">{item.number}</div>
                <div className="text-gray-400">{item.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="section-padding bg-gradient-to-b from-gray-900 to-black">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <img 
                alt="Dr. Hj. Aris Yulia professional portrait in legal office"
                className="w-full h-auto rounded-2xl premium-shadow"
               src="https://horizons-cdn.hostinger.com/d5d08c61-42e6-49a8-b4a0-0c85649b6d78/dr.-aris-yulia-s.h.-m.kn_-7A0W1.webp" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <div>
                <h2 className="text-4xl md:text-5xl font-bold mb-4">
                  <span className="gold-gradient">Dr. Hj. Aris Yulia</span>
                </h2>
                <div className="text-xl text-gray-300 mb-6">S.H., M.Kn.</div>
                <div className="text-yellow-400 font-semibold mb-6">
                  Notaris & PPAT | Founder Kutamaya Legal & Notary Services
                </div>
              </div>

              <p className="text-gray-300 leading-relaxed text-lg">
                Dr. Hj. Aris Yulia, S.H., M.Kn., adalah seorang notaris dan PPAT berpengalaman dengan dedikasi tinggi dalam memberikan layanan hukum berkualitas. Dengan pendidikan doktor hukum dan pengalaman lebih dari 10 tahun, beliau telah membantu ribuan klien menyelesaikan berbagai permasalahan hukum dengan profesional dan terpercaya.
              </p>

              <p className="text-gray-300 leading-relaxed">
                Sebagai pendiri Kutamaya Legal & Notary Services, Dr. Hj. Aris Yulia, S.H., M.Kn. berkomitmen untuk menghadirkan layanan hukum dengan standar internasional di Sumedang, memberikan akses yang mudah bagi masyarakat untuk mendapatkan bantuan hukum yang berkualitas.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="glass-effect rounded-lg p-4">
                  <div className="text-yellow-400 font-semibold">Spesialisasi</div>
                  <div className="text-white">Hukum Kenotariatan & Pertanahan</div>
                </div>
                <div className="glass-effect rounded-lg p-4">
                  <div className="text-yellow-400 font-semibold">Pengalaman</div>
                  <div className="text-white">10+ Tahun</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-gradient-to-b from-black to-gray-900">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold text-white mb-8 flex items-center">
                <GraduationCap className="h-8 w-8 text-yellow-400 mr-3" />
                Pendidikan
              </h2>
              
              <div className="space-y-6">
                {education.map((edu, index) => (
                  <div key={index} className="glass-effect rounded-xl p-6">
                    <div className="flex justify-between items-start mb-3">
                      <h3 className="text-xl font-bold text-white">{edu.degree}</h3>
                      <span className="text-yellow-400 font-semibold">{edu.year}</span>
                    </div>
                    <div className="text-gray-300 mb-2">{edu.institution}</div>
                    <div className="text-gray-400 text-sm">{edu.specialization}</div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold text-white mb-8 flex items-center">
                <Award className="h-8 w-8 text-yellow-400 mr-3" />
                Sertifikasi & Keanggotaan
              </h2>
              
              <div className="space-y-4">
                {certifications.map((cert, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <CheckCircle className="h-6 w-6 text-yellow-400 mt-1 flex-shrink-0" />
                    <span className="text-gray-300">{cert}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-gradient-to-b from-gray-900 to-black">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="text-white">Nilai-Nilai</span>
              <span className="gold-gradient"> Kami</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Prinsip-prinsip yang menjadi fondasi dalam setiap layanan yang kami berikan
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center glass-effect rounded-2xl p-8"
              >
                <value.icon className="h-12 w-12 text-yellow-400 mx-auto mb-6" />
                <h3 className="text-xl font-bold text-white mb-4">{value.title}</h3>
                <p className="text-gray-300 leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-gradient-to-b from-black to-gray-900">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="glass-effect rounded-2xl p-8"
            >
              <div className="flex items-center mb-6">
                <Target className="h-8 w-8 text-yellow-400 mr-3" />
                <h2 className="text-3xl font-bold text-white">Misi Kami</h2>
              </div>
              <p className="text-gray-300 leading-relaxed text-lg">
                Memberikan layanan hukum berkualitas tinggi yang mudah diakses oleh masyarakat Sumedang dan sekitarnya, dengan mengutamakan profesionalisme, integritas, dan kepuasan klien dalam setiap aspek pelayanan.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="glass-effect rounded-2xl p-8"
            >
              <div className="flex items-center mb-6">
                <Eye className="h-8 w-8 text-yellow-400 mr-3" />
                <h2 className="text-3xl font-bold text-white">Visi Kami</h2>
              </div>
              <p className="text-gray-300 leading-relaxed text-lg">
                Menjadi firma hukum terdepan di Sumedang yang dikenal karena keunggulan layanan, inovasi dalam praktik hukum, dan kontribusi positif terhadap pembangunan hukum di Indonesia.
              </p>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
};

export default AboutPage;