import { motion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';

const features = ["Ferrous & Non-Ferrous Metals", "Industrial Recycling", "Global Sourcing", "Quality Certification"];

export default function Features() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {features.map((feature) => (
        <motion.div 
          key={feature} 
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center space-x-3 bg-slate-50 p-4 rounded-xl border border-slate-100"
        >
          <CheckCircle2 className="text-primary" size={20} />
          <span className="font-semibold text-slate-700">{feature}</span>
        </motion.div>
      ))}
    </div>
  );
}
