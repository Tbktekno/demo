import React from 'react';
import { motion } from 'framer-motion';
import { Target, CheckCircle2, Award, HeartHandshake, ShieldCheck, Headphones, ChevronRight, MessageCircle } from 'lucide-react';

const About = () => {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative min-h-[70vh] flex items-center overflow-hidden bg-white">
        <div className="container grid lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest mb-6">
              EST. 2014
            </span>
            <h1 className="text-4xl md:text-6xl font-extrabold text-secondary leading-tight mb-8">
              Membangun <br />
              Masa Depan <br />
              <span className="text-primary italic animate-pulse underline decoration-primary/20 underline-offset-8">Presisi.</span>
            </h1>
            <p className="text-lg text-secondary-light leading-relaxed max-w-xl">
              Sumber Rejeki hadir sebagai mitra strategis industri konstruksi, menghadirkan standar baru dalam pengadaan material teknis berkualitas tinggi untuk proyek skala nasional.
            </p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative rounded-[2rem] overflow-hidden group shadow-2xl shadow-primary/10 aspect-[4/3] w-full"
          >
            <div className="absolute inset-0 bg-primary/5 group-hover:bg-transparent transition-colors z-10"></div>
            <img 
              src="https://placehold.co/800x600/f3f4f6/111827?text=Modern+High-Rise+Development" 
              alt="Industrial Construction" 
              className="w-full h-full object-cover grayscale-0 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000"
            />
          </motion.div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-24 bg-surface">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Vision Card */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="relative p-12 bg-primary-dark rounded-[2.5rem] text-white overflow-hidden group"
            >
              <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-125 transition-transform duration-700">
                <Target size={120} strokeWidth={1} />
              </div>
              <div className="relative z-10">
                <span className="text-xs font-bold uppercase tracking-[0.2em] mb-4 block text-primary-light">VISI KAMI</span>
                <h3 className="text-3xl md:text-4xl font-extrabold leading-tight mb-6">
                  Menjadi poros utama industri konstruksi nasional yang mengedepankan inovasi material dan efisiensi teknologi.
                </h3>
                <div className="w-16 h-1.5 bg-primary/40 rounded-full"></div>
              </div>
            </motion.div>

            {/* Mission List */}
            <div className="flex flex-col justify-center space-y-12">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-primary/60">MISI PERUSAHAAN</span>
              {[
                { number: '01', text: 'Menyediakan material konstruksi bersertifikasi internasional dengan ketersediaan stok yang konsisten.' },
                { number: '02', text: 'Memberikan solusi teknis dan konsultatif bagi setiap mitra untuk mengoptimalkan biaya pembangunan.' },
                { number: '03', text: 'Membangun ekosistem distribusi digital yang transparan dan akuntabel.' },
              ].map((mission, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="flex gap-8 group"
                >
                  <span className="text-2xl font-bold text-primary italic opacity-60 group-hover:opacity-100 transition-all font-mono leading-none">{mission.number}</span>
                  <p className="text-lg text-secondary-light leading-relaxed group-hover:text-secondary transition-colors">{mission.text}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-24 bg-white">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="section-title text-center inline-block relative underline decoration-primary/10 underline-offset-8 decoration-[12px] mb-4">
               Nilai-Nilai <span className="text-primary italic animate-pulse">Kami</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            {[
              { icon: <ShieldCheck />, title: 'Reliability', desc: 'Keandalan dalam setiap produk yang kami kirimkan dan janji yang kami tepati. Kami tidak hanya menjual barang, kami memberikan kepastian.' },
              { icon: <HeartHandshake />, title: 'Integrity', desc: 'Transparansi harga dan kejujuran spesifikasi material adalah pondasi utama dalam membangun kepercayaan jangka panjang dengan mitra.' },
              { icon: <Headphones />, title: 'Service Excellence', desc: 'Layanan purna jual dan dukungan teknis yang responsif untuk memastikan proyek Anda berjalan tanpa hambatan teknis.' },
            ].map((value, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="text-center group"
              >
                <div className="w-16 h-16 mx-auto bg-gray-50 group-hover:bg-primary-light flex items-center justify-center rounded-2xl text-primary mb-8 transition-all group-hover:scale-110 shadow-sm group-hover:shadow-primary/20">
                  {React.cloneElement(value.icon, { size: 32 })}
                </div>
                <h4 className="text-2xl font-bold text-secondary mb-4 group-hover:text-primary transition-colors">{value.title}</h4>
                <p className="text-secondary-light leading-relaxed">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Collaboration Section */}
      <section className="py-24">
        <div className="container">
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="flex flex-col md:flex-row items-center justify-between gap-12 p-12 md:p-20 bg-secondary rounded-[3rem] text-white overflow-hidden relative"
          >
            <div className="z-10 max-w-xl">
              <h2 className="text-4xl font-extrabold mb-6 leading-tight">
                Siap berkolaborasi untuk proyek Anda berikutnya?
              </h2>
              <p className="text-gray-400 text-lg mb-10 leading-relaxed">
                Hubungi tim ahli kami untuk konsultasi material dan penawaran harga terbaik yang kompetitif.
              </p>
              <div className="flex gap-4">
                <button className="btn-primary">Mulai Konsultasi</button>
                <button className="bg-white/10 hover:bg-white/20 text-white px-8 py-3 rounded-xl font-bold transition-all border border-white/10">
                  Lihat Katalog Produk
                </button>
              </div>
            </div>
            
            <div className="relative z-10 w-full md:w-auto flex items-center justify-center gap-4">
                <div className="p-8 bg-gray-800/50 backdrop-blur-md rounded-2xl border border-white/5 animate-bounce-slow">
                    <Award size={40} className="text-primary-light" />
                </div>
                <div className="p-12 bg-primary rounded-3xl shadow-2xl shadow-primary/20 animate-pulse-slow">
                    <CheckCircle2 size={56} className="text-white" />
                </div>
            </div>

            {/* Background Grain/Noise or Gradient */}
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10 pointer-events-none"></div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default About;
