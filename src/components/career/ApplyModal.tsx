
import { motion, AnimatePresence } from 'motion/react';
import { X, Mail, FileText } from 'lucide-react';

interface ApplyModalProps {
  isOpen: boolean;
  onClose: () => void;
  jobTitle?: string;
}

export default function ApplyModal({ isOpen, onClose, jobTitle }: ApplyModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden"
          >
            <div className="bg-primary p-8 text-white relative">
              <button 
                onClick={onClose}
                className="absolute top-4 right-4 text-white/80 hover:text-white transition-colors"
              >
                <X size={24} />
              </button>
              <h3 className="text-2xl font-bold mb-2">Apply for Position</h3>
              {jobTitle && (
                <p className="text-slate-200 font-medium">Role: {jobTitle}</p>
              )}
            </div>
            
            <div className="p-8">
              <div className="flex flex-col items-center text-center space-y-6">
                <div className="bg-slate-50 p-6 rounded-full text-primary">
                  <FileText size={48} />
                </div>
                
                <div className="space-y-4">
                  <h4 className="text-xl font-bold text-slate-900">Submit Your Resume</h4>
                  <p className="text-slate-600 leading-relaxed">
                    To apply for this position, please send your updated resume and a brief cover letter to our HR department.
                  </p>
                </div>

                <div className="w-full bg-slate-50 p-6 rounded-2xl border border-slate-100 flex flex-col items-center space-y-3">
                  <div className="flex items-center space-x-2 text-primary font-bold text-lg">
                    <Mail size={20} />
                    <span>careers@mokshamrit.com</span>
                  </div>
                  <p className="text-sm text-slate-500">Mention the job title in the subject line.</p>
                </div>

                <a
                  href="mailto:careers@mokshamrit.com"
                  className="w-full bg-primary text-white py-4 rounded-xl font-bold text-lg hover:bg-blue-900 transition-all shadow-lg shadow-blue-200 flex items-center justify-center space-x-2"
                >
                  <Mail size={20} />
                  <span>Send Email Now</span>
                </a>
                
                <button 
                  onClick={onClose}
                  className="text-slate-500 font-semibold hover:text-slate-700 transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
