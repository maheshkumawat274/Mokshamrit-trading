import { Link } from 'react-router-dom';
import { User, Camera, MessageCircle, Hash, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-950 text-gray-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Company Info */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-white tracking-tight">Mokshamrit</h3>
            <p className="text-gray-400 leading-relaxed">
              Mokshamrit Trading Company is a dynamic and diversified trading firm committed to delivering high-quality products and reliable services across multiple industries.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-primary transition-colors bg-gray-900 p-2 rounded-lg"><User size={20} /></a>
              <a href="#" className="hover:text-pink-500 transition-colors bg-gray-900 p-2 rounded-lg"><Camera size={20} /></a>
              <a href="#" className="hover:text-primary transition-colors bg-gray-900 p-2 rounded-lg"><MessageCircle size={20} /></a>
              <a href="#" className="hover:text-primary transition-colors bg-gray-900 p-2 rounded-lg"><Hash size={20} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h4 className="text-lg font-semibold text-white border-b border-gray-800 pb-2 inline-block">Quick Links</h4>
            <ul className="space-y-3">
              <li><Link to="/" className="hover:text-primary transition-colors flex items-center space-x-2"><span>Home</span></Link></li>
              <li><Link to="/about" className="hover:text-primary transition-colors flex items-center space-x-2"><span>About Us</span></Link></li>
              <li><Link to="/services" className="hover:text-primary transition-colors flex items-center space-x-2"><span>Services</span></Link></li>
              <li><Link to="/career" className="hover:text-primary transition-colors flex items-center space-x-2"><span>Career</span></Link></li>
              <li><Link to="/contact" className="hover:text-primary transition-colors flex items-center space-x-2"><span>Contact Us</span></Link></li>
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-6">
            <h4 className="text-lg font-semibold text-white border-b border-gray-800 pb-2 inline-block">Our Services</h4>
            <ul className="space-y-3">
              <li><Link to="/services/scrap-trading" className="hover:text-primary transition-colors">Scrap Trading</Link></li>
              <li><Link to="/services/machinery-import" className="hover:text-primary transition-colors">Machinery Import</Link></li>
              <li><Link to="/services/clothing" className="hover:text-primary transition-colors">Clothing</Link></li>
              <li><Link to="/services/metal-scrap" className="hover:text-primary transition-colors">Metal Scrap</Link></li>
              <li><Link to="/services/agri-commodities" className="hover:text-primary transition-colors">Agri Commodities</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            <h4 className="text-lg font-semibold text-white border-b border-gray-800 pb-2 inline-block">Contact Info</h4>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <MapPin className="text-primary mt-1 shrink-0" size={18} />
                <span className="text-gray-400">Your Office Address Here, City, Country</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="text-primary shrink-0" size={18} />
                <span className="text-gray-400">+91 XXXXX XXXXX</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="text-primary shrink-0" size={18} />
                <span className="text-gray-400">info@mokshamrit.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-900 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} Mokshamrit Trading Company. All rights reserved.
          </p>
          <div className="flex space-x-6 text-sm text-gray-500">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
