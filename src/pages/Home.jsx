import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingCart, MessageCircle, ChevronRight, Package, BadgePercent, Truck, Headphones, Star } from 'lucide-react';

import img1 from '../assets/WhatsApp Image 2026-04-02 at 21.34.03.jpeg';
import img2 from '../assets/WhatsApp Image 2026-04-02 at 21.34.04 (1).jpeg';
import img3 from '../assets/WhatsApp Image 2026-04-02 at 21.34.04 (2).jpeg';
import img4 from '../assets/WhatsApp Image 2026-04-02 at 21.34.04.jpeg';
import img5 from '../assets/WhatsApp Image 2026-04-02 at 21.34.05 (1).jpeg';
import img6 from '../assets/WhatsApp Image 2026-04-02 at 21.34.05 (2).jpeg';

const homeProducts = [
  {
    id: 1,
    tag: 'BESTSELLER',
    category: 'ALAT TEKNIK',
    title: 'Mesin Giling Padi Modern',
    rating: 4.9,
    sold: '120+ Terjual',
    price: 'Tanya Harga',
    image: img1
  },
  {
    id: 2,
    tag: 'BARU',
    category: 'ALAT TEKNIK',
    title: 'Mesin Pemotong Rumput',
    rating: 4.8,
    sold: '45+ Terjual',
    price: 'Tanya Harga',
    image: img2
  },
  {
    id: 3,
    tag: null,
    category: 'ALAT TEKNIK',
    title: 'Mesin Peniris Minyak',
    rating: 5.0,
    sold: '30+ Terjual',
    price: 'Tanya Harga',
    image: img3
  },
  {
    id: 4,
    tag: null,
    category: 'ALAT TEKNIK',
    title: 'Mesin Press Plastik',
    rating: 4.7,
    sold: '80+ Terjual',
    price: 'Tanya Harga',
    image: img4
  },
  {
    id: 5,
    tag: 'POPULER',
    category: 'ALAT TEKNIK',
    title: 'Generator Listrik Silent',
    rating: 4.9,
    sold: '65+ Terjual',
    price: 'Tanya Harga',
    image: img5
  },
  {
    id: 6,
    tag: null,
    category: 'ALAT TEKNIK',
    title: 'Mesin Mixer Adonan',
    rating: 4.8,
    sold: '110+ Terjual',
    price: 'Tanya Harga',
    image: img6
  },
];

