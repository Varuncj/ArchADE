import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, useSpring, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import Lenis from '@studio-freight/lenis';

const allProjects = [
  { id: 1, title: 'MALCO Vidhyalaya School', category: 'Education', year: '2023' },
  { id: 2, title: 'V.P Hospital', category: 'Healthcare', year: '2023' },
  { id: 3, title: 'VS Constructions Office', category: 'Commercial', year: '2022' },
  { id: 4, title: 'KVIT Trust Entrance', category: 'Institution', year: '2022' },
  { id: 5, title: 'Vishwesvaraiyah School', category: 'Education', year: '2021' },
  { id: 6, title: 'Krishnamoorthi Residence', category: 'Residential', year: '2021' },
  { id: 7, title: 'Ganesh Gowri Mahal', category: 'Hospitality', year: '2021' },
  { id: 8, title: 'Bhavani Corporation Park', category: 'Landscape', year: '2020' },
  { id: 9, title: 'Aandavar Lathe Office', category: 'Industrial', year: '2020' },
  { id: 10, title: 'Mani Residence', category: 'Residential', year: '2019' },
  { id: 11, title: 'Vinay Residence', category: 'Residential', year: '2019' },
  { id: 12, title: 'Velaans Lubricants', category: 'Industrial', year: '2018' },
  { id: 13, title: 'Shankar Residence', category: 'Residential', year: '2018' },
  { id: 14, title: 'CD Memorial Library', category: 'Landscape', year: '2017' },
  { id: 15, title: 'Azalea Fashion Studio', category: 'Retail', year: '2017' },
];

function WorkCard({ project, idx, scrollYProgress, onClick }) {
  const speed = 1 + (idx % 3) * 0.1;
  const yRange = useTransform(scrollYProgress, [0, 1], [0, -150 * speed]);
  const ySpring = useSpring(yRange, { stiffness: 100, damping: 30, restDelta: 0.001 });

  return (
    <motion.div
      style={{ y: ySpring }}
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: idx * 0.05, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="relative group w-full mb-12 sm:mb-16"
    >
      {/* Image Block */}
      <div 
        onClick={onClick}
        className="relative w-full aspect-[4/5] sm:aspect-square lg:aspect-[5/4] overflow-hidden rounded-3xl bg-[#111] cursor-zoom-in shadow-lg group-hover:shadow-[0_20px_40px_-15px_rgba(200,169,126,0.2)] transition-all duration-500"
      >
        <img 
          src={`/assets/projects/project_${project.id}.jpg`} 
          alt={project.title} 
          className="w-full h-full object-cover transform scale-[1.03] group-hover:scale-100 transition-transform duration-[1.5s] ease-[cubic-bezier(0.16,1,0.3,1)] filter brightness-90 group-hover:brightness-105"
          onError={(e) => { 
            e.target.style.display = 'none'; 
            e.target.parentElement.innerHTML = `<div class="absolute inset-0 flex flex-col items-center justify-center bg-[#111] p-6 text-center border border-white/5"><span class="text-[#C8A97E] text-4xl sm:text-6xl font-black mb-4 opacity-50">${project.id}</span><span class="text-[0.6rem] font-bold tracking-[0.3em] uppercase text-white/30">Add project_${project.id}.jpg</span></div>`; 
          }} 
        />
      </div>
      
      {/* Typographic Details Block (Below Image) */}
      <div className="mt-6 px-2 flex flex-col">
        <div className="flex justify-between items-center mb-3">
          <span className="text-[0.65rem] font-bold tracking-[0.3em] uppercase text-[#C8A97E]">
            {project.category}
          </span>
          <span className="text-[0.65rem] font-bold tracking-[0.3em] text-gray-500">
            {project.year}
          </span>
        </div>
        
        <h3 className="text-xl sm:text-2xl font-black text-white leading-tight group-hover:text-[#C8A97E] transition-colors duration-300">
          {project.title}
        </h3>
      </div>
    </motion.div>
  );
}

