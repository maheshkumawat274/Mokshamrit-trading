import { motion } from 'motion/react';
import { aboutContent } from '../../constants';

export default function AboutHero() {
  return (
    <section className="pt-32 pb-20 bg-slate-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-primary font-bold uppercase tracking-widest text-sm mb-4 block">Our Story</span>
            <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 mb-8 leading-tight">
              {aboutContent.title}
            </h1>
            <p className="text-xl text-slate-700 font-semibold mb-6">
              {aboutContent.description}
            </p>
            <p className="text-lg text-slate-600 leading-relaxed">
              {aboutContent.extended}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=1000"
                alt="Team working"
                className="w-full h-auto object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-primary rounded-full flex items-center justify-center text-white text-center p-4 shadow-xl">
              <p className="font-bold text-sm uppercase tracking-tighter">Excellence in Service</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
