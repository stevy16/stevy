import { NavLink } from 'react-router-dom';
import { motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'About', path: '/about' },
  ];

  return (
    <nav id="navbar" className="fixed w-full z-50 bg-black/90 backdrop-blur-md border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <NavLink to="/" className="flex items-center gap-2">
            <motion.div 
              whileHover={{ rotate: 180 }}
              className="w-8 h-8 bg-pink-primary rounded-lg flex items-center justify-center font-bold text-black"
            >
              A
            </motion.div>
            <span className="text-2xl font-bold tracking-tight">Antri<span className="text-pink-primary">Ku</span></span>
          </NavLink>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8 lowercase">
            <div className="flex gap-8 text-sm font-medium uppercase tracking-widest">
              {navLinks.map((link) => (
                <NavLink
                  key={link.name}
                  to={link.path}
                  className={({ isActive }) =>
                    `pb-1 transition-colors hover:text-white ${
                      isActive ? 'text-pink-primary border-b-2 border-pink-primary' : 'text-slate-400'
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              ))}
            </div>
            <button className="px-6 py-2 border border-pink-primary text-pink-primary rounded-full text-sm font-bold hover:bg-pink-primary hover:text-black transition-all">
              Login
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-400">
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-black-primary border-b border-pink px-4 py-6 flex flex-col gap-4"
        >
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className={({ isActive }) =>
                `text-lg font-medium ${isActive ? 'text-pink-primary' : 'text-gray-400'}`
              }
            >
              {link.name}
            </NavLink>
          ))}
          <button className="bg-pink-primary text-black px-6 py-3 rounded-xl font-semibold text-center">
            Get Started
          </button>
        </motion.div>
      )}
    </nav>
  );
}
