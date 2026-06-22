import React from 'react';
import { Calendar, Gamepad2, Users } from 'lucide-react';

const Features = () => {
  const features = [
    {
      icon: Calendar,
      title: "Réservation simplifiée",
      description: "Choisissez votre créneau en ligne et vivez l'expérience sans attente"
    },
    {
      icon: Gamepad2,
      title: "Expériences variées",
      description: "Jeux, tourisme virtuel, escape game... il y en a pour tous les goûts"
    },
    {
      icon: Users,
      title: "Accompagnement sur place",
      description: "Nos animateurs vous guident pour une immersion totale et sécurisée"
    }
  ];

  return (
    <section className="py-16 lg:py-24 bg-purple-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
            Pourquoi choisir Virtual Space ?
          </h2>
          <p className="text-xl text-pink-100 max-w-2xl mx-auto">
            Une expérience VR complète, pensée pour votre plaisir et votre confort
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group text-center p-8 rounded-2xl bg-purple-800/50 hover:bg-purple-700/50 transition-all duration-300 hover:shadow-xl hover:-translate-y-2 border border-pink-300/20"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-pink-500 to-pink-400 rounded-2xl mb-6 group-hover:scale-110 transition-transform duration-300">
                <feature.icon size={32} className="text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-4">
                {feature.title}
              </h3>
              <p className="text-pink-100 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;