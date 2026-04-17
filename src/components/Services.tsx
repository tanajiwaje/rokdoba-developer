import { Truck, Shovel, HardHat, Pickaxe } from "lucide-react";
import { motion } from "motion/react";
import { useLanguage } from "../LanguageContext";

export default function Services() {
  const { t } = useLanguage();

  const SERVICES = [
    {
      icon: "🚜",
      title: t.services.jcb.title,
      description: t.services.jcb.description,
      image: "https://media.istockphoto.com/id/2246279839/photo/yellow-backhoe-loader-on-gravel-site-forming-flat-surface-under-clear-blue-sky.jpg?s=2048x2048&w=is&k=20&c=zGcp_bFKEle705moxvC3poxadmrj_035G4Tti0m3SV8="
    },
    {
      icon: "🚜",
      title: t.services.tractor.title,
      description: t.services.tractor.description,
      image: "https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=800&q=80"
    },
    {
      icon: "🏜️",
      title: t.services.sand.title,
      description: t.services.sand.description,
      image: "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=800&q=80"
    },
    {
      icon: "🏗️",
      title: t.services.material.title,
      description: t.services.material.description,
      image: "https://images.unsplash.com/photo-1529429617124-9d0b5b7c7905?auto=format&fit=crop&w=800&q=80"
    },
  ];

  return (
    <section id="services" className="py-20 bg-white border-t border-gray-100 scroll-mt-[72px]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {SERVICES.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-[#fdfdfd] rounded-3xl border border-slate-100 shadow-sm hover:shadow-sleek transition-all duration-300 group flex flex-col overflow-hidden"
            >
              <div className="h-48 overflow-hidden relative">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-xl flex items-center justify-center text-xl shadow-sm">
                  {service.icon}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-secondary mb-2 leading-tight">
                  {service.title}
                </h3>
                <p className="text-sm text-text-sub leading-relaxed">
                  {service.description}
                </p>
                <div className="mt-4 w-8 h-1 bg-primary/20 group-hover:w-full transition-all duration-300"></div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
