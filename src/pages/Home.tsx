import Hero from '@/src/components/Hero';
import Services from '@/src/components/Services';
import About from '@/src/components/About';
import Testimonials from '@/src/components/Testimonials';
import AvailabilityPreview from '@/src/components/AvailabilityPreview';
import { motion } from 'motion/react';
import { Sparkles, ArrowRight } from 'lucide-react';

export default function Home({ onBookNow, onSelectSlot, onLearnMore }: { onBookNow: () => void, onSelectSlot: (date: string, time: string) => void, onLearnMore: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <Hero onBookNow={onBookNow} />
      <AvailabilityPreview onSelectSlot={onSelectSlot} />
      <Services />
      <About onLearnMore={onLearnMore} />
      <Testimonials />
      
      {/* Final CTA Section */}

      <section className="py-24 bg-white relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-primary to-secondary p-12 md:p-20 rounded-[4rem] text-center text-white shadow-2xl relative overflow-hidden group"
          >
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 text-white text-sm font-bold mb-8">
                <Sparkles className="w-4 h-4" />
                <span>Ready for Perfection?</span>
              </div>
              
              <h2 className="text-4xl md:text-6xl font-serif font-bold mb-8 leading-tight">
                Book Your Appointment <br /> Today
              </h2>
              
              <p className="text-lg text-white/80 mb-12 max-w-2xl mx-auto leading-relaxed">
                Join our community of happy clients and experience the best nail 
                care in the city. Your journey to beautiful nails starts here.
              </p>
              
              <button
                onClick={onBookNow}
                className="bg-white text-primary px-12 py-5 rounded-2xl font-bold text-xl shadow-xl hover:shadow-2xl hover:scale-105 transition-all active:scale-95 flex items-center justify-center gap-3 mx-auto"
              >
                Book Now
                <ArrowRight className="w-6 h-6" />
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
}
