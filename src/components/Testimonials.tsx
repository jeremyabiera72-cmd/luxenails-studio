import { motion } from 'motion/react';
import { Quote, Star, Sparkles } from 'lucide-react';

const testimonials = [
  {
    name: 'Sarah Johnson',
    role: 'Fashion Designer',
    content: 'The attention to detail at LuxeNails is simply unmatched. My nail art lasted for weeks and I received so many compliments!',
    rating: 5,
    image: 'https://i.pravatar.cc/150?u=sarah'
  },
  {
    name: 'Emily Davis',
    role: 'Marketing Executive',
    content: 'A truly premium experience. The atmosphere is so relaxing and the technicians are incredibly professional and kind.',
    rating: 5,
    image: 'https://i.pravatar.cc/150?u=emily'
  },
  {
    name: 'Jessica Lee',
    role: 'Influencer',
    content: 'LuxeNails is my go-to for every event. Their gel polish is the best I’ve ever had – chip-free and super shiny!',
    rating: 5,
    image: 'https://i.pravatar.cc/150?u=jessica'
  }
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/10 text-secondary text-sm font-bold mb-4"
          >
            <Sparkles className="w-4 h-4" />
            <span>Client Reviews</span>
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-4">
            Loved by <span className="text-gradient">Thousands</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Our clients' satisfaction is our greatest reward. Here's what some 
            of our wonderful customers have to say about their experience.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass p-8 rounded-[2.5rem] relative group border border-gray-100 hover:border-primary/20 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/10"
            >
              <div className="absolute -top-4 -right-4 w-12 h-12 rounded-2xl bg-gradient-to-tr from-primary to-secondary flex items-center justify-center text-white shadow-lg group-hover:rotate-12 transition-transform">
                <Quote className="w-6 h-6" />
              </div>
              
              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                ))}
              </div>
              
              <p className="text-gray-700 italic mb-8 leading-relaxed">
                "{testimonial.content}"
              </p>
              
              <div className="flex items-center gap-4">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full border-2 border-white shadow-md"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                  <p className="text-xs text-gray-500 font-medium">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
