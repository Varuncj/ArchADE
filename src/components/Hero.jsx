import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={ref} id="hero" className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden bg-gray-900">
      {/* Parallax Background */}
      <motion.div style={{ y, opacity }} className="absolute inset-0 z-0">
        <img 
          src="/assets/hero.jpg" 
          alt="Modern Architectural Building" 
          className="w-full h-full object-cover opacity-60 mix-blend-overlay"
          onError={(e) => { 
            e.target.style.display = 'none'; 
            e.target.parentElement.innerHTML += '<div class="absolute inset-0 flex items-center justify-center text-white/20 font-bold tracking-widest uppercase border border-white/10 m-10 rounded-3xl backdrop-blur-sm">Drop hero.jpg in public/assets</div>'; 
          }} 
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-[#FAF8F5]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.4)_100%)]" />
      </motion.div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-6 mt-20">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-4xl"
        >
          <div className="flex items-center gap-4 mb-8">
            <motion.div 
              initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.8, type: 'spring' }}
              className="w-2 h-2 rounded-full bg-[#C8A97E] shadow-[0_0_10px_#C8A97E]"
            />
            <span className="text-xs font-bold tracking-[0.3em] uppercase text-[#E8D5B7] drop-shadow-sm">
              Progressing Passion · Est. 2020 · Erode
            </span>
          </div>

          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-[7.5rem] font-black tracking-tighter leading-[0.95] text-white mb-8 drop-shadow-xl">
            Arunagiri<br/>
            <motion.span 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.6 }}
              className="text-[#C8A97E] inline-block"
            >
              Associates.
            </motion.span>
          </h1>

          <p className="text-lg md:text-xl font-light text-gray-200 mb-12 max-w-lg leading-relaxed drop-shadow-md">
            Trans-disciplinary architecture, engineering & interiors studio transforming the physical spaces we inhabit.
          </p>

          <div className="flex flex-wrap gap-6">
            <button 
              onClick={() => document.getElementById('projects')?.scrollIntoView({behavior: 'smooth'})}
              className="group relative px-8 py-4 bg-white text-black text-sm font-bold tracking-[0.15em] uppercase rounded-full overflow-hidden"
            >
              <div className="absolute inset-0 w-0 bg-[#C8A97E] transition-all duration-[600ms] ease-out group-hover:w-full z-0"></div>
              <span className="relative z-10 transition-colors duration-300 group-hover:text-white flex items-center gap-3">
                Explore Work
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="transform group-hover:translate-x-1 transition-transform">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </span>
            </button>
            
            <button 
              onClick={() => document.getElementById('about')?.scrollIntoView({behavior: 'smooth'})}
              className="px-8 py-4 bg-transparent border border-white/30 text-white text-sm font-bold tracking-[0.15em] uppercase rounded-full hover:bg-white/10 backdrop-blur-sm transition-all duration-300"
            >
              The Studio
            </button>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div 
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 right-10 flex flex-col items-center gap-4 text-white/50"
      >
        <span className="text-[0.6rem] font-bold tracking-[0.3em] uppercase rotate-90 origin-bottom translate-y-6">Scroll</span>
        <div className="w-[1px] h-16 bg-white/20 relative overflow-hidden">
          <motion.div 
            animate={{ y: ['-100%', '100%'] }} transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
            className="absolute inset-0 bg-white"
          />
        </div>
      </motion.div>
    </section>
  );
}
