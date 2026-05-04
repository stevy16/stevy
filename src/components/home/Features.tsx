import { motion } from 'motion/react';
import { Hash, Clock, Bell, LayoutDashboard, BarChart3 } from 'lucide-react';

const features = [
  {
    icon: <Hash className="text-pink-primary" size={32} />,
    title: 'Digital Queue Number',
    description: 'Instantly generate and manage digital queue numbers for your customers via mobile or kiosk.'
  },
  {
    icon: <Clock className="text-pink-primary" size={32} />,
    title: 'Estimated Waiting Time',
    description: 'Provide real-time updates on estimated waiting times to keep customers informed and relaxed.'
  },
  {
    icon: <Bell className="text-pink-primary" size={32} />,
    title: 'Queue Notifications',
    description: 'Automated notifications via WhatsApp, SMS, or app when the customer’s turn is approaching.'
  },
  {
    icon: <LayoutDashboard className="text-pink-primary" size={32} />,
    title: 'Real-time Dashboard',
    description: 'Monitor all service points and queue statuses in real-time from any device.'
  },
  {
    icon: <BarChart3 className="text-pink-primary" size={32} />,
    title: 'Service Analytics',
    description: 'Deep dive into data to understand peak hours, service speed, and staff performance.'
  }
];

export default function Features() {
  return (
    <section id="features" className="py-32 bg-black-primary relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-24">
          <motion.h3 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs font-bold text-pink-primary uppercase tracking-[0.3em] mb-4"
          >
            Key Efficiency Tools
          </motion.h3>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-extrabold tracking-tight mb-6"
          >
            Smarter Tools for <span className="text-pink-primary">Performance</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5, borderColor: '#ec4899' }}
              className="p-8 rounded-2xl border border-slate-border bg-slate-card/30 hover:bg-slate-card/50 transition-all duration-300"
            >
              <div className="mb-6 bg-slate-800 w-12 h-12 rounded-xl flex items-center justify-center border border-slate-700">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
