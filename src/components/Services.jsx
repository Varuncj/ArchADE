import { motion } from 'framer-motion';

const services = [
  {
    num: "01",
    title: "Conceptual Development",
    desc: "Transforming your vision into architectural language. We translate brief, site, and aspirations into compelling design concepts.",
    icon: "💡"
  },
  {
    num: "02",
    title: "Spatial Planning",
    desc: "Intelligent organization of space maximizing functionality. We craft environments where every square foot serves a purposeful experience.",
    icon: "📐"
  },
  {
    num: "03",
    title: "Construction Management",
    desc: "End-to-end project oversight ensuring your design is realized with precision, on time and within budget seamlessly.",
    icon: "🏗️"
  }
];

export default function Services() {
  return (
    <section id="services" className="py-32 md:py-48 bg-[#1A1A1A] relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-[#C8A97E]/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-white/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end gap-10 mb-24">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-px bg-[#C8A97E]"></div>
              <span className="text-xs font-bold tracking-[0.2em] uppercase text-[#C8A97E]">Our Expertise</span>
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-white leading-[1.1]">
              What We Create<br />
              <span className="text-gray-500">For You.</span>
            </h2>
          </motion.div>
          
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-gray-400 max-w-sm text-lg"
          >
            From raw concept to the final brick laid, we provide a holistic architectural journey.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {services.map((service, idx) => (
            <motion.div
              key={service.num}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: idx * 0.2, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="group relative p-10 lg:p-12 rounded-3xl bg-white/[0.03] border border-white/10 hover:bg-white/[0.08] hover:border-[#C8A97E]/30 transition-all duration-500 cursor-pointer overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#C8A97E]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative z-10">
                <div className="flex justify-between items-start mb-12">
                  <span className="text-4xl filter grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-110 origin-left">{service.icon}</span>
                  <span className="text-sm font-black tracking-widest text-gray-600 group-hover:text-[#C8A97E] transition-colors">{service.num}</span>
                </div>
                
                <h3 className="text-2xl font-bold text-white mb-6 tracking-tight group-hover:text-[#E8D5B7] transition-colors">{service.title}</h3>
                <p className="text-gray-400 leading-relaxed mb-10 group-hover:text-gray-300 transition-colors">{service.desc}</p>
                
                <div className="flex items-center gap-3 text-xs font-bold tracking-widest uppercase text-[#C8A97E] group-hover:text-white transition-colors">
                  <span className="relative overflow-hidden">
                    <span className="block transition-transform duration-300 group-hover:-translate-y-full">Explore Service</span>
                    <span className="absolute inset-0 transition-transform duration-300 translate-y-full group-hover:translate-y-0 text-[#C8A97E]">Explore Service</span>
                  </span>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="transform group-hover:translate-x-2 transition-transform duration-300">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
