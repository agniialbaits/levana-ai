import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { Calendar, User, ArrowLeft, Share2, Clock } from 'lucide-react';
import { newsArticles } from '@/data/newsData';

const NewsDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // Find the article by ID
  const article = newsArticles.find(article => article.id === parseInt(id));

  // If article not found, show 404
  if (!article) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-white mb-4">Artikel Tidak Ditemukan</h1>
          <p className="text-gray-400 mb-6">Artikel yang Anda cari tidak tersedia.</p>
          <button
            onClick={() => navigate('/news')}
            className="bg-yellow-400 text-black px-6 py-3 rounded-lg font-medium hover:bg-yellow-300 transition-colors"
          >
            Kembali ke Berita
          </button>
        </div>
      </div>
    );
  }

  // Get category name
  const getCategoryName = (category) => {
    const categories = {
      'regulasi': 'Update Regulasi',
      'panduan': 'Panduan Hukum',
      'berita': 'Berita Firma'
    };
    return categories[category] || category;
  };

  // Get related articles (same category, excluding current article)
  const relatedArticles = newsArticles
    .filter(a => a.category === article.category && a.id !== article.id)
    .slice(0, 3);

  return (
    <>
      <Helmet>
        <title>{article.title} - Kutamaya Legal & Notary Services</title>
        <meta name="description" content={article.excerpt} />
      </Helmet>

      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-to-b from-black to-gray-900">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-8"
          >
            <button
              onClick={() => navigate('/news')}
              className="flex items-center text-yellow-400 hover:text-yellow-300 transition-colors mb-6"
            >
              <ArrowLeft className="h-5 w-5 mr-2" />
              Kembali ke Berita
            </button>

            <div className="mb-6">
              <span className="inline-block bg-yellow-400 text-black px-3 py-1 rounded-full text-sm font-medium mb-4">
                {getCategoryName(article.category)}
              </span>
            </div>

            <h1 className="text-3xl md:text-5xl font-bold text-white mb-6 font-heading leading-tight">
              {article.title}
            </h1>

            <div className="flex flex-wrap items-center gap-6 text-gray-400 mb-8">
              <div className="flex items-center space-x-2">
                <Calendar className="h-5 w-5" />
                <span>{article.date}</span>
              </div>
              <div className="flex items-center space-x-2">
                <User className="h-5 w-5" />
                <span>{article.author}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="h-5 w-5" />
                <span>5 min read</span>
              </div>
            </div>

            <p className="text-xl text-gray-300 leading-relaxed max-w-4xl">
              {article.excerpt}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Featured Image */}
      <section className="bg-gray-900">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="aspect-video overflow-hidden rounded-lg"
          >
            <img
              src={article.image}
              alt={article.title}
              className="w-full h-full object-cover"
            />
          </motion.div>
        </div>
      </section>

      {/* Article Content */}
      <section className="py-16 bg-gradient-to-b from-gray-900 to-black">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="prose prose-lg prose-invert max-w-none"
              dangerouslySetInnerHTML={{ __html: article.content }}
              style={{
                color: '#e5e7eb',
                lineHeight: '1.8'
              }}
            />

            {/* Share Section */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="mt-12 pt-8 border-t border-gray-700"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">Bagikan Artikel</h3>
                  <p className="text-gray-400">Sebarkan informasi berguna ini kepada yang lain</p>
                </div>
                <button className="flex items-center space-x-2 bg-yellow-400 text-black px-4 py-2 rounded-lg hover:bg-yellow-300 transition-colors">
                  <Share2 className="h-4 w-4" />
                  <span>Share</span>
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Related Articles */}
      {relatedArticles.length > 0 && (
        <section className="py-16 bg-black">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold text-white mb-8 font-heading">Artikel Terkait</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {relatedArticles.map((relatedArticle, index) => (
                  <motion.article
                    key={relatedArticle.id}
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="news-card group cursor-pointer"
                    onClick={() => navigate(`/news/${relatedArticle.id}`)}
                  >
                    <div className="aspect-video overflow-hidden">
                      <img
                        alt={relatedArticle.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        src={relatedArticle.image}
                      />
                    </div>
                    <div className="p-6">
                      <div className="flex items-center space-x-4 text-sm text-gray-400 mb-3">
                        <div className="flex items-center space-x-1">
                          <Calendar className="h-4 w-4" />
                          <span>{relatedArticle.date}</span>
                        </div>
                      </div>
                      <h3 className="text-lg font-bold text-white mb-3 group-hover:text-yellow-400 transition-colors line-clamp-2 font-heading">
                        {relatedArticle.title}
                      </h3>
                      <p className="text-gray-300 mb-4 leading-relaxed text-sm line-clamp-3">
                        {relatedArticle.excerpt}
                      </p>
                      <div className="flex items-center text-yellow-400 font-medium text-sm">
                        <span>Baca Selengkapnya</span>
                        <ArrowLeft className="h-4 w-4 ml-2 rotate-180 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </motion.article>
                ))}
              </div>
            </motion.div>
          </div>
        </section>
      )}

      {/* Custom Styles for Article Content */}
      <style jsx>{`
        .prose h3 {
          color: #fbbf24;
          font-size: 1.5rem;
          font-weight: 700;
          margin-top: 2rem;
          margin-bottom: 1rem;
          font-family: inherit;
        }
        
        .prose p {
          margin-bottom: 1.5rem;
          color: #e5e7eb;
        }
        
        .prose ul, .prose ol {
          margin: 1.5rem 0;
          padding-left: 2rem;
        }
        
        .prose li {
          margin-bottom: 0.5rem;
          color: #e5e7eb;
        }
        
        .prose strong {
          color: #fbbf24;
          font-weight: 600;
        }
        
        .article-content {
          font-size: 1.125rem;
          line-height: 1.8;
        }
      `}</style>
    </>
  );
};

export default NewsDetailPage;