import { CheckCircle } from "lucide-react";
import { motion } from "motion/react";
import { useLanguage } from "../LanguageContext";

export default function About() {
  const { t } = useLanguage();

  return (
    <section id="about" className="py-20 bg-white scroll-mt-[72px]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <img
              src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=80"
              alt="Our Machinery"
              className="rounded-3xl shadow-2xl relative z-10"
              referrerPolicy="no-referrer"
            />
            <div style={{ display: 'none' }} className="absolute -bottom-6 -right-6 w-48 h-48 bg-primary rounded-full -z-0 hidden md:block opacity-20 animate-pulse d-none" ></div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col items-center lg:items-start text-center lg:text-left"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-6 leading-tight">
              {t.about.title}
            </h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed max-w-xl">
              {t.about.description}
            </p>

            <div className="space-y-4 mb-8 w-full max-w-md">
              {t.about.benefits.map((benefit: string, i: number) => (
                <div key={i} className="flex items-center gap-3 justify-center lg:justify-start">
                  <CheckCircle className="text-green-500 flex-shrink-0" />
                  <span className="text-lg font-medium text-secondary">{benefit}</span>
                </div>
              ))}
            </div>

            <a
              href="#contact"
              className="inline-block bg-secondary text-white px-8 py-3 rounded-xl font-bold hover:bg-black transition-colors"
            >
              {t.about.contactBtn}
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
