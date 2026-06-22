import React from 'react';
import { ArrowRight, Calendar } from 'lucide-react';

const CTA = () => {
  return (
    <section className="py-16 lg:py-24 bg-gradient-to-r from-purple-900 via-purple-800 to-purple-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="bg-purple-800/50 backdrop-blur-sm rounded-3xl p-12 border border-pink-300/20 shadow-2xl">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
            Prêt à vivre l'expérience 
            <span className="bg-gradient-to-r from-pink-300 to-pink-200 bg-clip-text text-transparent">
              {" "}Virtual Space ?
            </span>
          </h2>
          
          <p className="text-xl text-pink-100 mb-8 max-w-2xl mx-auto leading-relaxed">
            Réservez dès maintenant votre session VR et plongez dans des mondes extraordinaires. 
            Une aventure inoubliable vous attend !
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a href="https://calendly.com/hanitranahitantsoa/30min?month=2025-07" target="_blank" rel="noopener noreferrer" className="group bg-gradient-to-r from-pink-500 to-pink-400 text-white px-8 py-4 rounded-full font-semibold text-lg hover:from-pink-600 hover:to-pink-500 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 flex items-center gap-2">
              <Calendar size={20} className="group-hover:scale-110 transition-transform duration-200" />
              Je réserve ma session
            </a>
            
            <button className="group bg-transparent text-white px-8 py-4 rounded-full font-semibold text-lg border-2 border-pink-300 hover:bg-pink-300 hover:text-purple-900 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 flex items-center gap-2">
              Je découvre les offres
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform duration-200" />
            </button>
          </div>

          {/* Decorative elements */}
          <div className="mt-8 flex justify-center space-x-4">
            <div className="w-2 h-2 bg-pink-300 rounded-full animate-pulse"></div>
            <div className="w-2 h-2 bg-pink-400 rounded-full animate-pulse delay-75"></div>
            <div className="w-2 h-2 bg-pink-300 rounded-full animate-pulse delay-150"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;