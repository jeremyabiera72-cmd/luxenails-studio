import { motion } from 'motion/react';
import { Sparkles, ArrowLeft, Heart, ShieldCheck, Star, Zap, Droplets, Scissors, Award } from 'lucide-react';

export default function AboutDetail({ onBack }: { onBack: () => void }) {
  const sections = [
    {
      title: "Our Philosophy",
      icon: <Heart className="w-8 h-8 text-pink-500" />,
      content: "At LuxeNails, we believe that nail care is more than just a beauty treatment—it's a vital part of self-care and personal expression. Every stroke of polish and every treatment we provide is infused with our passion for artistry and our commitment to your well-being. We don't just paint nails; we create small masterpieces that reflect your unique personality."
    },
    {
      title: "Uncompromising Hygiene",
      icon: <ShieldCheck className="w-8 h-8 text-green-500" />,
      content: "Your safety is our top priority. We adhere to the strictest medical-grade sterilization protocols. All metal tools undergo a rigorous three-step cleaning process, including ultrasonic cleaning and hospital-grade autoclaving. Single-use items like files and buffers are disposed of after every client, ensuring a 100% sterile environment for your peace of mind."
    },
    {
      title: "Premium Products",
      icon: <Star className="w-8 h-8 text-yellow-500" />,
      content: "We exclusively use high-end, non-toxic, and cruelty-free products. Our curated selection of polishes and gels are free from harmful chemicals like formaldehyde, toluene, and DBP. We partner with world-renowned brands that prioritize nail health as much as vibrant, long-lasting color."
    }
  ];

  const nailCareTips = [
    {
      title: "Hydration is Key",
      description: "Apply cuticle oil daily to keep your nail beds hydrated and prevent peeling.",
      icon: <Droplets className="w-5 h-5" />
    },
    {
      title: "Professional Removal",
      description: "Never peel off gel or acrylics yourself; professional removal prevents nail plate damage.",
      icon: <Zap className="w-5 h-5" />
    },
    {
      title: "Regular Maintenance",
      description: "Schedule manicures every 2-3 weeks to maintain nail shape and health.",
      icon: <Scissors className="w-5 h-5" />
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-white pt-32 pb-24"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Back Button */}
        <button
          onClick={onBack}
          className="group flex items-center gap-2 text-gray-500 hover:text-primary transition-colors mb-12"
        >
          <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center group-hover:bg-primary/10 transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </div>
          <span className="font-bold">Back to Home</span>
        </button>

        {/* Hero Section */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-32">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-bold mb-6">
              <Sparkles className="w-4 h-4" />
              <span>The LuxeNails Story</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-serif font-bold text-gray-900 leading-tight mb-8">
              Elevating the <br />
              <span className="text-gradient">Nail Experience</span>
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed mb-8">
              Since our inception in 2010, LuxeNails has been at the forefront of the luxury nail industry. 
              What started as a small boutique studio has grown into a sanctuary for those who demand 
              excellence, creativity, and a touch of magic in their beauty routine.
            </p>
            <div className="flex items-center gap-6">
              <div className="flex flex-col">
                <span className="text-3xl font-bold text-gray-900">6</span>
                <span className="text-sm text-gray-500 uppercase tracking-wider font-bold">Years of Excellence</span>
              </div>
              <div className="w-px h-12 bg-gray-200" />
              <div className="flex flex-col">
                <span className="text-3xl font-bold text-gray-900">15k+</span>
                <span className="text-sm text-gray-500 uppercase tracking-wider font-bold">Happy Clients</span>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="rounded-[3rem] overflow-hidden shadow-2xl border-8 border-white aspect-square">
              <img
                src="https://images.unsplash.com/photo-1604654894610-df63bc536371?q=80&w=1000&auto=format&fit=crop"
                alt="Professional Nail Art"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-10 -left-10 glass p-8 rounded-3xl shadow-2xl hidden md:block">
              <Award className="w-12 h-12 text-primary mb-4" />
              <p className="font-bold text-gray-900">Award Winning</p>
              <p className="text-sm text-gray-500">Best Studio 2024</p>
            </div>
          </div>
        </div>

        {/* Detailed Sections */}
        <div className="grid md:grid-cols-3 gap-12 mb-32">
          {sections.map((section, index) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-10 rounded-[2.5rem] bg-gray-50 border border-gray-100 hover:shadow-xl transition-all group"
            >
              <div className="mb-6 group-hover:scale-110 transition-transform duration-500">
                {section.icon}
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">{section.title}</h3>
              <p className="text-gray-600 leading-relaxed">{section.content}</p>
            </motion.div>
          ))}
        </div>

        {/* Nail Care Education */}
        <div className="bg-gradient-to-br from-primary/5 to-secondary/5 rounded-[4rem] p-12 md:p-20 border border-primary/10">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-4xl font-serif font-bold text-gray-900 mb-6">Expert Nail Care Tips</h2>
            <p className="text-gray-600">Maintaining beautiful nails goes beyond the salon. Here are some essential tips from our lead technicians.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {nailCareTips.map((tip) => (
              <div key={tip.title} className="bg-white p-8 rounded-3xl shadow-sm border border-white/50">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-6">
                  {tip.icon}
                </div>
                <h4 className="font-bold text-gray-900 mb-2">{tip.title}</h4>
                <p className="text-sm text-gray-600 leading-relaxed">{tip.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
