
'use client';

import React from 'react';
import { Facebook, Twitter, Instagram, Linkedin, MapPin, Phone, Mail, ArrowRight } from 'lucide-react';
import Logo from './Logo';
import { SERVICES } from '../constant';

const Footer: React.FC = () => {
  return (
    <footer className="bg-blue-900 text-white pt-20 pb-10 border-t border-sky-900/30">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Column 1: Brand */}
          <div className="space-y-6">
            <Logo variant="white" />
            <p className="text-sky-100/60 text-sm leading-relaxed">
              Transforming residential dreams into architectural landmarks with precision, passion, and sustainable innovation.
            </p>
            <div className="flex gap-4">
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full bg-blue-800 flex items-center justify-center hover:bg-sky-500 transition-all duration-300 group">
                  <Icon className="w-4 h-4 text-sky-200 group-hover:text-white" />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-white">Quick Links</h4>
            <ul className="space-y-4">
              {['Home', 'About Us', 'Our Projects', 'Process', 'Contact'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-sky-100/60 hover:text-sky-400 transition-colors text-sm flex items-center gap-2 group">
                    <ArrowRight className="w-3 h-3 opacity-0 -ml-2 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Expertise */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-white">Our Expertise</h4>
            <ul className="space-y-4">
              {SERVICES.slice(0, 5).map((service) => (
                <li key={service.id}>
                  <a href="#" className="text-sky-100/60 hover:text-sky-400 transition-colors text-sm">
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-white">Get in Touch</h4>
            <ul className="space-y-6">
              <li className="flex gap-4">
                <MapPin className="w-5 h-5 text-sky-500 shrink-0 mt-1" />
                <span className="text-sky-100/60 text-sm">
                  123 Architectural Way,<br />
                  Design District, NY 10012
                </span>
              </li>
              <li className="flex gap-4">
                <Phone className="w-5 h-5 text-sky-500 shrink-0" />
                <span className="text-sky-100/60 text-sm">+1 (555) 800-4000</span>
              </li>
              <li className="flex gap-4">
                <Mail className="w-5 h-5 text-sky-500 shrink-0" />
                <span className="text-sky-100/60 text-sm">projects@inscape.build</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-sky-900/30 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-sky-100/40">
          <p>© {new Date().getFullYear()} Inscape Builders & Developers. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
