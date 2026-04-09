import { motion } from 'motion/react';
import { Sparkles, CheckCircle2, Heart, Award } from 'lucide-react';

export default function About({ onLearnMore }: { onLearnMore: () => void }) {
  const stats = [
    { icon: <Heart className="w-5 h-5 text-pink-500" />, label: 'Happy Clients', value: '10k+' },
    { icon: <Award className="w-5 h-5 text-purple-500" />, label: 'Years Experience', value: '15+' },
    { icon: <CheckCircle2 className="w-5 h-5 text-green-500" />, label: 'Certified Artists', value: '25+' },
  ];

  return (
    <section id="about" className="py-24 bg-gradient-soft relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="relative z-10 rounded-[3rem] overflow-hidden shadow-2xl border-8 border-white/50 aspect-[4/5] group">
            <img
              src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=1000&auto=format&fit=crop"
              alt="Nail Salon Interior"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          </div>
          
          {/* Floating Stats Card */}
          <motion.div
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -right-10 bottom-20 glass p-8 rounded-3xl shadow-2xl z-20 hidden md:block max-w-[200px]"
          >
            <div className="flex flex-col gap-6">
              {stats.map((stat) => (
                <div key={stat.label} className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white/50 flex items-center justify-center shadow-sm">
                    {stat.icon}
                  </div>
                  <div>
                    <p className="text-lg font-bold text-gray-900 leading-none">{stat.value}</p>
                    <p className="text-[10px] text-gray-500 uppercase tracking-wider font-bold">{stat.label}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="text-center lg:text-left"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/50 backdrop-blur-sm border border-white/50 text-primary text-sm font-bold mb-6 shadow-sm">
            <Sparkles className="w-4 h-4" />
            <span>Our Story</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-6 leading-tight">
            Where <span className="text-gradient">Artistry</span> Meets <br /> Relaxation
          </h2>
          
          <p className="text-lg text-gray-600 mb-8 leading-relaxed">
            Founded in 2020, LuxeNails has been the sanctuary for those who seek 
            more than just a manicure. We believe that nail care is a form of 
            self-expression and self-love. Our studio is designed to be a 
            peaceful escape from the everyday hustle.
          </p>
          
          <div className="space-y-4 mb-10">
            {[
              'Premium, non-toxic products only',
              'Highly skilled and certified technicians',
              'Strict hygiene and sterilization protocols',
              'Customized treatments for every client'
            ].map((item) => (
              <div key={item} className="flex items-center gap-3 justify-center lg:justify-start">
                <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center">
                  <CheckCircle2 className="w-4 h-4 text-primary" />
                </div>
                <span className="text-gray-700 font-medium">{item}</span>
              </div>
            ))}
          </div>
          
          <button 
            onClick={onLearnMore}
            className="bg-white text-gray-900 px-8 py-4 rounded-2xl font-bold text-lg shadow-xl hover:shadow-2xl hover:scale-105 transition-all active:scale-95 border border-gray-100"
          >
            Learn More About Us
          </button>
        </motion.div>
      </div>
    </section>
  );
}
