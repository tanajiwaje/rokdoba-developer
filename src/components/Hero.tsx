import { Phone, MessageCircle } from "lucide-react";
import { motion } from "motion/react";
import { useLanguage } from "../LanguageContext";

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section id="home" className="pt-[72px] pb-20 min-h-[85vh] flex items-center bg-transparent overflow-hidden scroll-mt-[72px]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col gap-6 lg:gap-8 items-center lg:items-start text-center lg:text-left"
          >
            <h1 className="text-4xl md:text-5xl lg:text-5xl font-[800] text-secondary leading-[1.1] tracking-tight">
              {t.hero.title} <br />
              <span className="text-primary tracking-normal">{t.hero.subtitle}</span>
            </h1>
            <p className="text-lg md:text-xl text-text-sub leading-relaxed max-w-lg mx-auto lg:mx-0">
              {t.hero.description}
            </p>

            <div className="hidden md:flex gap-4 pt-2 w-full md:w-auto">
              <motion.a
                whileHover={{ y: -5 }}
                whileTap={{ scale: 0.98 }}
                href="tel:+919373334517"
                className="btn-transition inline-flex items-center justify-center gap-3 bg-primary text-white text-lg font-bold px-8 py-4 rounded-xl shadow-primary-btn w-full md:w-auto"
              >
                <Phone size={22} />
                {t.hero.callBtn}
              </motion.a>
              <motion.a
                whileHover={{ y: -5 }}
                whileTap={{ scale: 0.98 }}
                href="https://wa.me/919373334517"
                className="btn-transition inline-flex items-center justify-center gap-3 bg-[#25D366] text-white text-lg font-bold px-8 py-4 rounded-xl shadow-whatsapp-btn w-full sm:w-auto"
              >
                <MessageCircle size={22} />
                {t.hero.whatsappBtn}
              </motion.a>
            </div>
            
            <a 
              href="https://www.google.com/maps/place/%E0%A4%85%E0%A4%AD%E0%A4%BF+%E0%A4%95%E0%A5%8B%E0%A4%95%E0%A4%BE%E0%A4%9F%E0%A5%87+%E0%A4%AC%E0%A5%88%E0%A4%B2%E0%A4%97%E0%A4%BE%E0%A4%A1%E0%A4%BE+%E0%A4%B8%E0%A4%82%E0%A4%98%E0%A4%9F%E0%A4%A8%E0%A4%BE/@18.7923237,73.6302158,20.5z/data=!4m15!1m8!3m7!1s0x3bc2ad992e3feb43:0xa70b7e988c4249b3!2sBelaj,+Maharashtra!3b1!8m2!3d18.7836924!4d73.6330166!16s%2Fg%2F11bzv1bn57!3m5!1s0x3bc2ad0b00390221:0x41829b3e737d574!8m2!3d18.7922751!4d73.6302407!16s%2Fg%2F11s19q7m45?authuser=0&entry=ttu&g_ep=EgoyMDI2MDQxNC4wIKXMDSoASAFQAw%3D%3D" 
              target="_blank" 
              rel="noopener noreferrer"
              className="group/loc flex items-center justify-center lg:justify-start gap-3 text-secondary font-bold text-sm bg-orange-50 w-full sm:w-fit px-4 py-2 rounded-lg border border-orange-100 italic hover:bg-orange-100 transition-colors"
            >
               <span className="group-hover/loc:scale-125 transition-transform">📍</span> {t.hero.location}
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative h-[320px] sm:h-[420px] lg:h-[520px] rounded-[32px] overflow-hidden shadow-sleek border-4 lg:border-8 border-white group w-full"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-secondary/40 to-transparent z-10"></div>
            <img
              src="https://images.pexels.com/photos/29411120/pexels-photo-29411120.jpeg?_gl=1*1153v8w*_ga*NzQ4ODc5Mjg5LjE3NjQxOTc4OTQ.*_ga_8JE65Q40S6*czE3NzY0NTIxMTkkbzMkZzEkdDE3NzY0NTIxMjgkajUxJGwwJGgw"
              alt="Construction Equipment"
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
              referrerPolicy="no-referrer"
            />
          </motion.div>

        </div>
      </div>
    </section>
  );
}
