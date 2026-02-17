
import React, { useEffect } from 'react';
import { TEAM, TIMELINE, COLORS } from '../constant';
import { ArrowRight, Award, Target, Users } from 'lucide-react';

const AboutPage: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-24 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Page Hero */}
      <section className="relative h-[60vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1541888946425-d81bb19480c5?auto=format&fit=crop&q=80&w=2000"
            alt="Construction Detail"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-blue-900/80"></div>
        </div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-3xl space-y-6">
            <h1 className="text-5xl md:text-7xl font-serif text-white">Our Story. Our <span className="text-sky-400">Legacy.</span></h1>
            <p className="text-xl text-sky-100 font-light max-w-xl">
              Since 2008, Inscape has been redefining the skyline of luxury residential development through a blend of engineering rigor and artistic vision.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <h2 className="text-blue-900 text-sm font-black uppercase tracking-[0.3em]">Our Philosophy</h2>
                <p className="text-4xl font-serif text-slate-900">Architecture that <span className="text-sky-500 italic">Inspires</span></p>
              </div>
              <p className="text-slate-600 leading-relaxed text-lg">
                We believe that every structure should tell a story. At Inscape, we don't just build walls; we create environments that foster growth, tranquility, and inspiration. Our team combines decades of on-site experience with cutting-edge architectural theory to deliver homes that are as functional as they are beautiful.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="p-6 bg-slate-50 rounded-2xl space-y-3">
                  <div className="w-12 h-12 rounded-xl bg-blue-900 text-sky-400 flex items-center justify-center">
                    <Target className="w-6 h-6" />
                  </div>
                  <h4 className="font-bold text-blue-900">Precision</h4>
                  <p className="text-sm text-slate-500">Every millimeter matters. Our quality control is the strictest in the industry.</p>
                </div>
                <div className="p-6 bg-slate-50 rounded-2xl space-y-3">
                  <div className="w-12 h-12 rounded-xl bg-sky-500 text-white flex items-center justify-center">
                    <Award className="w-6 h-6" />
                  </div>
                  <h4 className="font-bold text-blue-900">Excellence</h4>
                  <p className="text-sm text-slate-500">Multiple AIA awards testify to our commitment to design purity.</p>
                </div>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1503387762-592dee58c460?auto=format&fit=crop&q=80&w=1000"
                alt="Architectural Drawing"
                className="rounded-3xl shadow-2xl"
              />
              <div className="absolute -bottom-10 -left-10 bg-blue-900 p-10 rounded-3xl text-white hidden md:block">
                <p className="text-4xl font-serif mb-2">16+</p>
                <p className="text-xs uppercase tracking-widest font-bold text-sky-400">States covered</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-6">
          <div className="text-center space-y-4 mb-20">
            <h2 className="text-blue-900 text-sm font-black uppercase tracking-[0.3em]">The Visionaries</h2>
            <p className="text-4xl font-serif text-slate-900">Leadership & <span className="text-sky-500">Innovation</span></p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {TEAM.map((member) => (
              <div key={member.id} className="group">
                <div className="relative rounded-3xl overflow-hidden aspect-[4/5] mb-6">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-blue-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-8 text-center">
                    <p className="text-white text-sm italic">{member.bio}</p>
                  </div>
                </div>
                <h4 className="text-2xl font-serif text-blue-900">{member.name}</h4>
                <p className="text-sky-500 font-bold uppercase text-xs tracking-widest">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 bg-blue-900 text-white overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto space-y-16">
            <div className="text-center space-y-4">
              <h2 className="text-sky-400 text-sm font-black uppercase tracking-[0.3em]">Our Journey</h2>
              <p className="text-4xl font-serif">A History of <span className="italic">Excellence</span></p>
            </div>

            <div className="relative space-y-12">
              <div className="absolute left-[15px] top-0 bottom-0 w-px bg-white/20 md:left-1/2"></div>

              {TIMELINE.map((event, idx) => (
                <div key={idx} className={`relative flex items-center gap-8 md:gap-0 ${idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                  <div className="flex-1 hidden md:block"></div>
                  <div className="w-8 h-8 rounded-full bg-sky-500 border-4 border-blue-900 relative z-10 shrink-0"></div>
                  <div className="flex-1 bg-white/5 backdrop-blur-md p-8 rounded-3xl border border-white/10 hover:bg-white/10 transition-all">
                    <span className="text-sky-400 font-bold text-xl mb-2 block">{event.year}</span>
                    <h5 className="text-xl font-bold mb-3">{event.title}</h5>
                    <p className="text-sky-100/70 text-sm leading-relaxed">{event.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 text-center">
          <div className="max-w-2xl mx-auto space-y-8">
            <h2 className="text-4xl font-serif text-blue-900">Ready to start your <span className="text-sky-500 italic">Inscape</span> journey?</h2>
            <p className="text-slate-500">Contact our project development team for a confidential consultation about your residential goals.</p>
            <button className="bg-sky-500 text-white px-10 py-5 rounded-full font-bold shadow-xl hover:bg-blue-900 transition-all transform hover:scale-105 inline-flex items-center gap-4 group">
              Get Started Today
              <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
