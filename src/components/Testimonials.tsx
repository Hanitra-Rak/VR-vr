import React from 'react';
import { Star, Quote } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      name: "Sarah Rakotozafy",
      role: "Étudiante",
      content: "Une expérience incroyable ! J'ai pu visiter Tokyo en VR, c'était bluffant de réalisme. L'équipe est très professionnelle et patiente.",
      rating: 5,
      avatar: "SR"
    },
    {
      name: "Marc Andriamampianina",
      role: "Père de famille",
      content: "Mes enfants ont adoré l'escape game VR. C'est une activité parfaite pour passer du temps en famille. Je recommande vivement !",
      rating: 5,
      avatar: "MA"
    },
    {
      name: "Lova Rakotomalala",
      role: "Gamer",
      content: "Les jeux proposés sont variés et de qualité. La technologie est vraiment impressionnante, on se croirait dans un autre monde !",
      rating: 5,
      avatar: "LR"
    }
  ];

  return (
    <section className="py-16 lg:py-24 bg-purple-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
            Ce que disent nos clients
          </h2>
          <p className="text-xl text-pink-100 max-w-2xl mx-auto">
            Découvrez les avis de ceux qui ont déjà vécu l'expérience Virtual Space
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="group bg-purple-900/50 rounded-2xl p-8 hover:bg-purple-700/50 transition-all duration-300 hover:shadow-xl hover:-translate-y-2 border border-pink-300/20 relative"
            >
              {/* Quote icon */}
              <div className="absolute top-6 right-6 opacity-20">
                <Quote size={32} className="text-pink-300" />
              </div>

              {/* Avatar */}
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-gradient-to-r from-pink-500 to-pink-400 rounded-full flex items-center justify-center text-white font-bold text-lg mr-4">
                  {testimonial.avatar}
                </div>
                <div>
                  <h4 className="font-semibold text-white">{testimonial.name}</h4>
                  <p className="text-pink-200 text-sm">{testimonial.role}</p>
                </div>
              </div>

              {/* Rating */}
              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className="text-pink-300 fill-current"
                  />
                ))}
              </div>

              {/* Content */}
              <p className="text-pink-100 leading-relaxed italic">
                "{testimonial.content}"
              </p>
            </div>
          ))}
        </div>

        {/* Call to action */}
        <div className="text-center mt-12">
          <p className="text-pink-100 mb-6 text-lg">
            Rejoignez nos clients satisfaits et vivez votre propre aventure VR
          </p>
          <a href="https://calendly.com/hanitranahitantsoa/30min?month=2025-07" target="_blank" rel="noopener noreferrer" className="group bg-gradient-to-r from-pink-500 to-pink-400 text-white px-8 py-4 rounded-full font-semibold text-lg hover:from-pink-600 hover:to-pink-500 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 inline-block">
            Je réserve ma session
          </a>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;