export default function AllWorks() {
  const containerRef = useRef(null);
  const [selectedImg, setSelectedImg] = useState(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  useEffect(() => {
    window.history.scrollRestoration = 'manual';
    
    const lenis = new Lenis({
      duration: 1.5,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      direction: 'vertical',
      smooth: true,
    });
    
    window.scrollTo(0, 0);
    lenis.scrollTo(0, { immediate: true });

    function raf(time) { lenis.raf(time); requestAnimationFrame(raf); }
    requestAnimationFrame(raf);
    return () => {
      lenis.destroy();
      window.history.scrollRestoration = 'auto';
    };
  }, []);

  return (
    <>
      <div ref={containerRef} className="bg-[#050505] min-h-screen text-white font-sans antialiased overflow-x-hidden selection:bg-[#C8A97E] selection:text-white">
        
        <nav className="fixed top-0 w-full z-50 bg-[#050505]/90 backdrop-blur-xl border-b border-white/5 py-4 sm:py-6">
          <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
            <Link to="/" className="flex items-center gap-4 text-gray-400 hover:text-white transition-colors group">
              <div className="w-10 h-10 rounded-full border border-gray-600 flex items-center justify-center group-hover:border-[#C8A97E] group-hover:bg-[#C8A97E] group-hover:text-black transition-all duration-300 transform group-hover:-translate-x-1">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
              </div>
              <span className="text-xs font-bold tracking-[0.2em] uppercase">Return to Home</span>
            </Link>
            
            <div className="text-right flex flex-col items-end">
              <span className="text-xl sm:text-2xl font-black tracking-tight leading-none text-white">
                Arch<span className="text-[#C8A97E]">ADE</span>
              </span>
              <span className="text-[0.55rem] tracking-[0.2em] uppercase font-bold mt-1 text-gray-500">
                Full Archive
              </span>
            </div>
          </div>
        </nav>

        <header className="pt-40 pb-16 sm:pt-48 sm:pb-24 px-6 max-w-7xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex flex-col sm:flex-row justify-between sm:items-end gap-10">
              <div>
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-px bg-[#C8A97E]"></div>
                  <span className="text-xs font-bold tracking-[0.3em] uppercase text-[#C8A97E]">Complete Portfolio</span>
                </div>
                <h1 className="text-6xl sm:text-7xl lg:text-[8rem] font-black tracking-tighter leading-[0.9] text-white">
                  The <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#C8A97E] to-[#E8D5B7] italic font-serif pr-4">Archive.</span>
                </h1>
              </div>
            </div>
          </motion.div>
        </header>

        <main className="max-w-7xl mx-auto px-6 pb-32 relative z-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 lg:gap-x-10 gap-y-0 pt-10">
            {allProjects.map((project, idx) => (
              <WorkCard 
                key={project.id} 
                project={project} 
                idx={idx} 
                scrollYProgress={scrollYProgress} 
                onClick={() => setSelectedImg(`/assets/projects/project_${project.id}.jpg`)}
              />
            ))}
          </div>
        </main>

        <div className="fixed top-0 right-0 w-[500px] h-[500px] bg-[#C8A97E]/5 rounded-full blur-[150px] pointer-events-none z-0" />
        <div className="fixed bottom-0 left-0 w-[600px] h-[600px] bg-white/5 rounded-full blur-[150px] pointer-events-none z-0" />

        <footer className="border-t border-white/5 py-10 text-center relative z-10">
          <p className="text-[0.65rem] font-bold uppercase tracking-[0.3em] text-gray-500">
            © 2025 ArchADE Studio <span className="opacity-50">. All Rights Reserved.</span>
          </p>
        </footer>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImg && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImg(null)}
            className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-3xl flex items-center justify-center p-4 sm:p-10 cursor-zoom-out"
          >
            <motion.img 
              initial={{ scale: 0.9, y: 30, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.9, y: 30, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              src={selectedImg} 
              className="w-auto h-auto max-w-full max-h-full rounded-2xl shadow-[0_0_150px_rgba(0,0,0,0.8)] border border-white/10"
              alt="Project View"
            />
            
            <button 
              className="absolute top-6 right-6 w-12 h-12 rounded-full bg-white/10 border border-white/20 text-white flex items-center justify-center hover:bg-[#C8A97E] hover:border-[#C8A97E] transition-all duration-300"
              onClick={() => setSelectedImg(null)}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
