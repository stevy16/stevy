import { Github, Twitter, Linkedin, Facebook } from 'lucide-react';

export default function Footer() {
  return (
    <footer id="footer" className="bg-black border-t border-slate-800 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-pink-primary rounded-lg flex items-center justify-center font-bold text-black text-xs">
                A
              </div>
              <span className="text-xl font-bold tracking-tight">Antri<span className="text-pink-primary">Ku</span></span>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed">
              Leading the digital transformation of queue management for modern businesses worldwide.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-6">Product</h4>
            <ul className="space-y-4 text-sm text-slate-400">
              <li><a href="#" className="hover:text-pink-primary transition-colors">Features</a></li>
              <li><a href="#" className="hover:text-pink-primary transition-colors">Pricing</a></li>
              <li><a href="#" className="hover:text-pink-primary transition-colors">Dashboard</a></li>
              <li><a href="#" className="hover:text-pink-primary transition-colors">API</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-6">Company</h4>
            <ul className="space-y-4 text-sm text-slate-400">
              <li><a href="#" className="hover:text-pink-primary transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-pink-primary transition-colors">Blog</a></li>
              <li><a href="#" className="hover:text-pink-primary transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-pink-primary transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-6">Connect</h4>
            <div className="flex gap-4">
              {[Github, Twitter, Linkedin, Facebook].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full border border-slate-800 flex items-center justify-center text-slate-500 hover:text-pink-primary hover:border-pink-primary transition-all">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>
        </div>
        
        <div className="pt-8 border-t border-slate-900 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] uppercase tracking-widest text-slate-600 font-mono">
          <p>© {new Date().getFullYear()} AntriKu • v2.0 Cloud Hosted</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-pink-primary">Privacy</a>
            <a href="#" className="hover:text-pink-primary">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
