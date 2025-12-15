import React from 'react';
import { Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-100 py-12">
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="text-center md:text-left">
          <p className="font-black-ops-one text-xl text-gray-800">SUDEEP.</p>
          <p className="text-gray-500 text-sm mt-1">
            © {new Date().getFullYear()} Sudeep Bogati. All rights reserved.
          </p>
        </div>

        <div className="flex items-center gap-2 text-gray-600 text-sm font-medium">
          <span>Made with</span>
          <Heart className="w-4 h-4 text-red-500 fill-red-500 animate-pulse" />
          <span>in Kathmandu</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;