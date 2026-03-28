import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface ServiceLandingProps {
  title: string;
  description: string;
  details: string;
  features: string[];
  icon: React.ElementType;
  image: string;
}

export default function ServiceLanding({ title, description, details, features, icon: Icon, image }: ServiceLandingProps) {
  return (
    <div className="pt-24">
      {/* Hero Section */}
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
                <Icon className="text-primary" size={32} />
              </div>
              <h1 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight">{title}</h1>
              <p className="text-xl text-slate-300 leading-relaxed mb-8">{description}</p>
              <div className="flex flex-wrap gap-4">
                <Link to="/contact" className="bg-primary text-white px-8 py-4 rounded-full font-bold hover:bg-blue-900 transition-all shadow-lg shadow-blue-900/20">
                  Get a Quote
                </Link>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="rounded-3xl overflow-hidden shadow-2xl border-4 border-slate-800"
            >
              <img src={image} alt={title} className="w-full h-auto object-cover" referrerPolicy="no-referrer" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Details Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold text-slate-900 mb-6">Service Overview</h2>
              <p className="text-lg text-slate-600 leading-relaxed mb-8">{details}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {features.map((feature) => (
                  <div key={feature} className="flex items-center space-x-3 bg-slate-50 p-4 rounded-xl border border-slate-100">
                    <CheckCircle2 className="text-primary" size={20} />
                    <span className="font-semibold text-slate-700">{feature}</span>
                  </div>
                ))}
              </div>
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
    </div>
  );
}
