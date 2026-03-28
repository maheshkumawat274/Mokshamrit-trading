import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { homeContent, servicesContent } from '../../constants';

export default function ServicesSummary() {
  const { services } = homeContent;

  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-primary font-bold uppercase tracking-widest text-sm mb-4 block"
          >
            Our Expertise
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl font-bold text-slate-900 mb-4"
          >
            Diversified Trading Solutions
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-600 max-w-2xl mx-auto text-lg"
          >
            We provide comprehensive trading services across multiple industries with a focus on quality and reliability.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((serviceName, index) => {
            const service = servicesContent.find(s => s.title === serviceName) || servicesContent[0];
            return (
              <motion.div
                key={serviceName}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 group border border-slate-100 flex flex-col h-full"
              >
                <div className="relative w-full h-48 mb-6 overflow-hidden rounded-xl">
                  <img 
                    src={service.image} 
                    alt={serviceName}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-primary/10 group-hover:bg-transparent transition-colors duration-300"></div>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{serviceName}</h3>
                <p className="text-slate-500 mb-6 text-sm leading-relaxed flex-grow">
                  High-quality solutions and reliable trading for your business needs in {serviceName.toLowerCase()}.
                </p>
                <Link
                  to={`/services/${service.slug}`}
                  className="inline-flex items-center text-primary font-bold text-sm hover:text-blue-900 transition-colors"
                >
                  Learn More <ArrowRight className="ml-1" size={16} />
                </Link>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-16 text-center">
          <Link
            to="/services"
            className="inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-white transition-all duration-200 bg-slate-900 rounded-full hover:bg-slate-800 shadow-lg"
          >
            View All Services
          </Link>
        </div>
      </div>
    </section>
  );
}
