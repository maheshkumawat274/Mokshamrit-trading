import { motion } from 'motion/react';
import { Recycle } from 'lucide-react';

export default function Hero() {
  return (
    <section className="bg-slate-900 text-white py-20 overflow-hidden relative">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/10 skew-x-12 translate-x-1/4"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="bg-primary/20 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 border border-primary/30">
              <Recycle className="text-primary" size={32} />
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight">Scrap Trading</h1>
            <p className="text-xl text-slate-300 leading-relaxed mb-8">
              We deal in high-quality metal scrap and recyclable materials, ensuring sustainable and efficient trading solutions for industries.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="rounded-3xl overflow-hidden shadow-2xl border-4 border-slate-800"
          >
            <img 
              src="https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&q=80&w=1000" 
              alt="Scrap Trading" 
              className="w-full h-auto object-cover" 
              referrerPolicy="no-referrer" 
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
