import Hero from '../components/home/Hero';
import Features from '../components/home/Features';
import { motion } from 'motion/react';

export default function Home() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <Hero />
      <Features />
      
      {/* Testimonial/Trust Section */}
      <section className="py-24 bg-pink-primary/5 border-y border-pink">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-pink-primary font-bold tracking-[0.2em] uppercase text-xs mb-12">Trusted by over 500+ businesses</p>
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-30 grayscale contrast-200">
            <span className="text-3xl font-black italic">CLINIC+</span>
            <span className="text-3xl font-black italic">BANK.IO</span>
            <span className="text-3xl font-black italic">CAFECO</span>
            <span className="text-3xl font-black italic">GOV.SERVICES</span>
            <span className="text-3xl font-black italic">SPA&WELL</span>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
