import BookingForm from '@/src/components/BookingForm';
import { motion } from 'motion/react';
import { Sparkles, ArrowLeft } from 'lucide-react';

export default function Booking({ onBack, selectedSlot }: { onBack: () => void, selectedSlot: { date: string, time: string } | null }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="min-h-screen pt-32 pb-24 bg-gradient-soft"
    >
      <div className="max-w-4xl mx-auto px-6">
        <button
          onClick={onBack}
          className="group flex items-center gap-2 text-gray-500 hover:text-primary transition-colors mb-8 font-bold"
        >
          <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          Back to Home
        </button>
        
        <BookingForm selectedSlot={selectedSlot} />
        
        <div className="mt-16 grid md:grid-cols-3 gap-8 text-center">
          {[
            { icon: <Sparkles className="w-6 h-6 text-primary" />, title: 'Premium Products', desc: 'We only use non-toxic, high-end brands.' },
            { icon: <Sparkles className="w-6 h-6 text-secondary" />, title: 'Expert Artists', desc: 'Our technicians are certified and creative.' },
            { icon: <Sparkles className="w-6 h-6 text-accent" />, title: 'Safe & Clean', desc: 'Strict sterilization for your safety.' },
          ].map((item, i) => (
            <div key={i} className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center mx-auto shadow-lg">
                {item.icon}
              </div>
              <h4 className="font-bold text-gray-900">{item.title}</h4>
              <p className="text-sm text-gray-500">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
