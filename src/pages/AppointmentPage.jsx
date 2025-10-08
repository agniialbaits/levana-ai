import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { Calendar, Clock, User, Phone, Mail, FileText, CheckCircle, ArrowRight, ArrowLeft } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';

const AppointmentPage = () => {
  const { toast } = useToast();
  const [currentStep, setCurrentStep] = useState(1);
  const [appointmentData, setAppointmentData] = useState({
    serviceType: '',
    urgency: '',
    consultationType: '',
    date: '',
    time: '',
    name: '',
    email: '',
    phone: '',
    description: ''
  });

  const serviceTypes = [
    { id: 'notaris', name: 'Layanan Kenotariatan', icon: FileText },
    { id: 'ppat', name: 'Layanan Pertanahan/PPAT', icon: FileText },
    { id: 'konsultasi', name: 'Konsultasi Hukum', icon: User },
    { id: 'investment', name: 'Investment Advisory', icon: FileText },
    { id: 'litigasi', name: 'Dukungan Litigasi', icon: FileText },
    { id: 'corporate', name: 'Corporate Legal', icon: FileText }
  ];

  const urgencyLevels = [
    { id: 'normal', name: 'Normal', description: 'Jadwal Fleksibel', color: 'bg-green-600' },
    { id: 'urgent', name: 'Penting', description: 'Dalam Minggu Ini', color: 'bg-yellow-600' },
    { id: 'critical', name: 'Sangat Penting', description: '1-2 Hari Kedepan', color: 'bg-red-600' }
  ];

  const consultationTypes = [
    { id: 'in-person', name: 'Tatap Muka', description: 'Di kantor kami' },
    { id: 'video-call', name: 'Video Call', description: 'Via Zoom/Google Meet' },
    { id: 'phone-call', name: 'Telepon', description: 'Kami akan menelepon Anda' }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setAppointmentData(prev => ({ ...prev, [name]: value }));
  };

  const handleSelect = (name, value) => {
    setAppointmentData(prev => ({ ...prev, [name]: value }));
  };

  const nextStep = () => {
    if (currentStep < 4) {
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
    const appointments = JSON.parse(localStorage.getItem('appointments')) || [];
    appointments.push(appointmentData);
    localStorage.setItem('appointments', JSON.stringify(appointments));

    toast({
      title: "Janji Temu Terkirim!",
      description: "Terima kasih! Tim kami akan mengkonfirmasi jadwal Anda melalui email.",
    });
    setCurrentStep(4);
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <motion.div initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} className="space-y-8">
            <h2 className="text-2xl font-bold text-white font-heading">Pilih Layanan & Urgensi</h2>
            <div>
              <h3 className="text-lg font-semibold text-yellow-400 mb-4">Jenis Layanan</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {serviceTypes.map(service => (
                  <button
                    key={service.id}
                    onClick={() => handleSelect('serviceType', service.id)}
                    className={`p-4 rounded-lg border-2 transition-all ${appointmentData.serviceType === service.id ? 'border-yellow-400 bg-yellow-400/10' : 'border-gray-700 hover:border-yellow-400'}`}
                  >
                    <service.icon className="h-8 w-8 mx-auto mb-2 text-yellow-400" />
                    <span className="text-sm font-medium text-white">{service.name}</span>
                  </button>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-yellow-400 mb-4">Tingkat Urgensi</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {urgencyLevels.map(level => (
                  <button
                    key={level.id}
                    onClick={() => handleSelect('urgency', level.id)}
                    className={`p-4 rounded-lg border-2 transition-all ${appointmentData.urgency === level.id ? 'border-yellow-400 bg-yellow-400/10' : 'border-gray-700 hover:border-yellow-400'}`}
                  >
                    <div className={`w-4 h-4 rounded-full ${level.color} mb-2`}></div>
                    <div className="font-semibold text-white">{level.name}</div>
                    <div className="text-sm text-gray-400">{level.description}</div>
                  </button>
                ))}
              </div>
            </div>
            <button onClick={nextStep} disabled={!appointmentData.serviceType || !appointmentData.urgency} className="btn-primary w-full flex items-center justify-center disabled:opacity-50">
              Lanjut <ArrowRight className="h-5 w-5 ml-2" />
            </button>
          </motion.div>
        );
      case 2:
        return (
          <motion.div initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} className="space-y-8">
            <h2 className="text-2xl font-bold text-white font-heading">Pilih Metode & Jadwal</h2>
            <div>
              <h3 className="text-lg font-semibold text-yellow-400 mb-4">Metode Konsultasi</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {consultationTypes.map(type => (
                  <button
                    key={type.id}
                    onClick={() => handleSelect('consultationType', type.id)}
                    className={`p-4 rounded-lg border-2 transition-all ${appointmentData.consultationType === type.id ? 'border-yellow-400 bg-yellow-400/10' : 'border-gray-700 hover:border-yellow-400'}`}
                  >
                    <div className="font-semibold text-white">{type.name}</div>
                    <div className="text-sm text-gray-400">{type.description}</div>
                  </button>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-gray-300 mb-2">Tanggal</label>
                <input type="date" name="date" value={appointmentData.date} onChange={handleInputChange} className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-yellow-400" />
              </div>
              <div>
                <label className="block text-gray-300 mb-2">Waktu</label>
                <input type="time" name="time" value={appointmentData.time} onChange={handleInputChange} className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-yellow-400" />
              </div>
            </div>
            <div className="flex gap-4">
              <button onClick={prevStep} className="btn-secondary w-full flex items-center justify-center">
                <ArrowLeft className="h-5 w-5 mr-2" /> Kembali
              </button>
              <button onClick={nextStep} disabled={!appointmentData.consultationType || !appointmentData.date || !appointmentData.time} className="btn-primary w-full flex items-center justify-center disabled:opacity-50">
                Lanjut <ArrowRight className="h-5 w-5 ml-2" />
              </button>
            </div>
          </motion.div>
        );
      case 3:
        return (
          <motion.div initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
            <h2 className="text-2xl font-bold text-white font-heading">Informasi Kontak</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <input type="text" name="name" placeholder="Nama Lengkap *" value={appointmentData.name} onChange={handleInputChange} required className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-yellow-400" />
                <input type="email" name="email" placeholder="Email *" value={appointmentData.email} onChange={handleInputChange} required className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-yellow-400" />
              </div>
              <input type="tel" name="phone" placeholder="Nomor Telepon" value={appointmentData.phone} onChange={handleInputChange} className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-yellow-400" />
              <textarea name="description" placeholder="Deskripsi singkat masalah hukum Anda..." value={appointmentData.description} onChange={handleInputChange} rows={4} className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-yellow-400 resize-none" />
              <div className="flex gap-4">
                <button type="button" onClick={prevStep} className="btn-secondary w-full flex items-center justify-center">
                  <ArrowLeft className="h-5 w-5 mr-2" /> Kembali
                </button>
                <button type="submit" className="btn-primary w-full flex items-center justify-center">
                  Kirim Permintaan <ArrowRight className="h-5 w-5 ml-2" />
                </button>
              </div>
            </form>
          </motion.div>
        );
      case 4:
        return (
          <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} className="text-center space-y-6">
            <CheckCircle className="h-24 w-24 text-green-500 mx-auto" />
            <h2 className="text-3xl font-bold text-white font-heading">Permintaan Terkirim!</h2>
            <p className="text-gray-300 max-w-md mx-auto">
              Terima kasih telah membuat janji temu. Tim kami akan segera menghubungi Anda untuk konfirmasi jadwal melalui email <span className="font-bold text-yellow-400">{appointmentData.email}</span>.
            </p>
            <button onClick={() => { setCurrentStep(1); setAppointmentData({ serviceType: '', urgency: '', consultationType: '', date: '', time: '', name: '', email: '', phone: '', description: '' }); }} className="btn-primary">
              Buat Janji Baru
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
        <title>Buat Janji Temu - Kutamaya Legal & Notary Services</title>
        <meta name="description" content="Jadwalkan konsultasi hukum Anda dengan Kutamaya Legal & Notary Services. Pilih layanan, metode, dan waktu yang sesuai dengan kebutuhan Anda." />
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
              <span className="text-white">Buat Janji</span>
              <span className="gold-gradient"> Temu</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Jadwalkan konsultasi Anda dalam beberapa langkah mudah.
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto glass-effect rounded-2xl p-8 md:p-12">
            {currentStep < 4 && (
              <div className="flex justify-between items-center mb-8">
                {[1, 2, 3].map(step => (
                  <React.Fragment key={step}>
                    <div className="flex items-center">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all ${currentStep >= step ? 'bg-yellow-400 text-black' : 'bg-gray-700 text-white'}`}>
                        {currentStep > step ? <CheckCircle /> : step}
                      </div>
                      <div className={`ml-3 text-sm font-medium hidden md:block ${currentStep >= step ? 'text-white' : 'text-gray-400'}`}>
                        {step === 1 && 'Layanan'}
                        {step === 2 && 'Jadwal'}
                        {step === 3 && 'Kontak'}
                      </div>
                    </div>
                    {step < 3 && <div className={`flex-1 h-1 mx-4 rounded ${currentStep > step ? 'bg-yellow-400' : 'bg-gray-700'}`}></div>}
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

export default AppointmentPage;