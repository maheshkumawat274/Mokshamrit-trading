import  { useState } from 'react';
import { motion } from 'motion/react';
import { careerContent } from '../../constants';
import { ArrowRight, Mail } from 'lucide-react';
import ApplyModal from './ApplyModal';

export default function Openings() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedJob, setSelectedJob] = useState<string | undefined>();

  const handleApplyClick = (job?: string) => {
    setSelectedJob(job);
    setIsModalOpen(true);
  };

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-primary font-bold uppercase tracking-widest text-sm mb-4 block"
          >
            Current Openings
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl font-bold text-slate-900"
          >
            Explore Opportunities
          </motion.h2>
        </div>

        <div className="max-w-4xl mx-auto space-y-6">
          {careerContent.openings.map((job, index) => (
            <motion.div
              key={job}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group bg-slate-50 p-8 rounded-2xl border border-slate-100 flex flex-col sm:flex-row justify-between items-center hover:bg-white hover:shadow-xl transition-all duration-300"
            >
              <div className="text-center sm:text-left mb-4 sm:mb-0">
                <h3 className="text-2xl font-bold text-slate-900 mb-1 group-hover:text-primary transition-colors">{job}</h3>
                <p className="text-slate-500 font-medium">Full-time • Remote / On-site</p>
              </div>
              <button 
                onClick={() => handleApplyClick(job)}
                className="bg-white text-primary border-2 border-primary px-8 py-3 rounded-full font-bold hover:bg-primary hover:text-white transition-all flex items-center"
              >
                Apply Now <ArrowRight className="ml-2" size={18} />
              </button>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 bg-slate-50 p-10 rounded-3xl text-center border border-slate-100"
        >
          <div className="bg-primary w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-blue-200">
            <Mail className="text-white" size={28} />
          </div>
          <h3 className="text-2xl font-bold text-slate-900 mb-4">Don't see a perfect match?</h3>
          <p className="text-lg text-slate-600 mb-8 max-w-2xl mx-auto">
            {careerContent.applyText}
          </p>
          <button
            onClick={() => handleApplyClick()}
            className="inline-flex items-center justify-center px-10 py-4 text-lg font-bold text-white transition-all duration-200 bg-primary rounded-full hover:bg-blue-900 shadow-lg"
          >
            Send Your Resume
          </button>
        </motion.div>
      </div>

      <ApplyModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        jobTitle={selectedJob}
      />
    </section>
  );
}
