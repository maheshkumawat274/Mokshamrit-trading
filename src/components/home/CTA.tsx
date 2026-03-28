import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { homeContent } from '../../constants';

export default function CTA() {
  const { cta } = homeContent;

  return (
    <section className="py-20 bg-primary">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            {cta.title}
          </h2>
          <p className="text-xl text-slate-200 mb-10 max-w-2xl mx-auto">
            {cta.description}
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center justify-center px-10 py-4 text-lg font-bold text-primary transition-all duration-200 bg-white rounded-full hover:bg-slate-50 shadow-xl"
          >
            {cta.button}
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
