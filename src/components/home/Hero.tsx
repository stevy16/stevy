import { motion } from 'motion/react';
import { ArrowRight, GalleryHorizontal } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Hero() {
  const navigate = useNavigate();

  return (
    <section id="hero" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1542744094-24638eff58bb?auto=format&fit=crop&q=80&w=2000"
          alt="Modern Business"
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black-primary via-black-primary/80 to-black-primary"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <h1 className="text-6xl md:text-7xl font-extrabold tracking-tight leading-[1.1]">
              Smarter <span className="text-pink-primary underline decoration-4 underline-offset-8">Queue</span> <br />
              Management
            </h1>
            <p className="text-lg md:text-xl text-slate-400 max-w-md leading-relaxed">
              Reduce waiting time, eliminate crowding, and improve customer experience with AntriKu's digital ecosystem.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-pink-primary text-black font-bold rounded-xl shadow-lg shadow-pink-500/20 hover:bg-white transition-all uppercase text-sm tracking-widest"
              >
                Get Started
              </motion.button>
              <motion.button
                onClick={() => navigate('/gallery')}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-slate-900 border border-slate-800 text-white font-bold rounded-xl hover:bg-slate-800 transition-all uppercase text-sm tracking-widest"
              >
                View Gallery
              </motion.button>
            </div>
          </motion.div>

          {/* Visual Representation (from design) */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="relative hidden lg:block"
          >
            <div className="absolute -inset-4 bg-pink-500/10 blur-3xl rounded-full"></div>
            <div className="relative bg-slate-card border border-slate-border rounded-3xl p-6 aspect-video flex items-center justify-center overflow-hidden">
              <div className="grid grid-cols-4 gap-4 w-full h-full">
                <div className="bg-pink-500/20 border border-pink-500/30 rounded-xl flex items-center justify-center text-4xl font-bold text-pink-primary">01</div>
                <div className="bg-slate-800 rounded-xl animate-pulse"></div>
                <div className="bg-slate-800 rounded-xl"></div>
                <div className="bg-slate-800 rounded-xl"></div>
                <div className="col-span-2 bg-pink-500/10 border border-pink-500/20 rounded-xl"></div>
                <div className="bg-slate-800 rounded-xl"></div>
                <div className="bg-pink-500 rounded-xl"></div>
              </div>
              <div className="absolute bottom-4 left-4 bg-black/80 backdrop-blur-md border border-slate-700 p-4 rounded-xl">
                <p className="text-[10px] text-pink-500 font-bold uppercase mb-1 tracking-widest">Estimated Wait</p>
                <p className="text-2xl font-mono text-white">00:12:45</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Decorative vertical rail text (from Recipe 11) */}
      <div className="hidden lg:block absolute right-8 bottom-24 text-gray-800 font-bold select-none rotate-180" style={{ writingMode: 'vertical-rl' }}>
        <span className="tracking-[0.5em] text-sm uppercase">ESTABLISHED MMXXIV • ANTRIKU • CLOUD SOLUTIONS</span>
      </div>
    </section>
  );
}
