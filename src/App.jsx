import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Helmet, HelmetProvider } from 'react-helmet-async';
import { Toaster } from '@/components/ui/toaster';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import HomePage from '@/pages/HomePage';
import ServicesPage from '@/pages/ServicesPage';
import ServiceDetailPage from '@/pages/ServiceDetailPage';
import AboutPage from '@/pages/AboutPage';
import NewsPage from '@/pages/NewsPage';
import NewsDetailPage from '@/pages/NewsDetailPage';
import ContactPage from '@/pages/ContactPage';
import AppointmentPage from '@/pages/AppointmentPage';
import ConsultationPage from '@/pages/ConsultationPage';

function App() {
  return (
    <HelmetProvider>
      <Router>
        <div className="min-h-screen bg-black">
        <Helmet>
          <title>Kutamaya Legal & Notary Services - Solusi Hukum Terpercaya</title>
          <meta name="description" content="Dipandu oleh Dr. Hj. Aris Yulia, S.H., M.Kn., Notaris/PPAT dengan pengalaman lebih dari 10 tahun. Kami menyediakan layanan hukum, kenotariatan, dan pertanahan yang aman dan terpercaya." />
          <meta name="keywords" content="notaris sumedang, PPAT sumedang, konsultasi hukum, layanan legal, kutamaya legal, aris yulia" />
          <meta property="og:title" content="Kutamaya Legal & Notary Services - Solusi Hukum Terpercaya" />
          <meta property="og:description" content="Layanan Hukum, Legal & Kenotariatan Yang Aman & Terpercaya di Sumedang." />
          <meta property="og:type" content="website" />
          <link rel="canonical" href="https://kutamayalegal.com" />
        </Helmet>
        
        <Navbar />
        
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/layanan" element={<ServicesPage />} />
            <Route path="/layanan/:serviceId" element={<ServiceDetailPage />} />
            <Route path="/tentang-kami" element={<AboutPage />} />
            <Route path="/berita" element={<NewsPage />} />
            <Route path="/berita/:id" element={<NewsDetailPage />} />
            <Route path="/news" element={<NewsPage />} />
            <Route path="/news/:id" element={<NewsDetailPage />} />
            <Route path="/kontak" element={<ContactPage />} />
            <Route path="/buat-janji" element={<AppointmentPage />} />
            <Route path="/konsultasi" element={<ConsultationPage />} />
          </Routes>
        </main>
        
        <Footer />
        <Toaster />
        </div>
      </Router>
    </HelmetProvider>
  );
}

export default App;