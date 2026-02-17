"use client"
import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import {
  ArrowRight,
  ChevronRight,
  MapPin,
  Phone,
  Mail,
  Clock,
  Linkedin,
  Instagram,
  Facebook,
  Quote
} from 'lucide-react';
import Logo from '../Components/Logo';
import Footer from '../Components/Footer';
import AboutPage from '../Components/AboutPage';
import { SERVICES, PROJECTS, COLORS } from '../constant';
import heroBg from '../Assets/hero-bg.jpg';

type Page = 'home' | 'about';

const App: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [currentPage, setCurrentPage] = useState<Page>('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigateTo = (page: Page) => {
    setCurrentPage(page);
    window.scrollTo(0, 0);
  };

  const renderHome = () => (
    <>
      {/* Hero Section */}
      <section id="home" className="relative h-screen flex items-center overflow-hidden bg-slate-50">
        <div className="absolute inset-0 z-0">
          <Image
            src={heroBg}
            alt="Modern Luxury Architecture"
            fill
            className="object-cover"
            priority
            placeholder="blur"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/70 to-transparent/10"></div>
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-3xl text-blue-900 space-y-8 mt-32 md:mt-20">
            {/* <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 border border-blue-200 text-blue-600 text-xs font-bold uppercase tracking-widest">
              <div className="w-1.5 h-1.5 rounded-full bg-blue-600"></div>
              Est. 2008
            </div> */}
            <h1 className="text-5xl md:text-7xl lg:text-9xl font-serif leading-[0.9] text-slate-900">
              The Art of <br />
              <span className="text-sky-500 italic">Sanctuary.</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-500 leading-relaxed font-light max-w-xl">
              At Inscape, we don't just build houses. We create bespoke living experiences designed with precision, passion, and modern elegance.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button
                onClick={() => {
                  const el = document.getElementById('portfolio');
                  el?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="bg-sky-500 text-white px-8 py-4 rounded-full font-bold flex items-center justify-center gap-3 hover:bg-blue-800 transition-all group shadow-xl"
              >
                View Our Projects
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                onClick={() => navigateTo('about')}
                className="border-2 border-blue-900/10 text-blue-900 px-8 py-4 rounded-full font-bold hover:bg-blue-900 hover:text-white transition-all"
              >
                Learn Our Process
              </button>
            </div>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4">
          <div className="w-px h-16 bg-gradient-to-b from-transparent via-blue-900/20 to-blue-900/50"></div>
          <span className="text-[10px] uppercase tracking-widest text-blue-900/40 font-bold">Scroll</span>
        </div>
      </section>

      {/* Services Grid */}
      <section id="services" className="py-24 bg-white relative overflow-hidden">
        <div className="absolute -right-24 top-0 w-96 h-96 bg-sky-50 rounded-full blur-3xl opacity-50"></div>
        <div className="container mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <h2 className="text-blue-900 text-sm font-black uppercase tracking-[0.3em] flex items-center justify-center gap-3">
              Expertise
            </h2>
            <p className="text-4xl md:text-5xl font-serif text-slate-900 leading-tight">
              Comprehensive Solutions for <span className="text-sky-500">Modern Living</span>
            </p>
            <p className="text-slate-500">From conceptualization to the final coat of paint, our integrated approach ensures quality at every stage.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.map((service) => (
              <div
                key={service.id}
                className="group p-10 rounded-3xl bg-slate-50 border border-slate-100 hover:border-sky-200 hover:bg-white hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2"
              >
                <div className="w-16 h-16 rounded-2xl bg-white shadow-lg text-sky-500 flex items-center justify-center mb-8 group-hover:bg-blue-900 group-hover:text-white transition-all duration-500">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-blue-900 mb-4">{service.title}</h3>
                <p className="text-slate-500 leading-relaxed mb-6">{service.description}</p>
                <a href="#" className="inline-flex items-center gap-2 text-sky-500 font-bold text-sm hover:gap-4 transition-all">
                  Learn more <ChevronRight className="w-4 h-4" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-24 bg-slate-50">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
            <div className="space-y-4 max-w-xl">
              <h2 className="text-blue-900 text-sm font-black uppercase tracking-[0.3em]">Featured Work</h2>
              <p className="text-4xl md:text-5xl font-serif text-slate-900 leading-tight">
                Our Signature <span className="text-sky-500">Collections</span>
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {PROJECTS.map((project) => (
              <div key={project.id} className="group relative rounded-3xl overflow-hidden cursor-pointer h-[500px]">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-blue-900/90 via-blue-900/20 to-transparent opacity-60 group-hover:opacity-100 transition-opacity"></div>
                <div className="absolute bottom-0 left-0 p-10 w-full translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <p className="text-sky-300 text-xs font-bold uppercase tracking-widest mb-2">{project.category}</p>
                  <h3 className="text-3xl font-serif text-white mb-4">{project.title}</h3>
                  <p className="text-slate-300 text-sm line-clamp-2 max-w-md opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                    {project.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );

  return (
    <div className="min-h-screen bg-slate-50 selection:bg-sky-200 selection:text-blue-900">
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-500 ${scrolled || currentPage !== 'home' ? 'bg-white shadow-xl py-4' : 'bg-transparent py-8'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div onClick={() => navigateTo('home')} className="cursor-pointer">
            <Logo variant="default" />
          </div>

          <div className="hidden md:flex items-center space-x-10">
            <button
              onClick={() => navigateTo('home')}
              className={`text-sm font-semibold tracking-wide hover:text-sky-500 transition-colors text-blue-900`}
            >
              Home
            </button>
            <button
              onClick={() => navigateTo('about')}
              className={`text-sm font-semibold tracking-wide hover:text-sky-500 transition-colors text-blue-900 ${currentPage === 'about' ? 'text-sky-500' : ''}`}
            >
              About
            </button>
            {['Services', 'Portfolio', 'Contact'].map((item) => (
              <button
                key={item}
                onClick={() => {
                  if (currentPage !== 'home') navigateTo('home');
                  setTimeout(() => {
                    const el = document.getElementById(item.toLowerCase());
                    el?.scrollIntoView({ behavior: 'smooth' });
                  }, 100);
                }}
                className={`text-sm font-semibold tracking-wide hover:text-sky-500 transition-colors text-blue-900`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {currentPage === 'home' ? renderHome() : <AboutPage />}

      {/* Shared Sections: Testimonial & Contact (only if on home or specifically desired) */}
      <section id="contact" className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <div className="space-y-4 mb-16">
              <h2 className="text-blue-900 text-sm font-black uppercase tracking-[0.3em]">Contact Us</h2>
              <p className="text-4xl font-serif text-slate-900">Let's Discuss Your <span className="text-sky-500">Project</span></p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
              {[
                { icon: <MapPin className="w-6 h-6" />, label: "Our Studio", value: "123 Architectural Way, Design District, NY 1001" },
                { icon: <Phone className="w-6 h-6" />, label: "Phone", value: "+1 (555) 800-4000" },
                { icon: <Mail className="w-6 h-6" />, label: "Email", value: "projects@inscape.build" },
              ].map((item, i) => (
                <div key={i} className="flex flex-col items-center group p-6 rounded-3xl bg-slate-50 border border-slate-100 hover:bg-white hover:shadow-xl hover:border-sky-100 transition-all duration-300 transform hover:-translate-y-1">
                  <div className="w-14 h-14 rounded-2xl bg-white shadow-sm text-sky-500 flex items-center justify-center mb-6 group-hover:bg-sky-500 group-hover:text-white transition-colors duration-300">
                    {item.icon}
                  </div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">{item.label}</p>
                  <p className="text-blue-900 font-medium leading-relaxed max-w-[200px]">{item.value}</p>
                </div>
              ))}
            </div>

            <div className="flex justify-center gap-4">
              {[Linkedin, Instagram, Facebook].map((Icon, i) => (
                <a key={i} href="#" className="w-12 h-12 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center hover:bg-blue-900 hover:text-white transition-all transform hover:scale-110 duration-300">
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default App;
