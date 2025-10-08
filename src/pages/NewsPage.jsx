import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet';
import { Calendar, User, ArrowRight, Search, Filter } from 'lucide-react';

const NewsPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'Semua Artikel' },
    { id: 'regulasi', name: 'Update Regulasi' },
    { id: 'panduan', name: 'Panduan Hukum' },
    { id: 'berita', name: 'Berita Firma' },
  ];

  const newsArticles = [
    {
      id: 1,
      title: 'Memahami Peran Notaris dalam Transaksi Properti',
      excerpt: 'Notaris memegang peran krusial dalam memastikan legalitas dan keamanan transaksi jual beli properti. Pelajari lebih lanjut di sini.',
      date: '2025-10-03',
      author: 'Dr. Hj. Aris Yulia, S.H., M.Kn.',
      category: 'panduan',
      image: 'Legal documents and a gavel on a wooden desk',
      featured: true
    },
    {
      id: 2,
      title: 'Kutamaya Legal Services Membuka Kantor Baru di Jantung Sumedang',
      excerpt: 'Untuk meningkatkan aksesibilitas, kami dengan bangga mengumumkan pembukaan kantor baru kami yang lebih strategis dan modern.',
      date: '2025-09-28',
      author: 'Tim Redaksi',
      category: 'berita',
      image: 'Modern office building exterior with glass facade',
      featured: true
    },
    {
      id: 3,
      title: 'Update Terbaru PP No. 24 Tahun 2024 tentang Perizinan Elektronik',
      excerpt: 'Peraturan Pemerintah terbaru membawa perubahan signifikan bagi pelaku usaha. Pahami dampaknya untuk bisnis Anda.',
      date: '2025-09-15',
      author: 'Tim Legal Kutamaya',
      category: 'regulasi',
      image: 'Person working on a laptop with code on the screen',
      featured: false
    },
    {
      id: 4,
      title: 'Panduan Lengkap Pendirian PT untuk UMKM',
      excerpt: 'Mendirikan Perseroan Terbatas (PT) kini lebih mudah. Ikuti panduan langkah demi langkah untuk melegalkan usaha Anda.',
      date: '2025-09-05',
      author: 'Dr. Hj. Aris Yulia, S.H., M.Kn.',
      category: 'panduan',
      image: 'Small business owner smiling in their shop',
      featured: false
    },
  ];

  const filteredArticles = newsArticles.filter(article => {
    const matchesSearch = article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         article.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || article.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const featuredArticles = filteredArticles.filter(article => article.featured);
  const regularArticles = filteredArticles.filter(article => !article.featured);

  return (
    <>
      <Helmet>
        <title>Berita & Artikel Hukum - Kutamaya Legal & Notary Services</title>
        <meta name="description" content="Dapatkan berita terbaru, update regulasi, dan artikel panduan hukum dari para ahli di Kutamaya Legal & Notary Services." />
      </Helmet>

      <section className="pt-32 pb-20 bg-gradient-to-b from-black to-gray-900">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6 font-heading">
              <span className="text-white">Berita &</span>
              <span className="gold-gradient"> Artikel</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Informasi terbaru tentang perkembangan hukum, regulasi, dan insight dari para ahli hukum kami.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="max-w-4xl mx-auto"
          >
            <div className="flex flex-col md:flex-row gap-4 mb-8">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Cari artikel..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-yellow-400"
                />
              </div>
              
              <div className="relative">
                <Filter className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full md:w-auto pl-12 pr-8 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-yellow-400 appearance-none"
                >
                  {categories.map(category => (
                    <option key={category.id} value={category.id}>
                      {category.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {featuredArticles.length > 0 && (
        <section className="pb-16 bg-gradient-to-b from-gray-900 to-black">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="mb-12"
            >
              <h2 className="text-3xl font-bold text-white mb-8 font-heading">Artikel Unggulan</h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {featuredArticles.map((article, index) => (
                  <motion.article
                    key={article.id}
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="news-card group cursor-pointer"
                  >
                    <div className="aspect-video overflow-hidden">
                      <img alt={article.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" src="https://images.unsplash.com/photo-1595872018818-97555653a011" />
                    </div>
                    <div className="p-6">
                      <div className="flex items-center space-x-4 text-sm text-gray-400 mb-3">
                        <div className="flex items-center space-x-1"><Calendar className="h-4 w-4" /><span>{article.date}</span></div>
                        <div className="flex items-center space-x-1"><User className="h-4 w-4" /><span>{article.author}</span></div>
                      </div>
                      <h3 className="text-xl font-bold text-white mb-3 group-hover:text-yellow-400 transition-colors font-heading">{article.title}</h3>
                      <p className="text-gray-300 mb-4 leading-relaxed">{article.excerpt}</p>
                      <div className="flex items-center text-yellow-400 font-medium">
                        <span>Baca Selengkapnya</span><ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </motion.article>
                ))}
              </div>
            </motion.div>
          </div>
        </section>
      )}

      <section className="section-padding bg-black">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-white mb-8 font-heading">
              {featuredArticles.length > 0 ? 'Artikel Lainnya' : 'Semua Artikel'}
            </h2>
            {filteredArticles.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {regularArticles.map((article, index) => (
                  <motion.article
                    key={article.id}
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="news-card group cursor-pointer"
                  >
                    <div className="aspect-video overflow-hidden">
                      <img alt={article.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" src="https://images.unsplash.com/photo-1595872018818-97555653a011" />
                    </div>
                    <div className="p-6">
                      <div className="flex items-center space-x-4 text-sm text-gray-400 mb-3">
                        <div className="flex items-center space-x-1"><Calendar className="h-4 w-4" /><span>{article.date}</span></div>
                      </div>
                      <h3 className="text-lg font-bold text-white mb-3 group-hover:text-yellow-400 transition-colors line-clamp-2 font-heading">{article.title}</h3>
                      <p className="text-gray-300 mb-4 leading-relaxed text-sm line-clamp-3">{article.excerpt}</p>
                      <div className="flex items-center text-yellow-400 font-medium text-sm">
                        <span>Baca Selengkapnya</span><ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </motion.article>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-gray-400 text-lg">
                  Tidak ada artikel yang ditemukan untuk pencarian "{searchTerm}" dalam kategori "{categories.find(c => c.id === selectedCategory)?.name}".
                </p>
              </div>
            )}
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default NewsPage;