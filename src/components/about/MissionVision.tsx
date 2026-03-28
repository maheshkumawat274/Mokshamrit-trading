import { motion } from 'motion/react';
import { Target, Eye } from 'lucide-react';
import { aboutContent } from '../../constants';

export default function MissionVision() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-slate-50 p-10 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="bg-primary w-16 h-16 rounded-2xl flex items-center justify-center mb-8 shadow-lg shadow-blue-200">
              <Target className="text-white" size={32} />
            </div>
            <h2 className="text-3xl font-bold text-slate-900 mb-6">Our Mission</h2>
            <p className="text-lg text-slate-600 leading-relaxed">
              {aboutContent.mission}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="bg-slate-900 p-10 rounded-3xl shadow-xl"
          >
            <div className="bg-primary w-16 h-16 rounded-2xl flex items-center justify-center mb-8 shadow-lg shadow-blue-500/20">
              <Eye className="text-white" size={32} />
            </div>
            <h2 className="text-3xl font-bold text-white mb-6">Our Vision</h2>
            <p className="text-lg text-slate-300 leading-relaxed">
              {aboutContent.vision}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
