import { motion } from 'motion/react';
import { ShieldCheck, Zap, Globe, Users } from 'lucide-react';

export default function About() {
  const problems = [
    'Long physical queues and frustrated customers',
    'Uncertain waiting times causing anxiety',
    'Crowding in limited physical spaces',
    'Inefficient manual queue management processes'
  ];

  const targets = [
    { title: 'Clinics', icon: '🏥' },
    { title: 'Barbershops', icon: '✂️' },
    { title: 'Restaurants', icon: '🍔' },
    { title: 'Banks', icon: '🏦' },
    { title: 'Public Offices', icon: '🏛️' },
    { title: 'Workshops', icon: '🔧' }
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-32 pb-20 min-h-screen bg-black"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Intro */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 mb-32 items-center">
          <div>
            <h1 className="text-6xl md:text-8xl font-extrabold tracking-tight mb-8">
              Wait <span className="text-pink-primary italic">Less</span>,<br />
              Live More.
            </h1>
            <p className="text-slate-400 text-xl leading-relaxed mb-8">
              AntriKu is a cloud-based SaaS solution designed to eliminate the friction of physical waiting. We empower businesses to manage customer flows with precision and intelligence.
            </p>
            <div className="flex gap-12">
              <div>
                <span className="block text-4xl font-extrabold text-pink-primary">99.9%</span>
                <span className="text-slate-500 text-xs uppercase font-bold tracking-[0.2em]">Uptime</span>
              </div>
              <div>
                <span className="block text-4xl font-extrabold text-pink-primary">40%</span>
                <span className="text-slate-500 text-xs uppercase font-bold tracking-[0.2em]">Efficiency</span>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-4 bg-pink-500/10 blur-3xl rounded-full"></div>
            <div className="relative p-1 border border-slate-border rounded-[2.5rem] bg-slate-card/20 overflow-hidden">
               <img 
                 src="https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&q=80&w=800"
                 alt="Team working"
                 className="rounded-[2.4rem] w-full h-[500px] object-cover grayscale opacity-80"
               />
            </div>
          </div>
        </div>

        {/* Problems & solution */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-32">
          <div className="p-12 rounded-[2rem] bg-slate-card/30 border border-slate-border">
            <h2 className="text-xs font-bold text-pink-primary uppercase tracking-[0.3em] mb-8">The Challenge</h2>
            <ul className="space-y-6">
              {problems.map((p, i) => (
                <li key={i} className="flex gap-4 items-center text-slate-400">
                  <span className="w-1.5 h-1.5 bg-pink-primary rounded-full"></span>
                  {p}
                </li>
              ))}
            </ul>
          </div>
          <div className="p-12 rounded-[2rem] bg-pink-primary text-black">
            <h2 className="text-xs font-bold text-black uppercase tracking-[0.3em] mb-8 opacity-60">The Evolution</h2>
            <p className="text-xl font-extrabold leading-tight mb-8 text-black">
              By moving the queue to the cloud, we provide customers with the freedom to wait anywhere.
            </p>
            <div className="grid grid-cols-2 gap-6">
               <div className="flex items-center gap-2 font-bold text-sm uppercase tracking-wider"><Zap size={18} /> Instant Booking</div>
               <div className="flex items-center gap-2 font-bold text-sm uppercase tracking-wider"><ShieldCheck size={18} /> Secure Data</div>
               <div className="flex items-center gap-2 font-bold text-sm uppercase tracking-wider"><Globe size={18} /> Global Access</div>
               <div className="flex items-center gap-2 font-bold text-sm uppercase tracking-wider"><Users size={18} /> Multi-user</div>
            </div>
          </div>
        </div>

        {/* Target Users */}
        <div className="mb-32">
          <h2 className="text-4xl font-extrabold tracking-tight mb-12 text-center uppercase tracking-widest text-slate-500 text-sm">Industry Solutions</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {targets.map((t, i) => (
              <div key={i} className="p-8 rounded-2xl border border-slate-border bg-slate-card/20 text-center hover:border-pink-primary transition-all cursor-default group">
                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">{t.icon}</div>
                <div className="font-bold uppercase tracking-widest text-[10px] text-slate-400 group-hover:text-pink-primary">{t.title}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Tech Stack */}
        <div className="p-16 rounded-[3rem] border border-slate-border bg-slate-card/10">
           <h2 className="text-xs font-bold text-slate-500 uppercase tracking-[0.4em] mb-16 text-center">Engineered for Scale</h2>
           <div className="grid grid-cols-1 md:grid-cols-4 gap-12 text-center">
              <div>
                <span className="text-pink-primary font-bold text-[10px] uppercase tracking-[0.3em] block mb-4">Frontend</span>
                <p className="text-xl font-bold bg-slate-800/50 py-2 rounded-lg">React & Flutter</p>
              </div>
              <div>
                <span className="text-pink-primary font-bold text-[10px] uppercase tracking-[0.3em] block mb-4">Backend</span>
                <p className="text-xl font-bold bg-slate-800/50 py-2 rounded-lg">Node.js Express</p>
              </div>
              <div>
                <span className="text-pink-primary font-bold text-[10px] uppercase tracking-[0.3em] block mb-4">Database</span>
                <p className="text-xl font-bold bg-slate-800/50 py-2 rounded-lg">PostgreSQL</p>
              </div>
              <div>
                <span className="text-pink-primary font-bold text-[10px] uppercase tracking-[0.3em] block mb-4">Hosting</span>
                <p className="text-xl font-bold bg-slate-800/50 py-2 rounded-lg">Vercel Cloud</p>
              </div>
           </div>
        </div>
      </div>
    </motion.div>
  );
}
