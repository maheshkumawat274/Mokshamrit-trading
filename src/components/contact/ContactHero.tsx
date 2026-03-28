import { motion } from 'motion/react';
import { contactContent } from '../../constants';

export default function ContactHero() {
  return (
    <section className="pt-32 pb-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-primary font-bold uppercase tracking-widest text-sm mb-4 block">Connect With Us</span>
          <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 mb-6">
            {contactContent.title}
          </h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
            {contactContent.description}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