const Home = () => {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section 
        className="relative h-[90vh] flex items-end justify-center overflow-hidden bg-surface bg-cover bg-center"
        style={{ backgroundImage: "url('/background.webp')" }}
      >
        {/* Overlay for better contrast */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>

        <div className="container relative z-10 pb-20 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto"
          >
            <span className="inline-block bg-primary text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest mb-6">
              Distributor Resmi
            </span>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight mb-6">
              Solusi Konstruksi & <span className="text-primary italic animate-pulse">Teknik Terpercaya</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed font-medium">
              Produk Lengkap • Harga Bersaing • Pengiriman Cepat
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <button className="btn-primary group !py-4 px-8 shadow-2xl shadow-primary/20">
                Lihat Produk <ChevronRight className="group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="bg-white/10 backdrop-blur-md border border-white/20 text-white hover:bg-white/20 px-8 py-4 rounded-lg transition-all duration-300 font-bold flex items-center gap-2">
                <MessageCircle className="text-success" />
                Hubungi Kami
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-white">
        <div className="container">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="section-title mb-4">Mengapa Memilih Kami?</h2>
            <p className="text-secondary-light">Kami berdedikasi menyediakan solusi pembangunan terbaik dengan standar kualitas tinggi untuk setiap proyek Anda.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: <Package />, title: 'Produk Lengkap', desc: 'Semua kebutuhan material bangunan dan peralatan teknik dalam satu tempat.' },
              { icon: <BadgePercent />, title: 'Harga Bersaing', desc: 'Harga kompetitif dengan kualitas produk yang tetap terjaga untuk efisiensi biaya Anda.' },
              { icon: <Truck />, title: 'Pengiriman Cepat', desc: 'Layanan pengiriman armada sendiri yang sigap mengantar sampai lokasi tujuan.' },
              { icon: <Headphones />, title: 'Konsultasi Gratis', desc: 'Tim ahli kami siap membantu memberikan rekomendasi produk yang tepat.' },
            ].map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="p-8 bg-surface-white rounded-2xl border border-gray-100 hover:border-primary/20 hover:shadow-xl hover:shadow-primary/5 transition-all group"
              >
                <div className="w-14 h-14 bg-gray-50 group-hover:bg-primary-light flex items-center justify-center rounded-xl text-primary mb-6 transition-colors">
                  {React.cloneElement(feature.icon, { size: 28 })}
                </div>
                <h4 className="text-xl font-bold text-secondary mb-3">{feature.title}</h4>
                <p className="text-secondary-light leading-relaxed text-sm">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 bg-surface">
        <div className="container">
          <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-16">
            <div className="max-w-2xl">
              <h2 className="section-title mb-4 text-primary">Katalog Produk Unggulan</h2>
              <p className="text-secondary-light">Pilihan material terbaik untuk durabilitas bangunan Anda.</p>
            </div>
            <div className="flex gap-2 p-1 bg-white rounded-xl shadow-sm border">
              {['Semua', 'Semen', 'Besi', 'Alat Teknik', 'Cat'].map((cat, i) => (
                <button key={cat} className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${i === 0 ? 'bg-primary text-white' : 'text-secondary-light hover:bg-gray-100'}`}>
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-16">
            {homeProducts.map((product, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white rounded-2xl border border-gray-100 overflow-hidden group hover:shadow-2xl transition-all"
              >
                <div className="h-56 bg-gray-50 p-6 relative overflow-hidden">
                  {product.tag && (
                    <span className="absolute top-4 left-4 z-10 bg-orange-100 text-orange-600 px-2 py-1 rounded text-[10px] font-bold uppercase tracking-widest leading-none ring-1 ring-orange-200">
                      {product.tag}
                    </span>
                  )}
                  <img
                    src={product.image}
                    alt={product.title}
                    className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-[2px]">
                    <button className="bg-white text-primary p-3 rounded-full shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-transform">
                      <ShoppingCart size={20} />
                    </button>
                  </div>
                </div>
                <div className="p-6">
                  <span className="text-[10px] font-bold text-primary/60 uppercase tracking-widest mb-1 block">{product.category}</span>
                  <h5 className="text-sm font-bold text-secondary mb-3 group-hover:text-primary transition-colors">{product.title}</h5>
                  <div className="flex items-center gap-1 mb-6 text-sm">
                    <Star className="text-amber-400 fill-amber-400" size={14} />
                    <span className="font-bold text-xs text-secondary">{product.rating}</span>
                    <span className="text-gray-400 ml-1 text-xs">({product.sold})</span>
                  </div>
                  <button className="w-full py-3 text-sm bg-primary-light text-primary font-bold rounded-xl border border-primary/10 group-hover:bg-primary group-hover:text-white transition-all flex items-center justify-center gap-2">
                    Tanya Harga <MessageCircle size={16} />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center">
            <button className="bg-gray-100 hover:bg-gray-200 text-secondary-light px-8 py-3 rounded-xl font-bold transition-all">
              Lihat Seluruh Katalog
            </button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="relative rounded-[40px] bg-secondary p-12 md:p-24 overflow-hidden text-center text-white"
          >
            {/* Background Ornaments */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 blur-[120px] rounded-full translate-y-1/2 -translate-x-1/2"></div>

            <div className="relative z-10 max-w-4xl mx-auto">
              <h2 className="text-4xl md:text-6xl font-extrabold mb-8">
                Butuh Material Sekarang? <br />
                <span className="text-primary italic">Kami Siap Bantu!</span>
              </h2>
              <p className="text-gray-400 text-lg md:text-xl mb-12 max-w-2xl mx-auto">
                Hubungi tim sales kami untuk penawaran harga terbaik dan jadwal pengiriman hari ini.
              </p>
              <button className="bg-primary hover:bg-primary-dark text-white px-10 py-5 rounded-2xl font-extrabold text-xl shadow-xl shadow-primary/20 transition-all flex items-center gap-3 mx-auto transform hover:scale-105">
                Tanya via WhatsApp <MessageCircle size={28} />
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
