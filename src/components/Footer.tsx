import React from 'react';
import { MapPin, Phone, Clock, Facebook, Instagram, Twitter, Accessibility } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-chinese-gray pt-16 pb-8 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* About */}
          <div>
            <h3 className="text-2xl font-serif text-chinese-gold mb-6">Taste of China</h3>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Experience the authentic flavors of China right here in Saheed Nagar. Cozy, romantic, and trendy atmosphere perfect for any occasion.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-chinese-red transition-colors"><Facebook className="h-5 w-5" /></a>
              <a href="#" className="text-gray-400 hover:text-chinese-red transition-colors"><Instagram className="h-5 w-5" /></a>
              <a href="#" className="text-gray-400 hover:text-chinese-red transition-colors"><Twitter className="h-5 w-5" /></a>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-serif text-white mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-gray-400">
                <MapPin className="h-5 w-5 text-chinese-red shrink-0 mt-0.5" />
                <span>Saheed Nagar, Bhubaneswar<br/>Odisha, India</span>
              </li>
              <li className="flex items-center gap-3 text-gray-400">
                <Phone className="h-5 w-5 text-chinese-red shrink-0" />
                <span>+91 90400 22203</span>
              </li>
              <li className="flex items-start gap-3 text-gray-400 mt-4 pt-4 border-t border-gray-800">
                <Accessibility className="h-5 w-5 text-chinese-gold shrink-0 mt-0.5" />
                <span>Fully wheelchair-accessible seating and restrooms available.</span>
              </li>
            </ul>
          </div>

          {/* Hours & Info */}
          <div>
            <h4 className="text-lg font-serif text-white mb-6">Opening Hours</h4>
            <ul className="space-y-3 text-gray-400">
              <li className="flex justify-between">
                <span>Monday - Friday</span>
                <span>11:00 AM - 10:30 PM</span>
              </li>
              <li className="flex justify-between">
                <span>Saturday - Sunday</span>
                <span>11:00 AM - 11:30 PM</span>
              </li>
            </ul>
            <div className="mt-6 p-4 bg-black/30 rounded-lg border border-gray-800">
              <h5 className="text-chinese-gold font-medium mb-2 flex items-center gap-2">
                <Clock className="h-4 w-4" /> Parking Info
              </h5>
              <p className="text-sm text-gray-400">Free parking, street parking, and paid parking available nearby.</p>
            </div>
          </div>
        </div>

        <div className="text-center pt-8 border-t border-gray-800 text-gray-500 text-sm">
          <p>&copy; {new Date().getFullYear()} Taste of China, Saheed Nagar. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
