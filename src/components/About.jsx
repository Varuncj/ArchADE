import { motion } from 'framer-motion';

export default function About() {
  return (
    <section id="about" className="py-32 md:py-48 bg-[#FAF8F5] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            <div className="aspect-[4/5] md:aspect-[3/4] rounded-3xl overflow-hidden bg-gray-200 shadow-2xl relative">
              <img 
                src="/assets/about.jpg" 
                alt="ArchADE Studio" 
                className="w-full h-full object-cover"
                onError={(e) => { 
                  e.target.style.display = 'none'; 
                  e.target.parentElement.innerHTML += '<div class="absolute inset-0 flex items-center justify-center text-gray-400 font-bold tracking-widest uppercase border border-gray-300 m-6 rounded-2xl bg-gray-50/50 backdrop-blur-sm shadow-inner text-center px-4">Drop about.jpg in public/assets</div>'; 
                }} 
              />
              <div className="absolute inset-0 shadow-[inset_0_0_100px_rgba(0,0,0,0.1)] pointer-events-none" />
            </div>

            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="absolute -bottom-8 -right-8 md:-bottom-12 md:-right-12 glass dark:glass-dark p-8 rounded-2xl max-w-[200px]"
            >
              <div className="text-5xl font-black text-[#C8A97E] mb-2 leading-none">2020</div>
              <div className="text-[0.65rem] font-bold tracking-widest uppercase text-gray-600">Founded in Erode, Tamil Nadu</div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-px bg-[#C8A97E]"></div>
              <span className="text-xs font-bold tracking-[0.2em] uppercase text-[#C8A97E]">About The Studio</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-gray-900 mb-10 leading-[1.1]">
              Architecture As A Way of <span className="text-gray-400">Thinking.</span>
            </h2>
            
            <motion.blockquote 
              initial={{ opacity: 0, borderLeftColor: 'transparent' }}
              whileInView={{ opacity: 1, borderLeftColor: '#C8A97E' }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="text-xl md:text-2xl text-gray-600 leading-relaxed mb-10 font-medium italic border-l-4 border-[#C8A97E] pl-8 py-2 relative"
            >
              <div className="absolute -top-4 -left-3 text-6xl text-gray-200 font-serif leading-none opacity-50">"</div>
              ArchADE Architecture + Interiors began as a collaborative architectural, landscape and interior design firm, and has remained true to its trans-disciplinary way of thinking since its inception.
            </motion.blockquote>

            <p className="text-gray-500 leading-relaxed text-lg mb-12">
              Our work strives to enhance our sense of surroundings, identity and relationship to others and the physical spaces we inhabit, whether feral or human-made. We believe exceptional design has the power to elevate everyday experiences.
            </p>

            <div className="grid grid-cols-2 gap-8 pt-8 border-t border-gray-200">
              <div>
                <div className="text-3xl font-light text-[#C8A97E] mb-3">01.</div>
                <h4 className="font-bold text-gray-900 mb-2">Trans-disciplinary</h4>
                <p className="text-sm text-gray-500 leading-relaxed">Fusing architecture, interiors, and landscape into a singular coherent vision.</p>
              </div>
              <div>
                <div className="text-3xl font-light text-[#C8A97E] mb-3">02.</div>
                <h4 className="font-bold text-gray-900 mb-2">Contextual</h4>
                <p className="text-sm text-gray-500 leading-relaxed">Designing spaces that respond meaningfully to their environment and culture.</p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
