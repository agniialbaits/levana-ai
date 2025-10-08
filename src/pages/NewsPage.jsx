import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { useNavigate } from 'react-router-dom';
import { Calendar, User, ArrowRight, Search, Filter, ChevronDown } from 'lucide-react';
import { newsArticles, categories } from '@/data/newsData';

const NewsPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const navigate = useNavigate();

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
            <div className="flex flex-col md:flex-row gap-4 mb-8 p-6 bg-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-xl shadow-2xl">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400 z-10" />
                <input
                  type="text"
                  placeholder="Cari artikel..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-12 py-3 bg-gray-800/90 border border-gray-600/50 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-yellow-400 focus:ring-2 focus:ring-yellow-400/20 transition-all duration-300 hover:border-yellow-400/50 hover:bg-gray-700/90 backdrop-blur-sm shadow-lg"
                />
                {/* Search clear button */}
                {searchTerm && (
                  <button
                    onClick={() => setSearchTerm('')}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-yellow-400 transition-colors duration-200 p-1 rounded-full hover:bg-gray-700/50"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-4 h-4">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                )}
              </div>
              
              <div className="relative">
                <Filter className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400 z-10" />
                <div className="relative">
                  <button
                    onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                    className="w-full md:w-auto min-w-[200px] pl-12 pr-12 py-3 bg-gray-800/90 border border-gray-600/50 rounded-lg text-white focus:outline-none focus:border-yellow-400 focus:ring-2 focus:ring-yellow-400/20 transition-all duration-300 hover:border-yellow-400/50 hover:bg-gray-700/90 backdrop-blur-sm shadow-lg flex items-center justify-between"
                  >
                    <span className="text-left">
                      {categories.find(cat => cat.id === selectedCategory)?.name || 'Semua Artikel'}
                    </span>
                    <ChevronDown 
                      className={`w-4 h-4 text-yellow-400 transition-transform duration-200 ${
                        isDropdownOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  
                  {isDropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -10, scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                      className="absolute top-full left-0 right-0 mt-2 bg-gray-800/95 border border-gray-600/50 rounded-lg shadow-2xl backdrop-blur-md z-20 overflow-hidden"
                    >
                      {categories.map((category, index) => (
                        <button
                          key={category.id}
                          onClick={() => {
                            setSelectedCategory(category.id);
                            setIsDropdownOpen(false);
                          }}
                          className={`w-full px-4 py-3 text-left hover:bg-yellow-400/10 hover:text-yellow-400 transition-all duration-200 ${
                            selectedCategory === category.id 
                              ? 'bg-yellow-400/20 text-yellow-400 border-l-4 border-yellow-400' 
                              : 'text-white'
                          } ${index !== categories.length - 1 ? 'border-b border-gray-700/50' : ''}`}
                        >
                          {category.name}
                        </button>
                      ))}
                    </motion.div>
                  )}
                </div>
                
                {/* Backdrop to close dropdown when clicking outside */}
                {isDropdownOpen && (
                  <div 
                    className="fixed inset-0 z-10" 
                    onClick={() => setIsDropdownOpen(false)}
                  />
                )}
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
                    onClick={() => navigate(`/news/${article.id}`)}
                  >
                    <div className="aspect-video overflow-hidden">
                      <img alt={article.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" src={article.image} />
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
                    onClick={() => navigate(`/news/${article.id}`)}
                  >
                    <div className="aspect-video overflow-hidden">
                      <img alt={article.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" src={article.image} />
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