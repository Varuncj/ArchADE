import { useRef } from 'react';
import { motion } from 'framer-motion';

const images = [
  { src: "hero.jpg", label: "Facade Detail", desc: "Crafting architectural geometry." },
  { src: "residence.jpg", label: "Living Space", desc: "Warm and minimalist residential." },
  { src: "school.jpg", label: "Educational", desc: "Functional learning spaces." },
  { src: "landscape.jpg", label: "Urban Park", desc: "Connecting nature & cities." },
  { src: "hospital.jpg", label: "Healthcare", desc: "Healing environments." },
  { src: "interior.jpg", label: "Office interior", desc: "Productive design language." }
];

export default function Gallery() {
  return (
    <section id="gallery" className="py-32 md:py-48 bg-[#0A0A0A] relative overflow-hidden text-white flex flex-col justify-center">
      <div className="max-w-7xl mx-auto px-6 w-full relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16 md:mb-24 flex flex-col text-left"
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-px bg-[#C8A97E]"></div>
            <span className="text-xs font-bold tracking-[0.2em] uppercase text-[#E8D5B7] drop-shadow-sm">Visual Journal</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-7xl font-black tracking-tighter text-white">
            Moments Captured.
          </h2>
        </motion.div>
      </div>

      {/* Infinite Horizontal Marquee */}
      <div className="relative flex w-full overflow-hidden">
        <motion.div 
          animate={{ x: ["0%", "-50%"] }} 
          transition={{ duration: 30, ease: "linear", repeat: Infinity }}
          className="flex whitespace-nowrap gap-8 pl-8"
        >
          {/* Duplicate the array twice to create seamless loop */}
          {[...images, ...images].map((img, idx) => (
            <div key={idx} className="relative group w-[300px] md:w-[450px] lg:w-[600px] flex-shrink-0">
              <div className="aspect-[4/3] rounded-3xl overflow-hidden cursor-pointer relative">
                <img 
                  src={`/assets/${img.src}`} 
                  alt={img.label} 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-[1.5s] ease-[cubic-bezier(0.16,1,0.3,1)] filter brightness-75 group-hover:brightness-100"
                  onError={(e) => { e.target.style.display = 'none'; e.target.parentElement.innerHTML = `<div class="w-full h-full bg-[#1A1A1A] flex items-center justify-center text-white/30 text-xs">Add ${img.src}</div>`; }}
                />
              </div>
              <div className="mt-6 ml-2">
                <h3 className="text-lg md:text-2xl font-black tracking-tight mb-2 text-white">{img.label}</h3>
                <div className="w-8 h-1 bg-[#C8A97E] mb-3 group-hover:w-16 transition-all duration-500"></div>
                <p className="text-sm font-medium text-gray-500 whitespace-normal">{img.desc}</p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
