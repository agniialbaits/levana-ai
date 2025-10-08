import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { MessageCircle, Video, Phone, Send, CheckCircle, ArrowRight, ArrowLeft } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';

const ConsultationPage = () => {
  const { toast } = useToast();
  const [currentStep, setCurrentStep] = useState(1);
  const [consultationData, setConsultationData] = useState({
    consultationType: '',
    topic: '',
    name: '',
    email: '',
    description: ''
  });

  const consultationTypes = [
    { id: 'chat', name: 'Live Chat', icon: MessageCircle, description: 'Konsultasi cepat via teks' },
    { id: 'video', name: 'Video Call', icon: Video, description: 'Diskusi tatap muka online' },
    { id: 'phone', name: 'Telepon', icon: Phone, description: 'Bicara langsung dengan tim kami' }
  ];

  const topics = [
    'Hukum Keluarga',
    'Hukum Properti',
    'Hukum Bisnis',
    'Sengketa',
    'Perjanjian',
    'Lainnya'
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setConsultationData(prev => ({ ...prev, [name]: value }));
  };

  const handleSelect = (name, value) => {
    setConsultationData(prev => ({ ...prev, [name]: value }));
  };

  const nextStep = () => {
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    toast({
      title: "Konsultasi Dimulai!",
      description: "Terima kasih! Tim kami akan segera menghubungi Anda sesuai metode yang dipilih.",
    });
    setCurrentStep(3);
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <motion.div initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} className="space-y-8">
            <h2 className="text-2xl font-bold text-white font-heading">Pilih Metode & Topik Konsultasi</h2>
            <div>
              <h3 className="text-lg font-semibold text-yellow-400 mb-4">Metode Konsultasi</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {consultationTypes.map(type => (
                  <button
                    key={type.id}
                    onClick={() => handleSelect('consultationType', type.id)}
                    className={`p-6 rounded-lg border-2 transition-all ${consultationData.consultationType === type.id ? 'border-yellow-400 bg-yellow-400/10' : 'border-gray-700 hover:border-yellow-400'}`}
                  >
                    <type.icon className="h-10 w-10 mx-auto mb-3 text-yellow-400" />
                    <div className="font-semibold text-white">{type.name}</div>
                    <div className="text-sm text-gray-400">{type.description}</div>
                  </button>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-yellow-400 mb-4">Topik Konsultasi</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {topics.map(topic => (
                  <button
                    key={topic}
                    onClick={() => handleSelect('topic', topic)}
                    className={`p-3 rounded-lg border-2 transition-all ${consultationData.topic === topic ? 'border-yellow-400 bg-yellow-400/10' : 'border-gray-700 hover:border-yellow-400'}`}
                  >
                    <span className="text-sm font-medium text-white">{topic}</span>
                  </button>
                ))}
              </div>
            </div>
            <button onClick={nextStep} disabled={!consultationData.consultationType || !consultationData.topic} className="btn-primary w-full flex items-center justify-center disabled:opacity-50">
              Lanjut <ArrowRight className="h-5 w-5 ml-2" />
            </button>
          </motion.div>
        );
      case 2:
        return (
          <motion.div initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
            <h2 className="text-2xl font-bold text-white font-heading">Informasi Anda</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <input type="text" name="name" placeholder="Nama Lengkap *" value={consultationData.name} onChange={handleInputChange} required className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-yellow-400" />
                <input type="email" name="email" placeholder="Email *" value={consultationData.email} onChange={handleInputChange} required className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-yellow-400" />
              </div>
              <textarea name="description" placeholder="Jelaskan pertanyaan atau masalah Anda secara singkat..." value={consultationData.description} onChange={handleInputChange} rows={5} className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-yellow-400 resize-none" />
              <div className="flex gap-4">
                <button type="button" onClick={prevStep} className="btn-secondary w-full flex items-center justify-center">
                  <ArrowLeft className="h-5 w-5 mr-2" /> Kembali
                </button>
                <button type="submit" className="btn-primary w-full flex items-center justify-center">
                  Mulai Konsultasi <Send className="h-5 w-5 ml-2" />
                </button>
              </div>
            </form>
          </motion.div>
        );
      case 3:
        return (
          <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} className="text-center space-y-6">
            <CheckCircle className="h-24 w-24 text-green-500 mx-auto" />
            <h2 className="text-3xl font-bold text-white font-heading">Konsultasi Siap Dimulai!</h2>
            <p className="text-gray-300 max-w-md mx-auto">
              Terima kasih! Tim kami akan segera menghubungi Anda melalui <span className="font-bold text-yellow-400">{consultationData.consultationType}</span> untuk memulai sesi konsultasi Anda.
            </p>
            <button onClick={() => setCurrentStep(1)} className="btn-primary">
              Mulai Konsultasi Baru
            </button>
          </motion.div>
        );
      default:
        return null;
    }
  };

  return (
    <>
      <Helmet>
        <title>Konsultasi Cepat - Kutamaya Legal & Notary Services</title>
        <meta name="description" content="Mulai konsultasi hukum cepat dengan tim ahli Kutamaya Legal & Notary Services. Pilih metode konsultasi yang paling nyaman untuk Anda." />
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
              <span className="text-white">Konsultasi</span>
              <span className="gold-gradient"> Cepat</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Dapatkan jawaban atas pertanyaan hukum Anda dengan cepat dan mudah.
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto glass-effect rounded-2xl p-8 md:p-12">
            {currentStep < 3 && (
              <div className="flex justify-around items-center mb-8">
                {[1, 2].map(step => (
                  <React.Fragment key={step}>
                    <div className="flex items-center">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all ${currentStep >= step ? 'bg-yellow-400 text-black' : 'bg-gray-700 text-white'}`}>
                        {currentStep > step ? <CheckCircle /> : step}
                      </div>
                      <div className={`ml-3 text-sm font-medium hidden md:block ${currentStep >= step ? 'text-white' : 'text-gray-400'}`}>
                        {step === 1 && 'Metode'}
                        {step === 2 && 'Detail'}
                      </div>
                    </div>
                    {step < 2 && <div className={`flex-1 h-1 mx-4 rounded ${currentStep > step ? 'bg-yellow-400' : 'bg-gray-700'}`}></div>}
                  </React.Fragment>
                ))}
              </div>
            )}
            {renderStep()}
          </div>
        </div>
      </section>
    </>
  );
};

export default ConsultationPage;