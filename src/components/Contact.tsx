import { MapPin, Phone, MessageCircle, Mail, User } from "lucide-react";
import { motion } from "motion/react";
import { useLanguage } from "../LanguageContext";

export default function Contact() {
  const { t } = useLanguage();

  return (
    <section id="contact" className="py-20 bg-white scroll-mt-[72px]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-secondary rounded-[2rem] overflow-hidden shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            
            {/* Contact Info */}
            <div className="p-6 sm:p-10 lg:p-16 text-white">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-8">{t.contact.title}</h2>
              
              <div className="space-y-6 sm:space-y-8">
                <div className="flex items-start gap-4">
                  <div className="bg-white/10 p-3 rounded-lg flex-shrink-0">
                    <User className="text-primary" size={24} />
                  </div>
                  <div>
                    <h4 className="text-white text-lg sm:text-xl font-bold leading-tight">{t.contact.ownerValue}</h4>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-white/10 p-3 rounded-lg flex-shrink-0">
                    <MapPin className="text-primary" size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-base sm:text-lg">{t.contact.addressLabel}</h4>
                    <a 
                      href="#" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-gray-300 hover:text-primary transition-colors underline underline-offset-4 decoration-primary/30 text-sm sm:text-base"
                    >
                      {t.contact.addressValue}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-white/10 p-3 rounded-lg flex-shrink-0">
                    <Phone className="text-primary" size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-base sm:text-lg">{t.contact.phoneLabel}</h4>
                    <div className="flex flex-col">
                      <a href="tel:+919373334517" className="text-white hover:text-primary text-lg sm:text-xl font-bold">+91 9373334517</a>
                      <a href="tel:+919823571067" className="text-white hover:text-primary text-lg sm:text-xl font-bold">+91 9823571067</a>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-white/10 p-3 rounded-lg flex-shrink-0">
                    <MessageCircle className="text-primary" size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-base sm:text-lg">{t.contact.whatsappLabel}</h4>
                    <a 
                      href="https://wa.me/919373334517" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-white hover:text-primary text-lg sm:text-xl font-bold"
                    >
                      {t.contact.whatsappValue}
                    </a>
                  </div>
                </div>
              </div>

              <div className="mt-12 flex gap-4">
                 <motion.a 
                    whileHover={{ scale: 1.1 }}
                    href="tel:+919373334517"
                    className="w-full bg-primary text-white text-center py-4 rounded-xl font-extrabold text-xl shadow-lg"
                 >
                    {t.contact.callBtn}
                 </motion.a>
              </div>
            </div>

            {/* Visual Part */}
            <div className="hidden lg:block relative">
              <img 
                src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=800&q=80" 
                alt="Support" 
                className="absolute inset-0 w-full h-full object-cover opacity-60"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-primary/20 mix-blend-multiply"></div>
              <div className="absolute inset-x-0 bottom-0 p-12 bg-gradient-to-t from-secondary to-transparent h-1/3">
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
