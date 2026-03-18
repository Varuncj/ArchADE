import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocation, useNavigate, Link } from 'react-router-dom';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id) => {
    setMenuOpen(false);
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) window.scrollTo({ top: el.offsetTop - 70, behavior: 'smooth' });
      }, 300);
    } else {
      const el = document.getElementById(id);
      if (el) window.scrollTo({ top: el.offsetTop - 70, behavior: 'smooth' });
    }
  };

  const navLinks = ['About', 'Projects', 'Services', 'Gallery'];

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 w-full z-50 transition-all duration-500 ${
          scrolled ? 'bg-black/90 backdrop-blur-xl shadow-lg py-4 border-b border-white/10' : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <Link to="/" className="flex flex-col cursor-pointer group hover:opacity-80 transition-opacity">
            <span className={`text-2xl font-black tracking-tight leading-none ${scrolled || location.pathname === '/works' ? 'text-white' : 'text-gray-900 drop-shadow-sm'}`}>
              Arch<span className="text-[#C8A97E] transition-colors group-hover:text-white">ADE</span>
            </span>
            <span className={`text-[0.6rem] tracking-[0.2em] uppercase font-bold mt-1 ${scrolled || location.pathname === '/works' ? 'text-gray-400' : 'text-gray-600'}`}>
              Architecture + Interiors
            </span>
          </Link>

          <div className="hidden lg:flex items-center gap-10">
            {navLinks.map((link) => (
              <button
                key={link}
                onClick={() => scrollTo(link.toLowerCase())}
                className={`text-[0.8rem] font-bold tracking-[0.1em] uppercase relative group overflow-hidden ${
                  scrolled || location.pathname === '/works' ? 'text-gray-300 hover:text-white' : 'text-gray-800 hover:text-black'
                }`}
              >
                <span className="relative z-10 transition-transform duration-300 group-hover:-translate-y-full block">{link}</span>
                <span className="absolute inset-0 z-10 transition-transform duration-300 translate-y-full group-hover:translate-y-0 text-[#C8A97E]">
                  {link}
                </span>
              </button>
            ))}
            <button
              onClick={() => scrollTo('contact')}
              className="px-7 py-2.5 bg-[#C8A97E] text-white text-[0.8rem] font-bold tracking-widest uppercase rounded-full hover:bg-white hover:text-black transition-all duration-500 shadow-[0_0_20px_rgba(200,169,126,0.3)] hover:shadow-[0_0_30px_rgba(255,255,255,0.5)] transform hover:-translate-y-0.5"
            >
              Contact Us
            </button>
          </div>

          <button className={`lg:hidden ${scrolled || location.pathname === '/works' ? 'text-[#C8A97E]' : 'text-gray-900'}`} onClick={() => setMenuOpen(!menuOpen)}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-black/95 backdrop-blur-2xl flex flex-col items-center justify-center gap-8"
          >
            {navLinks.map((link) => (
              <button
                key={link}
                onClick={() => scrollTo(link.toLowerCase())}
                className="text-3xl font-black text-white hover:text-[#C8A97E] uppercase tracking-widest transition-colors"
              >
                {link}
              </button>
            ))}
            <button
              onClick={() => scrollTo('contact')}
              className="mt-8 px-10 py-4 bg-[#C8A97E] text-white font-bold tracking-widest uppercase rounded-full"
            >
              Contact Us
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
