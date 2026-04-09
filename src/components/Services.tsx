import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Scissors, Palette, Droplets, Zap, Star, X, ArrowRight } from 'lucide-react';
import { useFirebase, Service } from '@/src/App';
import { cn } from '@/src/lib/utils';

const iconMap: { [key: string]: React.ReactNode } = {
  manicure: <Scissors className="w-6 h-6" />,
  pedicure: <Droplets className="w-6 h-6" />,
  art: <Palette className="w-6 h-6" />,
  gel: <Zap className="w-6 h-6" />,
  premium: <Star className="w-6 h-6" />
};

export default function Services() {
  const { services, settings, isLoading } = useFirebase();
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  if (isLoading) {
    return (
      <div className="py-24 text-center">
        <div className="animate-spin w-10 h-10 border-4 border-primary border-t-transparent rounded-full mx-auto mb-4" />
        <p className="text-gray-500">Loading services...</p>
      </div>
    );
  }

  return (
    <section id="services" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-bold mb-4"
          >
            <Sparkles className="w-4 h-4" />
            <span>Our Services</span>
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-4">
            Indulge in <span className="text-gradient">Perfection</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            We offer a wide range of premium nail services tailored to your style 
            and needs. Each treatment is designed to pamper and rejuvenate.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="group relative bg-white rounded-[2rem] overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 border border-gray-100"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={service.image || 'https://images.unsplash.com/photo-1632345031435-81979cd75139?q=80&w=600&auto=format&fit=crop'}
                  alt={service.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
              </div>
              
              <div className="p-8">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-primary to-secondary flex items-center justify-center text-white mb-6 shadow-lg group-hover:rotate-12 transition-transform">
                  {iconMap[service.icon || 'manicure'] || <Sparkles className="w-6 h-6" />}
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-primary transition-colors">
                  {service.name}
                </h3>
                
                <p className="text-sm text-gray-600 mb-6 leading-relaxed">
                  {service.description}
                </p>
                
                <div className="flex items-center justify-between">
                  <span className="text-primary font-bold">
                    {(() => {
                      const priceStr = String(service.price || '');
                      const currency = settings.currency || '$';
                      // If it's a quote, don't add currency
                      if (priceStr.toLowerCase().includes('quote')) return priceStr;
                      // Remove any existing currency symbols ($, ₱, €, etc.) or common prefixes
                      const cleanPrice = priceStr.replace(/^[^\d]+/, '');
                      return `${currency}${cleanPrice}`;
                    })()}
                  </span>
                  <button 
                    onClick={() => setSelectedService(service)}
                    className="text-sm font-bold text-gray-900 hover:text-primary transition-colors flex items-center gap-1 group/btn"
                  >
                    Learn More
                    <Sparkles className="w-3 h-3 opacity-0 group-hover/btn:opacity-100 transition-opacity" />
                  </button>
                </div>
              </div>
              
              {/* Subtle Glow Effect */}
              <div className="absolute inset-0 rounded-[2rem] ring-1 ring-inset ring-white/20 group-hover:ring-primary/30 transition-all pointer-events-none" />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Service Detail Modal */}
      <AnimatePresence>
        {selectedService && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedService(null)}
              className="absolute inset-0 bg-gray-900/60 backdrop-blur-sm"
            />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-4xl bg-white rounded-[2.5rem] shadow-2xl overflow-hidden flex flex-col md:flex-row"
            >
              {/* Close Button */}
              <button 
                onClick={() => setSelectedService(null)}
                className="absolute top-6 right-6 z-20 p-2 rounded-full bg-white/80 backdrop-blur-sm text-gray-900 hover:bg-white hover:text-primary transition-all shadow-lg"
              >
                <X className="w-6 h-6" />
              </button>

              {/* Image Side */}
              <div className="md:w-1/2 h-64 md:h-auto relative">
                <img
                  src={selectedService.image || 'https://images.unsplash.com/photo-1632345031435-81979cd75139?q=80&w=600&auto=format&fit=crop'}
                  alt={selectedService.name}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent md:hidden" />
              </div>

              {/* Content Side */}
              <div className="md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-bold mb-6 w-fit">
                  <Sparkles className="w-4 h-4" />
                  <span>Premium Service</span>
                </div>

                <h3 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-4">
                  {selectedService.name}
                </h3>

                <p className="text-gray-600 leading-relaxed mb-8 text-lg">
                  {selectedService.description}
                </p>

                <div className="flex items-center justify-between pt-8 border-t border-gray-100">
                  <div className="space-y-1">
                    <p className="text-sm text-gray-400 font-medium uppercase tracking-wider">Starting from</p>
                    <p className="text-3xl font-bold text-primary">
                      {(() => {
                        const priceStr = String(selectedService.price || '');
                        const currency = settings.currency || '$';
                        if (priceStr.toLowerCase().includes('quote')) return priceStr;
                        const cleanPrice = priceStr.replace(/^[^\d]+/, '');
                        return `${currency}${cleanPrice}`;
                      })()}
                    </p>
                  </div>
                  
                  <button 
                    onClick={() => {
                      setSelectedService(null);
                      const bookingSection = document.getElementById('booking');
                      if (bookingSection) {
                        bookingSection.scrollIntoView({ behavior: 'smooth' });
                      } else {
                        // If we're on home, navigate to booking page
                        window.dispatchEvent(new CustomEvent('navigate', { detail: 'booking' }));
                      }
                    }}
                    className="bg-gradient-to-r from-primary to-secondary text-white px-8 py-4 rounded-2xl font-bold shadow-xl shadow-primary/20 hover:shadow-primary/40 hover:scale-105 transition-all flex items-center gap-2"
                  >
                    Book Now
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}

