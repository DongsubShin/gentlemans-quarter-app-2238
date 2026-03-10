import React from 'react';
import { Header } from '../components/layout/Header';

export const LandingPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <section id="home" className="pt-32 pb-20 lg:pt-48 lg:pb-32 bg-secondary relative overflow-hidden">
          <div className="absolute inset-0 opacity-20">
            <img 
              src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&q=80" 
              alt="Barber Shop Background" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="max-w-2xl">
              <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
                Precision Grooming for the <span className="text-primary">Modern Gentleman</span>
              </h1>
              <p className="text-lg text-gray-300 mb-10 leading-relaxed">
                Experience the perfect blend of traditional barbering techniques and contemporary style. 
                Our master barbers are dedicated to your craft.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="bg-primary text-white px-8 py-4 rounded-md font-bold hover:bg-red-700 transition-all shadow-lg">
                  Book Appointment
                </button>
                <button className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-8 py-4 rounded-md font-bold hover:bg-white/20 transition-all">
                  View Live Queue
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};