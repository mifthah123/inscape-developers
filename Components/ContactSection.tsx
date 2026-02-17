
'use client';

import React from 'react';
import { MapPin, Phone, Mail } from 'lucide-react';

const ContactSection: React.FC = () => {
  return (
    <section id="contact" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-blue-900 text-sm font-black uppercase tracking-[0.3em]">Get in Touch</h2>
          <p className="text-4xl font-serif text-slate-900">Let's Discuss Your <span className="text-sky-500">Project</span></p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-20">
          {/* Visit Us */}
          <div className="flex flex-col items-center text-center space-y-4 group">
            <div className="w-16 h-16 rounded-full bg-slate-50 text-sky-500 flex items-center justify-center transition-transform group-hover:scale-110 duration-300">
              <MapPin className="w-8 h-8" />
            </div>
            <h3 className="text-slate-500 font-bold tracking-widest uppercase">Visit Us</h3>
            <p className="text-slate-400 text-sm leading-relaxed max-w-xs">
              Visit our studio to discuss your vision in person.
            </p>
            <p className="text-sky-500 font-bold">
              123 Architectural Way, NY 1001
            </p>
          </div>

          {/* Call Us */}
          <div className="flex flex-col items-center text-center space-y-4 group">
            <div className="w-16 h-16 rounded-full bg-slate-50 text-sky-500 flex items-center justify-center transition-transform group-hover:scale-110 duration-300">
              <Phone className="w-8 h-8" />
            </div>
            <h3 className="text-slate-500 font-bold tracking-widest uppercase">Call Us</h3>
            <p className="text-slate-400 text-sm leading-relaxed max-w-xs">
              Mon-Fri from 8am to 5pm.
            </p>
            <p className="text-sky-500 font-bold">
              +1 (555) 800-4000
            </p>
          </div>

          {/* Contact Us */}
          {/* <div className="flex flex-col items-center text-center space-y-4 group">
            <div className="w-16 h-16 rounded-full bg-slate-50 text-sky-500 flex items-center justify-center transition-transform group-hover:scale-110 duration-300">
              <Mail className="w-8 h-8" />
            </div>
            <h3 className="text-slate-500 font-bold tracking-widest uppercase">Contact Us</h3>
            <p className="text-slate-400 text-sm leading-relaxed max-w-xs">
              Send us an email anytime.
            </p>
            <p className="text-sky-500 font-bold">
              projects@inscape.build
            </p>
          </div> */}
        </div>


      </div>
    </section>
  );
};

export default ContactSection;
