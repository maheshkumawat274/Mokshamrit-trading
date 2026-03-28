import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { homeContent } from '../../constants';

export default function AboutPreview() {
  const { aboutPreview } = homeContent;

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="rounded-2xl overflow-hidden shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1454165833767-027ffea9e778?auto=format&fit=crop&q=80&w=1000"
                alt="About Mokshamrit"
                className="w-full h-[500px] object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-8 -right-8 bg-primary text-white p-8 rounded-2xl shadow-2xl hidden md:block">
              <p className="text-4xl font-bold mb-1">10+</p>
              <p className="text-sm font-medium uppercase tracking-widest opacity-80">Years Experience</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-primary font-bold uppercase tracking-widest text-sm mb-4 block">About Our Company</span>
            <h2 className="text-4xl font-bold text-slate-900 mb-6 leading-tight">
              {aboutPreview.title}
            </h2>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              {aboutPreview.description}
            </p>

            <div className="space-y-4 mb-10">
              {['Global Network', 'Expert Sourcing', 'Quality Control'].map((item) => (
                <div key={item} className="flex items-center space-x-3">
                  <CheckCircle2 className="text-primary" size={20} />
                  <span className="text-slate-700 font-semibold">{item}</span>
                </div>
              ))}
            </div>

            <Link
              to="/about"
              className="inline-flex items-center text-primary font-bold hover:text-blue-900 transition-colors group"
            >
              Learn More About Us
              <ArrowRight className="ml-2 transition-transform group-hover:translate-x-2" size={20} />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
