import React from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Send, MessageCircle, ChevronRight, CornerDownRight } from 'lucide-react';

const Contact = () => {
  return (
    <div className="pt-20">
      {/* Hero / Contact Header */}
      <section className="bg-white py-24">
        <div className="container grid lg:grid-cols-2 gap-20 items-end">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest mb-6">
              HUBUNGI KAMI
            </span>
            <h1 className="text-5xl md:text-7xl font-extrabold text-secondary leading-tight mb-8">
              Solusi Teknis <br />
              <span className="text-primary italic animate-pulse">Tanpa Batas.</span>
            </h1>
            <p className="text-lg text-secondary-light leading-relaxed max-w-xl">
              Tim ahli kami siap membantu kebutuhan industri dan konstruksi Anda dengan presisi teknis yang unggul.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="hidden lg:flex flex-col gap-4 p-8 border-l-4 border-primary/20 bg-gray-50 rounded-r-3xl"
          >
            <h4 className="text-xl font-bold text-secondary mb-2">Punya pertanyaan mendesak?</h4>
            <p className="text-secondary-light leading-relaxed">
              Kami biasanya merespons dalam waktu kurang dari 2 jam selama jam operasional kerja (08:00 - 17:00).
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Contact Section */}
      <section className="py-24 bg-surface relative overflow-hidden">
        <div className="container">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Contact Info Cards */}
            <div className="flex flex-col gap-8">
              {[
                { icon: <Phone />, title: 'Telepon', text: '+62 21 5550 1234', text2: '+62 811 2345 6789' },
                { icon: <Mail />, title: 'Email', text: 'info@sumberrejeki.com', text2: 'sales@sumberrejeki.com' },
                { icon: <MapPin />, title: 'Alamat', text: 'Kawasan Industri Jababeka, Jl. Jababeka Raya No. 45, Cikarang, Bekasi, Jawa Barat 17530' },
              ].map((item, idx) => (
                <motion.div 
                    key={idx}
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className="p-8 bg-white rounded-3xl shadow-sm border border-gray-100 hover:border-primary/20 transition-all group flex gap-6"
                >
                    <div className="w-14 h-14 bg-gray-50 group-hover:bg-primary-light flex items-center justify-center rounded-2xl text-primary transition-all group-hover:rotate-6">
                        {React.cloneElement(item.icon, { size: 28 })}
                    </div>
                    <div>
                        <h4 className="text-xl font-bold text-secondary mb-3">{item.title}</h4>
                        <p className="text-secondary-light leading-relaxed font-medium">{item.text}</p>
                        {item.text2 && <p className="text-secondary-light leading-relaxed font-medium">{item.text2}</p>}
                    </div>
                </motion.div>
              ))}
            </div>

            {/* Contact Form */}
            <motion.div 
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="lg:col-span-2 p-10 md:p-14 bg-white rounded-[3rem] shadow-2xl shadow-primary/5 border border-gray-100 relative group"
            >
                <form className="grid md:grid-cols-2 gap-8 relative z-10">
                    <div className="space-y-4">
                        <label className="text-xs font-bold uppercase tracking-widest text-secondary/60">NAMA LENGKAP</label>
                        <input type="text" placeholder="John Doe" className="w-full px-6 py-4 bg-gray-50 border-transparent focus:bg-white focus:border-primary border border-2 rounded-2xl outline-none transition-all" />
                    </div>
                    <div className="space-y-4">
                        <label className="text-xs font-bold uppercase tracking-widest text-secondary/60">EMAIL BISNIS</label>
                        <input type="email" placeholder="john@perusahaan.com" className="w-full px-6 py-4 bg-gray-50 border-transparent focus:bg-white focus:border-primary border border-2 rounded-2xl outline-none transition-all" />
                    </div>
                    <div className="md:col-span-2 space-y-4">
                        <label className="text-xs font-bold uppercase tracking-widest text-secondary/60">SUBJEK INKUIRI</label>
                        <select className="w-full px-6 py-4 bg-gray-50 border-transparent focus:bg-white focus:border-primary border border-2 rounded-2xl outline-none transition-all appearance-none cursor-pointer">
                            <option>Konsultasi Proyek Baru</option>
                            <option>Informasi Harga Material</option>
                            <option>Kerjasama Vendor</option>
                            <option>Lainnya</option>
                        </select>
                    </div>
                    <div className="md:col-span-2 space-y-4">
                        <label className="text-xs font-bold uppercase tracking-widest text-secondary/60">PESAN ANDA</label>
                        <textarea rows={6} placeholder="Jelaskan kebutuhan teknis Anda..." className="w-full px-6 py-4 bg-gray-50 border-transparent focus:bg-white focus:border-primary border border-2 rounded-2xl outline-none transition-all resize-none"></textarea>
                    </div>
                    <div className="md:col-span-2">
                        <button type="submit" className="w-full bg-primary hover:bg-primary-dark text-white px-10 py-5 rounded-2xl font-extrabold text-xl shadow-xl shadow-primary/20 transition-all flex items-center justify-center gap-3 transform hover:translate-y-[-4px]">
                            Kirim Pesan <Send size={24} className="rotate-45" />
                        </button>
                    </div>
                </form>
                {/* Background Decor */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* WhatsApp Quick Response */}
      <section className="py-24">
        <div className="container">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="flex flex-col md:flex-row items-center justify-between gap-12 p-12 md:p-20 bg-secondary rounded-[40px] text-white relative overflow-hidden"
          >
            <div className="z-10 text-center md:text-left">
              <h2 className="text-4xl md:text-5xl font-extrabold mb-6 leading-tight">
                Butuh Respon Cepat?
              </h2>
              <p className="text-gray-400 text-lg md:text-xl mb-10 max-w-2xl">
                Konsultasikan kebutuhan teknis Anda langsung dengan tim spesialis kami melalui WhatsApp Business.
              </p>
              <button className="bg-primary hover:bg-primary-dark text-white px-10 py-5 rounded-2xl font-extrabold text-xl shadow-xl shadow-primary/20 transition-all flex items-center justify-center gap-3 mx-auto md:mx-0">
                <MessageCircle size={28} /> Hubungi via WhatsApp
              </button>
            </div>
            
            <div className="relative group overflow-hidden bg-white/5 p-4 rounded-3xl backdrop-blur-sm border border-white/10 w-full md:w-[400px]">
                <img 
                    src="https://placehold.co/600x400/f3f4f6/111827?text=Map+Location+Placeholder" 
                    alt="Map"
                    className="w-full h-48 md:h-64 object-cover rounded-2xl grayscale group-hover:grayscale-0 transition-all duration-700" 
                />
                <div className="p-6">
                    <h5 className="text-xl font-bold mb-2">Kantor Pusat Kami</h5>
                    <p className="text-gray-400 text-sm mb-6 leading-relaxed">Temui tim kami untuk diskusi mendalam mengenai proyek Anda.</p>
                    <a href="#" className="inline-flex items-center gap-3 text-primary font-bold group-hover:gap-5 transition-all">
                        Petunjuk Arah <ChevronRight size={18} />
                    </a>
                </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
