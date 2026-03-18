import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

export default function ContactFooter() {
  return (
    <footer id="contact" className="bg-[#FAF8F5] pt-32 pb-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-20 lg:gap-32 mb-32 items-end">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-px bg-[#C8A97E]"></div>
              <span className="text-xs font-bold tracking-[0.2em] uppercase text-[#C8A97E]">Get In Touch</span>
            </div>
            <h2 className="text-5xl md:text-6xl lg:text-[5rem] font-black tracking-tighter leading-[0.95] text-gray-900 mb-12">
              Making Your<br />
              Space Better<br />
              with <span className="text-gray-400 font-serif italic font-medium">ArchADE.</span>
            </h2>
            
            <a 
              href="mailto:archade2020@gmail.com" 
              className="group inline-flex items-center gap-6 text-2xl md:text-3xl font-bold tracking-tighter text-gray-900 border-b-2 border-[#C8A97E] pb-2 hover:text-[#C8A97E] transition-colors mb-16"
            >
              archade2020@gmail.com
              <span className="p-3 rounded-full bg-gray-100 group-hover:bg-[#C8A97E] group-hover:text-white transition-colors">
                <ArrowUpRight strokeWidth={3} size={20} />
              </span>
            </a>

            {/* Google Maps Direction */}
            <div className="w-full md:w-[80%] flex flex-col gap-5">
              <div className="w-full h-64 rounded-2xl overflow-hidden shadow-lg border border-gray-200 relative group">
                <iframe 
                  src="https://maps.google.com/maps?q=11.286833,77.607667&hl=en&z=15&output=embed" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen="" 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
                <div className="absolute inset-0 pointer-events-none border border-black/5 rounded-2xl"></div>
              </div>
              
              <a 
                href="https://www.google.com/maps/dir//11.286833,77.607667" 
                target="_blank" 
                rel="noreferrer" 
                className="inline-flex items-center self-start gap-3 px-8 py-4 bg-[#C8A97E] text-white font-bold tracking-[0.2em] text-[0.7rem] uppercase rounded-full shadow-[0_10px_30px_-10px_rgba(200,169,126,0.5)] hover:bg-gray-900 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                Get Directions
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </a>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.3 }}
            className="p-10 md:p-14 rounded-[2rem] bg-white border border-gray-100 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.05)] relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-gradient-to-br from-[#C8A97E]/10 to-transparent blur-[80px] -z-10 rounded-full mix-blend-multiply pointer-events-none" />
            
            <h3 className="text-2xl font-black mb-10 tracking-tight text-gray-900">Studio Details</h3>
            
            <div className="space-y-8">
              <div className="group cursor-pointer">
                <p className="text-[0.65rem] uppercase tracking-[0.2em] text-[#C8A97E] font-bold mb-3">Location</p>
                <p className="text-gray-600 font-medium text-lg leading-relaxed group-hover:text-gray-900 transition-colors">
                  No:2, Opposite to Erode College of Law,<br />Perundurai, Erode
                </p>
              </div>
              <div className="w-full h-px bg-gray-100" />
              <div className="group cursor-pointer">
                <p className="text-[0.65rem] uppercase tracking-[0.2em] text-[#C8A97E] font-bold mb-3">Direct Phone</p>
                <p className="text-gray-600 font-medium text-2xl group-hover:text-gray-900 transition-colors">
                  +91 96989 69796
                </p>
              </div>
              <div className="w-full h-px bg-gray-100" />
              <div className="group cursor-pointer">
                <p className="text-[0.65rem] uppercase tracking-[0.2em] text-[#C8A97E] font-bold mb-3">Socials</p>
                <div className="flex gap-6 mt-4">
                  <a href="https://www.instagram.com/arunagiri_senthilkumar?igsh=MWdtc3I2amk2emg2bg==" target="_blank" rel="noreferrer" className="font-bold text-sm tracking-widest uppercase text-gray-500 hover:text-[#C8A97E] transition-colors relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-[2px] after:bg-[#C8A97E] hover:after:w-full after:transition-all after:duration-300">Instagram</a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
        
        <div className="border-t border-gray-200 pt-10 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex flex-col">
            <span className="text-3xl font-black tracking-tighter leading-none text-gray-900 drop-shadow-sm">Arch<span className="text-[#C8A97E]">ADE</span></span>
            <span className="text-[0.55rem] tracking-[0.3em] uppercase font-bold mt-2 text-gray-400">Architecture + Interiors</span>
          </div>
          
          <div className="flex gap-8">
            <button onClick={() => window.scrollTo({top:0, behavior:'smooth'})} className="px-6 py-2 rounded-full border border-gray-300 text-xs font-bold tracking-widest uppercase text-gray-500 hover:text-black hover:border-black transition-colors flex items-center gap-2">
              Back to Top
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 19V5M5 12l7-7 7 7"/></svg>
            </button>
          </div>

          <p className="text-[0.65rem] font-bold text-gray-400 uppercase tracking-widest text-center md:text-right">
            © 2025 ArchADE Studio <br className="md:hidden" />
            <span className="opacity-50">All Rights Reserved.</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
