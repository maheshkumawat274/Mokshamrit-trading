import { motion } from 'motion/react';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Features from './Features';

export default function Details() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-slate-900 mb-6">Service Overview</h2>
            <p className="text-lg text-slate-600 leading-relaxed mb-8">
              Our electronics division handles a wide range of products, from industrial components to consumer gadgets. We source from reputable manufacturers worldwide to ensure that every product we trade meets international safety and performance standards. Our team provides technical insights to help clients choose the right solutions for their needs.
            </p>
            <Features />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-slate-50 p-10 rounded-3xl border border-slate-100"
          >
            <h3 className="text-2xl font-bold text-slate-900 mb-6">Why Partner With Us?</h3>
            <ul className="space-y-6">
              {[
                "Global sourcing network for competitive pricing",
                "Strict quality control and inspection processes",
                "Efficient logistics and supply chain management",
                "Transparent and reliable business transactions"
              ].map((item, i) => (
                <li key={i} className="flex items-start space-x-4">
                  <div className="bg-primary text-white p-1 rounded-full mt-1">
                    <CheckCircle2 size={16} />
                  </div>
                  <p className="text-slate-600 font-medium">{item}</p>
                </li>
              ))}
            </ul>
            <div className="mt-10 pt-10 border-t border-slate-200">
              <Link to="/contact" className="flex items-center text-primary font-bold group">
                Contact our experts for more details
                <ArrowRight className="ml-2 group-hover:translate-x-2 transition-transform" size={20} />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
