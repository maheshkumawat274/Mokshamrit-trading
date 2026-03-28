import { motion } from 'motion/react';
import { careerContent } from '../../constants';
import { Briefcase, GraduationCap, Users, Zap } from 'lucide-react';

const benefitIcons = [Zap, Users, GraduationCap, Briefcase];

export default function CareerHero() {
  return (
    <section className="pt-32 pb-20 bg-slate-900 text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-primary font-bold uppercase tracking-widest text-sm mb-4 block">Join Our Team</span>
            <h1 className="text-4xl md:text-6xl font-extrabold mb-8 leading-tight">
              {careerContent.title}
            </h1>
            <p className="text-xl text-slate-300 leading-relaxed mb-12">
              {careerContent.description}
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {careerContent.benefits.map((benefit, index) => {
                const Icon = benefitIcons[index % benefitIcons.length];
                return (
                  <div key={benefit} className="flex items-center space-x-4 bg-slate-800/50 p-4 rounded-2xl border border-slate-700">
                    <div className="bg-primary/20 p-2 rounded-lg">
                      <Icon className="text-primary" size={20} />
                    </div>
                    <span className="font-semibold text-slate-200">{benefit}</span>
                  </div>
                );
              })}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative hidden lg:block"
          >
            <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-slate-800">
              <img
                src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&q=80&w=1000"
                alt="Careers"
                className="w-full h-auto object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
