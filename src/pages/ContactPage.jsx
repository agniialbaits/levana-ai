import React, { useState } from "react";
import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  MessageCircle,
  Calendar,
  Navigation,
} from "lucide-react";
import { SiWhatsapp } from 'react-icons/si';
import { useToast } from "@/components/ui/use-toast";

const ContactPage = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
    serviceType: "",
  });

  const serviceTypes = [
    "Layanan Kenotariatan",
    "Layanan Pertanahan/PPAT",
    "Konsultasi Hukum",
    "Investment Advisory",
    "Dukungan Litigasi",
    "Corporate Legal Services",
    "Lainnya",
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    toast({
      title: "Pesan Terkirim!",
      description:
        "Terima kasih atas pesan Anda. Tim kami akan menghubungi Anda dalam 24 jam.",
    });
    setFormData({
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
      serviceType: "",
    });
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: "Alamat Kantor",
      details: [
        "Jl. Kutamaya Ruko Perum GHI Blok A Nomor 03A",
        "Kelurahan Kotakulon, Kecamatan Sumedang Selatan",
        "Sumedang, Jawa Barat 45311, Indonesia",
      ],
    },
    { icon: Phone, title: "Telepon", details: [" +6281122268888"] },
    { icon: Mail, title: "Email", details: ["arisyulia.notaris@gmail.com"] },
    {
      icon: Clock,
      title: "Jam Operasional",
      details: [
        "Senin - Jumat: 08:00 - 17:00",
        "Sabtu: 08:00 - 12:00",
        "Minggu & Hari Libur: Tutup (dengan perjanjian)",
      ],
    },
  ];

  return (
    <>
      <Helmet>
        <title>Kontak Kami - Kutamaya Legal & Notary Services</title>
        <meta
          name="description"
          content="Hubungi Kutamaya Legal & Notary Services di Sumedang untuk konsultasi hukum. Alamat: Jl. Kutamaya Ruko Perum GHI Blok A Nomor 03A. Telepon: +62 811-222-6888."
        />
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
              <span className="text-white">Hubungi</span>
              <span className="gold-gradient"> Kami</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Siap membantu Anda dengan solusi hukum terbaik. Jadwalkan
              konsultasi atau kirimkan pertanyaan Anda.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="section-padding bg-gradient-to-b from-gray-900 to-black">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold text-white mb-8 font-heading">
                Kirim Pesan
              </h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-yellow-400"
                    placeholder="Nama Lengkap *"
                  />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-yellow-400"
                    placeholder="Email *"
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-yellow-400"
                    placeholder="Nomor Telepon"
                  />
                  <select
                    name="serviceType"
                    value={formData.serviceType}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-yellow-400"
                  >
                    <option value="">Pilih Jenis Layanan</option>
                    {serviceTypes.map((service, index) => (
                      <option key={index} value={service}>
                        {service}
                      </option>
                    ))}
                  </select>
                </div>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-yellow-400"
                  placeholder="Subjek Pesan *"
                />
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  rows={6}
                  className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-yellow-400 resize-none"
                  placeholder="Jelaskan kebutuhan hukum Anda... *"
                />
                <button
                  type="submit"
                  className="btn-primary w-full flex items-center justify-center"
                >
                  <Send className="h-5 w-5 mr-2" /> Kirim Pesan
                </button>
              </form>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <h2 className="text-3xl font-bold text-white mb-8 font-heading">
                Informasi Kontak
              </h2>
              {contactInfo.map((info, index) => (
                <div key={index} className="glass-effect rounded-xl p-6">
                  <div className="flex items-start space-x-4">
                    <info.icon className="h-6 w-6 text-yellow-400 mt-1 flex-shrink-0" />
                    <div>
                      <h3 className="text-white font-semibold text-lg mb-3 font-heading">
                        {info.title}
                      </h3>
                      <div className="space-y-1">
                        {info.details.map((detail, idx) => {
                          const text = String(detail).trim();
                          // sanitize phone for wa.me link (digits only, remove leading +)
                          const digits = text.replace(/\D/g, "");
                          return (
                            <p
                              key={idx}
                              className="text-gray-300 flex items-center justify-between"
                            >
                              <span>{text}</span>
                              {info.title === "Telepon" && (
                                <a
                                  className="ml-4 text-yellow-400 hover:opacity-90">
                                  <SiWhatsapp className="h-5 w-5 text-yellow-400" aria-hidden />
                                </a>
                              )}
                            </p>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
              <div className="glass-effect rounded-xl p-6">
                <h3 className="text-white font-semibold text-lg mb-4 flex items-center font-heading">
                  <Navigation className="h-5 w-5 text-yellow-400 mr-2" /> Lokasi
                  Kantor
                </h3>
                <div className="aspect-video bg-gray-800 rounded-lg flex items-center justify-center">
                  {/* <img alt="Map location of Kutamaya Legal Services office in Sumedang" className="w-full h-full object-cover rounded-lg" src="https://images.unsplash.com/photo-1701318533986-46283d17254b" /> */}
                  <iframe
                    className="w-full h-full rounded-lg"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1980.669680288092!2d107.91607674319401!3d-6.849861642319078!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e68d123542b95ff%3A0x7ddd16d54686cc5a!2sPerum%20GHI%20Islamic%20Center!5e0!3m2!1sid!2sid!4v1759911253626!5m2!1sid!2sid"
                    frameBorder="0"
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Lokasi Kutamaya Legal"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ContactPage;
