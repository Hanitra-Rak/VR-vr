import React from 'react';
import { MapPin, Users, Zap } from 'lucide-react';

const About = () => {
  return (
    <section className="py-16 lg:py-24 bg-gradient-to-br from-purple-800 to-purple-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image placeholder */}
          <div className="relative">
            <div className="bg-gradient-to-br from-pink-500 to-pink-400 rounded-2xl p-8 shadow-2xl">
              <div className="bg-purple-900/30 backdrop-blur-sm rounded-xl overflow-hidden h-80 relative">
                <img 
                  src="https://images.pexels.com/photos/8728380/pexels-photo-8728380.jpeg?auto=compress&cs=tinysrgb&w=800" 
                  alt="Expérience VR immersive"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-purple-900/50 flex items-center justify-center">
                  <div className="text-center text-white">
                    <div className="w-20 h-20 mx-auto mb-3 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                      <Zap size={32} />
                    </div>
                    <h3 className="text-xl font-bold mb-2 drop-shadow-lg">Expérience VR 360°</h3>
                    <p className="text-white/90 drop-shadow-md">Technologie immersive de pointe</p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Floating elements */}
            <div className="absolute -top-4 -right-4 w-16 h-16 bg-pink-300 rounded-full flex items-center justify-center shadow-lg">
              <Users size={24} className="text-purple-900" />
            </div>
            <div className="absolute -bottom-4 -left-4 w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg">
              <MapPin size={16} className="text-purple-900" />
            </div>
          </div>

          {/* Content */}
          <div>
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
              À propos de 
              <span className="bg-gradient-to-r from-pink-300 to-pink-200 bg-clip-text text-transparent">
                {" "}Virtual Space
              </span>
            </h2>
            
            <div className="prose prose-lg text-pink-100 mb-8">
              <p className="text-lg leading-relaxed">
                Virtual Space est une salle de jeux immersive nouvelle génération, située à Diego Suarez. 
                Notre mission : rendre la réalité virtuelle accessible à tous, pour se divertir, apprendre 
                et voyager autrement.
              </p>
              <p className="text-lg leading-relaxed">
                Grâce à une technologie de pointe et une équipe passionnée, nous offrons une expérience 
                inédite à Madagascar.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-pink-300/20 rounded-xl flex items-center justify-center">
                  <Zap size={20} className="text-pink-300" />
                </div>
                <div>
                  <h4 className="font-semibold text-white">Technologie avancée</h4>
                  <p className="text-pink-100 text-sm">Équipements dernière génération</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-pink-300/20 rounded-xl flex items-center justify-center">
                  <Users size={20} className="text-pink-300" />
                </div>
                <div>
                  <h4 className="font-semibold text-white">Équipe experte</h4>
                  <p className="text-pink-100 text-sm">Accompagnement personnalisé</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;