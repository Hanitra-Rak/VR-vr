import React from 'react';
import { ArrowRight, Play } from 'lucide-react';

const Hero = () => {
  return (
    <section className="pt-20 pb-16 lg:pt-32 lg:pb-24 bg-gradient-to-br from-purple-900 via-purple-800 to-purple-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Video Banner */}
        <div className="mb-12 lg:mb-16">
          <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-pink-300/20 max-w-4xl mx-auto">
            <div className="aspect-video bg-gradient-to-br from-purple-700 to-purple-600 flex items-center justify-center relative">
              {/* Video placeholder with play button */}
              <video 
                className="absolute inset-0 w-full h-full object-cover"
                autoPlay 
                muted 
                loop
                poster="https://images.pexels.com/photos/8728382/pexels-photo-8728382.jpeg?auto=compress&cs=tinysrgb&w=1200"
              >
                <source src="https://player.vimeo.com/external/434045526.sd.mp4?s=c27eecc69a27dbc4ff2b87d38afc35f1a9e7c02d&profile_id=139&oauth2_token_id=57447761" type="video/mp4" />
              </video>
              
              {/* Overlay with play button */}
              <div className="absolute inset-0 bg-purple-900/40 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-16 h-16 bg-pink-500/90 rounded-full flex items-center justify-center mb-3 mx-auto hover:bg-pink-400 transition-colors duration-300 cursor-pointer group backdrop-blur-sm">
                    <Play size={24} className="text-white ml-1 group-hover:scale-110 transition-transform duration-200" />
                  </div>
                  <p className="text-white font-semibold text-lg drop-shadow-lg">Découvrez Virtual Space en vidéo</p>
                  <p className="text-pink-200 text-sm mt-1 drop-shadow-md">Expériences VR immersives</p>
                </div>
              </div>
            
              {/* Floating elements */}
              <div className="absolute top-4 right-4 w-10 h-10 bg-pink-300/30 rounded-full flex items-center justify-center backdrop-blur-sm">
                <span className="text-white text-xs font-bold">VR</span>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
            Plongez dans l'univers
            <span className="block bg-gradient-to-r from-pink-300 to-pink-200 bg-clip-text text-transparent">
              immersif de Virtual Space
            </span>
          </h1>
          
          <p className="text-xl sm:text-2xl text-pink-100 mb-8 max-w-3xl mx-auto leading-relaxed">
            Des expériences VR inoubliables, accessibles à tous, dès maintenant
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a href="https://calendly.com/hanitranahitantsoa/30min?month=2025-07" target="_blank" rel="noopener noreferrer" className="group bg-gradient-to-r from-pink-500 to-pink-400 text-white px-8 py-4 rounded-full font-semibold text-lg hover:from-pink-600 hover:to-pink-500 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 flex items-center gap-2">
              Je réserve ma session
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform duration-200" />
            </a>
            
            <button className="group bg-transparent text-white px-8 py-4 rounded-full font-semibold text-lg border-2 border-pink-300 hover:bg-pink-300 hover:text-purple-900 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 flex items-center gap-2">
              <Play size={20} className="group-hover:scale-110 transition-transform duration-200" />
              Je découvre les offres
            </button>
          </div>
        </div>

        {/* Decorative elements */}
        <div className="mt-16 relative">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-64 h-64 bg-gradient-to-r from-pink-400 to-pink-300 rounded-full opacity-30 blur-3xl"></div>
          </div>
          <div className="relative bg-purple-800/50 backdrop-blur-sm rounded-2xl p-6 mx-auto max-w-xl shadow-xl border border-pink-300/20">
            <div className="flex items-center justify-center">
              <div className="w-full h-32 bg-gradient-to-br from-purple-700 to-purple-600 rounded-xl flex items-center justify-center border border-pink-300/30 relative overflow-hidden">
                <img 
                  src="https://images.pexels.com/photos/8728381/pexels-photo-8728381.jpeg?auto=compress&cs=tinysrgb&w=600" 
                  alt="Aperçu VR Experience"
                  className="w-full h-full object-cover opacity-70"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-white font-semibold text-lg drop-shadow-lg">Aperçu VR Experience</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;