import React, { useState, useEffect } from 'react';
import { Search, ShoppingCart, Menu, X, ChevronRight } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Beranda', path: '/' },
    { name: 'Tentang Kami', path: '/tentang-kami' },
    { name: 'Kontak', path: '/kontak' },
  ];

  return (
    <nav className={`fixed h-20 top-0 w-full py-4 z-50 transition-all duration-200 ${isScrolled ? 'bg-white/80 backdrop-blur-lg shadow-md' : 'bg-gray-600'
      }`}>
      <div className="container flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <Link to="/" className={`flex items-center gap-3 text-2xl font-extrabold tracking-tight transition-colors duration-300 ${isScrolled ? 'text-secondary' : 'text-white'}`}>
            <img src="/transparant.png" alt="Logo" className="w-10 h-10 object-contain" />
            <span className='text-secondary'>Sumber <span className="text-primary italic">Rejeki</span></span>
          </Link>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={`font-bold transition-all duration-300 ${location.pathname === link.path
                ? 'text-primary underline underline-offset-8'
                : isScrolled ? 'text-secondary hover:text-primary' : 'text-secondary hover:text-primary'
                }`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Right side tools */}
        <div className="hidden md:flex items-center gap-6">
          <div className="relative group">
            <input
              type="text"
              placeholder="Cari Produk..."
              className={`pl-8 pr-4 bg-gray-200 py-2 border rounded-full text-sm outline-none transition-all w-48 focus:w-64 ${isScrolled
                ? 'focus:bg-white border-transparent focus:border-primary text-secondary'
                : ' focus:bg-white/20 border-white/20 focus:border-white text-secondary placeholder:text-secondary/60'
                }`}
            />
            <Search className={`absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 transition-colors ${isScrolled ? 'text-gray-400' : 'text-secondary/60'}`} />
          </div>
          <button className="relative group text-secondary">
            <ShoppingCart className={`w-6 h-6 transition-colors ${isScrolled ? 'text-secondary hover:text-primary' : 'text-secondary hover:text-primary'}`} />
            <span className="absolute -top-2 -right-2 bg-primary text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full">2</span>
          </button>
          <button className="bg-primary text-white px-5 py-2 rounded-lg font-bold hover:bg-primary-dark transition-all transform hover:scale-105 active:scale-95 shadow-lg shadow-primary/20">
            Masuk
          </button>
        </div>

        {/* Mobile menu button */}
        <button
          className={`md:hidden transition-colors text-black`}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`fixed inset-0 bg-white z-[60] transition-transform duration-300 ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        } md:hidden`}>
        <div className="container h-full flex flex-col pt-20 pb-10">
          <button
            className="absolute top-6 right-6 text-secondary"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <X className="w-8 h-8" />
          </button>

          <div className="flex flex-col gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className="text-sm font-bold text-secondary hover:text-primary"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="mt-auto flex flex-col gap-4">
            <div className="relative group w-full">
              <input
                type="text"
                placeholder="Cari Produk..."
                className="w-full pl-10 text-sm pr-3 py-2 bg-gray-100 border-none rounded-lg text-lg focus:ring-2 focus:ring-primary outline-none"
              />
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            </div>
            <button className="w-full text-sm bg-primary text-white py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2">
              Masuk <ChevronRight />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
