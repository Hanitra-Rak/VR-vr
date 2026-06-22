import React, { useState } from 'react';
import { Send, Mail, Phone, MapPin } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    nom: '',
    email: '',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
  };

  return (
    <section className="py-16 lg:py-24 bg-purple-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
            Contactez-nous
          </h2>
          <p className="text-xl text-pink-100 max-w-2xl mx-auto">
            Une question ? Une réservation ? N'hésitez pas à nous écrire !
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div>
            <h3 className="text-2xl font-bold text-white mb-8">
              Informations de contact
            </h3>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-pink-300/20 rounded-xl flex items-center justify-center flex-shrink-0">
                  <MapPin size={20} className="text-pink-300" />
                </div>
                <div>
                  <h4 className="font-semibold text-white mb-1">Adresse</h4>
                  <p className="text-pink-100">Diego Suarez, Madagascar</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-pink-300/20 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Phone size={20} className="text-pink-300" />
                </div>
                <div>
                  <h4 className="font-semibold text-white mb-1">Téléphone</h4>
                  <p className="text-pink-100">+261 XX XX XXX XX</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-pink-300/20 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Mail size={20} className="text-pink-300" />
                </div>
                <div>
                  <h4 className="font-semibold text-white mb-1">Email</h4>
                  <p className="text-pink-100">contact@virtualspace.mg</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-purple-800/50 rounded-2xl p-8 border border-pink-300/20">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="nom" className="block text-sm font-semibold text-white mb-2">
                  Nom
                </label>
                <input
                  type="text"
                  id="nom"
                  name="nom"
                  value={formData.nom}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-purple-700/50 border border-pink-300/30 rounded-xl focus:ring-2 focus:ring-pink-300 focus:border-transparent transition-all duration-200 text-white placeholder-pink-200"
                  placeholder="Votre nom complet"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-white mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-purple-700/50 border border-pink-300/30 rounded-xl focus:ring-2 focus:ring-pink-300 focus:border-transparent transition-all duration-200 text-white placeholder-pink-200"
                  placeholder="votre.email@exemple.com"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-white mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-4 py-3 bg-purple-700/50 border border-pink-300/30 rounded-xl focus:ring-2 focus:ring-pink-300 focus:border-transparent transition-all duration-200 resize-none text-white placeholder-pink-200"
                  placeholder="Votre message..."
                />
              </div>

              <button
                type="submit"
                className="group w-full bg-gradient-to-r from-pink-500 to-pink-400 text-white px-8 py-4 rounded-xl font-semibold hover:from-pink-600 hover:to-pink-500 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 flex items-center justify-center gap-2"
              >
                <Send size={20} className="group-hover:translate-x-1 transition-transform duration-200" />
                Envoyer
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;