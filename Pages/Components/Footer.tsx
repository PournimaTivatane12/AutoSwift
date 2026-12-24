
import React from 'react';
import { Phone, Mail, MapPin, Facebook, Twitter, Instagram } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-bold mb-4">AutoSwift</h3>
            <p className="text-gray-400 leading-relaxed">
              Your premier and trusted destination for buying and selling cars in the Kingdom. We strive to provide the best experience with transparency and security.
            </p>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-blue-400 transition">All Cars</a></li>
              <li><a href="#" className="hover:text-blue-400 transition">Latest Offers</a></li>
              <li><a href="#" className="hover:text-blue-400 transition">Contact Us</a></li>
              <li><a href="#" className="hover:text-blue-400 transition">Privacy Policy</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4">Connect With Us</h4>
            <ul className="space-y-4 text-gray-400">
              <li className="flex items-center space-x-3">
                <Phone size={18} className="text-blue-500" />
                <span>920012345</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={18} className="text-blue-500" />
                <span>info@autoswift.sa</span>
              </li>
              <li className="flex items-center space-x-3">
                <MapPin size={18} className="text-blue-500" />
                <span>Riyadh, Al Nakheel</span>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4">Follow Us</h4>
            <div className="flex space-x-4">
              <a href="#" className="p-2 bg-gray-800 rounded-full hover:bg-blue-600 transition"><Facebook size={20} /></a>
              <a href="#" className="p-2 bg-gray-800 rounded-full hover:bg-blue-400 transition"><Twitter size={20} /></a>
              <a href="#" className="p-2 bg-gray-800 rounded-full hover:bg-pink-600 transition"><Instagram size={20} /></a>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-800 pt-8 text-center text-gray-500 text-sm">
          All Rights Reserved © {new Date().getFullYear()} AutoSwift Arabia
        </div>
      </div>
    </footer>
  );
};

export default Footer;
