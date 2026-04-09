import { Instagram, Facebook, Twitter, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-50 pt-24 pb-12 relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Column */}
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <img 
                src="https://i.ibb.co/XZKyBTNT/Chat-GPT-Image-Apr-4-2026-10-03-57-PM.png" 
                alt="LuxeNails Logo" 
                className="w-12 h-12 rounded-full object-cover border-2 border-primary/10"
                referrerPolicy="no-referrer"
              />
            </div>
            <p className="text-gray-500 leading-relaxed">
              Elevating nail care to an art form. Experience the luxury you deserve 
              in our premium studio.
            </p>
            <div className="flex items-center gap-4">
              {[Instagram, Facebook, Twitter].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-gray-400 hover:text-primary hover:shadow-lg transition-all border border-gray-100"
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold text-gray-900 mb-6">Quick Links</h4>
            <ul className="space-y-4">
              {['Home', 'Services', 'About Us', 'Testimonials', 'Book Now'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-gray-500 hover:text-primary transition-colors flex items-center gap-2 group">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-bold text-gray-900 mb-6">Our Services</h4>
            <ul className="space-y-4">
              {['Manicure', 'Pedicure', 'Nail Art', 'Gel Polish', 'Acrylic Nails'].map((service) => (
                <li key={service}>
                  <a href="#" className="text-gray-500 hover:text-primary transition-colors flex items-center gap-2 group">
                    <div className="w-1.5 h-1.5 rounded-full bg-secondary opacity-0 group-hover:opacity-100 transition-opacity" />
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-bold text-gray-900 mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary shrink-0" />
                <span className="text-gray-500">Mlang, North Cotabato</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-primary shrink-0" />
                <span className="text-gray-500">+639553673625</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary shrink-0" />
                <span className="text-gray-500">jeremyabiera72@gmail.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-12 border-t border-gray-200 flex flex-col md:row items-center justify-between gap-6">
          <p className="text-gray-400 text-sm">
            © 2026 LuxeNails Studio. All rights reserved.
          </p>
          <div className="flex items-center gap-8">
            <a href="#" className="text-gray-400 text-sm hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="text-gray-400 text-sm hover:text-primary transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
