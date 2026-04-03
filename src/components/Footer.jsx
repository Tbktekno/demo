import { MapPin, Phone, Mail, ShieldCheck, HeartPulse } from 'lucide-react';
import { Link } from 'react-router-dom';

const InstagramIcon = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" x2="17.51" y1="6.5" y2="6.5" /></svg>
);

const FacebookIcon = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></svg>
);

const TwitterIcon = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" /></svg>
);

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-100 pt-20 pb-10">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20 text-sm">
          {/* Company Info */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-3 text-2xl font-extrabold text-secondary tracking-tight">
              <img src="/transparant.png" alt="Logo" className="w-10 h-10 object-contain" />
              <span>Sumber <span className="text-primary italic">Rejeki</span></span>
            </Link>
            <p className="text-secondary-light leading-relaxed">
              Partner terpercaya untuk segala kebutuhan pembangunan Anda sejak 2014. Menyediakan material berkualitas dengan pelayanan profesional.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-2.5 bg-gray-50 hover:bg-primary-light text-secondary-light hover:text-primary rounded-lg transition-all"><InstagramIcon size={18} /></a>
              <a href="#" className="p-2.5 bg-gray-50 hover:bg-primary-light text-secondary-light hover:text-primary rounded-lg transition-all"><FacebookIcon size={18} /></a>
              <a href="#" className="p-2.5 bg-gray-50 hover:bg-primary-light text-secondary-light hover:text-primary rounded-lg transition-all"><TwitterIcon size={18} /></a>
            </div>
          </div>

          {/* Navigation Links */}
          <div>
            <h4 className="text-secondary font-bold text-lg mb-6 tracking-wide">Navigasi</h4>
            <ul className="space-y-4">
              {['Produk', 'Tentang Kami', 'Kontak'].map((link) => (
                <li key={link}>
                  <Link to={link === 'Produk' ? '/' : `/${link.toLowerCase().replace(' ', '-')}`} className="text-secondary-light hover:text-primary transition-colors">
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal/Support */}
          <div>
            <h4 className="text-secondary font-bold text-lg mb-6 tracking-wide">Legal</h4>
            <ul className="space-y-4">
              {['Syarat & Ketentuan', 'Kebijakan Privasi', 'Bantuan'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-secondary-light hover:text-primary transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Location / Address */}
          <div>
            <h4 className="text-secondary font-bold text-lg mb-6 tracking-wide">Lokasi Kami</h4>
            <div className="space-y-6">
              <div className="flex gap-3 text-secondary-light leading-relaxed">
                <MapPin className="text-primary shrink-0 w-6 h-6" />
                <span>Jl. Pembangunan No. 123, Kawasan Industri, Jakarta.</span>
              </div>
              {/* Map Preview Placeholder */}
              <div className="relative group rounded-xl overflow-hidden h-32 w-full bg-gray-100 ring-1 ring-gray-200 transition-all hover:ring-primary/30">
                <div className="absolute inset-0 bg-gray-100 bg-cover bg-center grayscale group-hover:grayscale-0 transition-all duration-500 opacity-60 group-hover:opacity-100"></div>
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center animate-pulse">
                    <div className="w-6 h-6 bg-primary rounded-full shadow-lg shadow-primary/50"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-medium text-gray-400 uppercase tracking-widest text-center">
          <p>© {new Date().getFullYear()} Sumber Rejeki. Industrial Precision & Technical Excellence.</p>
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-2 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all">
              <ShieldCheck size={14} /> ISO 9001:2015
            </span>
            <span className="flex items-center gap-2 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all">
              <HeartPulse size={14} /> TKDN 75%
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
