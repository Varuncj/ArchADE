import { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useSpring, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';

const projects = [
  { id: 1, title: 'MALCO Vidhyalaya', category: 'Education', speed: 0.1 },
  { id: 2, title: 'V.P Hospital', category: 'Healthcare', speed: -0.1 },
];

function GridCard({ project, idx, scrollYProgress, onClick }) {
  // A subtle parallax offset for the two side-by-side cards
  const yRange = useTransform(scrollYProgress, [0, 1], [0, 100 * project.speed]);
  const ySpring = useSpring(yRange, { stiffness: 100, damping: 30, restDelta: 0.001 });

  return (
    <motion.div
      style={{ y: ySpring }}
      className={`relative group cursor-zoom-in w-full perspective-1000 ${idx === 1 ? 'md:mt-24' : ''}`}
      onClick={onClick}
    >
      {/* Image Container */}
      <div className="relative w-full aspect-[4/3] lg:aspect-[5/4] overflow-hidden rounded-[2rem] bg-[#1A1A1A] transform transition-transform duration-700 group-hover:-translate-y-2 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.3)] group-hover:shadow-[0_40px_80px_-15px_rgba(200,169,126,0.3)]">
        <img 
          src={`/assets/projects/project_${project.id}.jpg`} 
          alt={project.title} 
          className="w-full h-full object-cover transform scale-105 group-hover:scale-100 transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)]"
          onError={(e) => { 
            e.target.style.display = 'none'; 
            e.target.parentElement.innerHTML = `<div class="absolute inset-0 flex flex-col items-center justify-center bg-[#1A1A1A] p-6 text-center"><span class="text-[#C8A97E] text-5xl font-black mb-4">${project.id}</span><span class="text-xs font-bold tracking-[0.3em] uppercase text-white/50">Add project_${project.id}.jpg</span></div>`; 
          }} 
        />
        <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-700" />
      </div>

      {/* Text Block outside image for pristine visibility */}
      <div className="mt-8 px-2">
        <span className="block text-xs font-bold tracking-[0.3em] uppercase text-[#C8A97E] mb-3">
          {project.category}
        </span>
        <h3 className="text-3xl md:text-4xl font-black text-white leading-tight">
          {project.title}
        </h3>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const containerRef = useRef(null);
  const [selectedImg, setSelectedImg] = useState(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  return (
    <>
      <section id="projects" ref={containerRef} className="py-32 bg-[#1A1A1A] overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-6">
          
          <div className="mb-20">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="flex items-center gap-4 mb-8">
                <div className="w-16 h-px bg-[#C8A97E]"></div>
                <span className="text-xs font-bold tracking-[0.3em] uppercase text-[#C8A97E]">Featured Works</span>
              </div>
              <h2 className="text-5xl md:text-7xl lg:text-[7.5rem] font-black tracking-tighter text-white leading-[0.9]">
                Spaces That<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#C8A97E] to-[#E8D5B7] italic font-serif pr-6">Transcend.</span>
              </h2>
            </motion.div>
          </div>

          {/* Compact 2-Column Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 relative z-10 w-full pb-10">
            {projects.map((project, idx) => (
              <GridCard 
                key={project.id} 
                project={project} 
                idx={idx} 
                scrollYProgress={scrollYProgress} 
                onClick={() => setSelectedImg(`/assets/projects/project_${project.id}.jpg`)}
              />
            ))}
          </div>

          {/* Call to Action with Bouncing Arrow */}
          <div className="mt-20 flex flex-col items-center justify-center border-t border-white/10 pt-16">
            <Link 
              to="/works"
              className="group relative px-12 py-6 bg-gradient-to-r from-[#C8A97E] to-[#E8D5B7] text-gray-900 text-sm font-black tracking-[0.2em] uppercase rounded-full overflow-hidden hover:scale-105 transition-transform duration-500 shadow-[0_20px_40px_-10px_rgba(200,169,126,0.6)]"
            >
              <div className="absolute inset-0 w-full h-full bg-white opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <span className="relative z-10 flex items-center gap-4">
                Explore Full Archive
                <motion.div
                  animate={{ x: [0, 8, 0] }}
                  transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                </motion.div>
              </span>
            </Link>
          </div>
          
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImg && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImg(null)}
            className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-2xl flex items-center justify-center p-4 sm:p-10 cursor-zoom-out"
          >
            <motion.img 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              src={selectedImg} 
              className="w-auto h-auto max-w-full max-h-full rounded-xl shadow-[0_0_100px_rgba(0,0,0,0.8)] border border-white/10"
              alt="Project View"
            />
            
            <button 
              className="absolute top-6 right-6 w-12 h-12 rounded-full bg-white/10 border border-white/20 text-white flex items-center justify-center hover:bg-white/30 transition-colors"
              onClick={() => setSelectedImg(null)}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
