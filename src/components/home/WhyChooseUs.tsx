import { motion } from 'motion/react';
import {  ShieldCheck, Globe, Clock, Award, TrendingUp } from 'lucide-react';
import { homeContent } from '../../constants';

const icons = [ShieldCheck, Globe, Award, TrendingUp, Globe, Clock];

export default function WhyChooseUs() {
  const { whyChooseUs } = homeContent;

  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-primary font-bold uppercase tracking-widest text-sm mb-4 block">Why Choose Us</span>
            <h2 className="text-4xl font-bold text-slate-900 mb-8 leading-tight">
              Committed to Excellence in Global Trading
            </h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {whyChooseUs.map((item, index) => {
                const Icon = icons[index % icons.length];
                return (
                  <motion.div
                    key={item}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-start space-x-4 p-4 rounded-xl hover:bg-slate-50 transition-colors group"
                  >
                    <div className="bg-slate-100 p-2 rounded-lg group-hover:bg-primary transition-colors">
                      <Icon className="text-primary group-hover:text-white" size={20} />
                    </div>
                    <span className="text-slate-700 font-semibold leading-tight">{item}</span>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&q=80&w=1000"
                alt="Logistics"
                className="w-full h-[500px] object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Decorative element */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary/10 rounded-full blur-2xl"></div>
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-indigo-600/10 rounded-full blur-2xl"></div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
