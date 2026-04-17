import { useState, useEffect } from "react";
import { Phone, Menu, X, Languages } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useLanguage } from "../LanguageContext";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { language, setLanguage, t } = useLanguage();

  const NAV_LINKS = [
    { name: t.nav.home, href: "#home" },
    { name: t.nav.services, href: "#services" },
    { name: t.nav.about, href: "#about" },
    { name: t.nav.gallery, href: "#gallery" },
    { name: t.nav.contact, href: "#contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'mr' : 'en');
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 h-[72px] transition-all duration-300 flex items-center ${
        scrolled ? "bg-white shadow-md" : "bg-white/80 backdrop-blur-sm"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex justify-between items-center">
          <div className="flex-shrink-0 flex items-center pr-2">
            <span className="text-xl sm:text-2xl font-extrabold text-secondary leading-tight">
              {t.nav.logoFirst} <span className="text-primary">{t.nav.logoLast}</span>
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <div className="flex gap-6 font-semibold text-sm text-text-sub uppercase tracking-wide">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="hover:text-primary transition-colors cursor-pointer"
                >
                  {link.name}
                </a>
              ))}
            </div>

            <button
              onClick={toggleLanguage}
              className="flex items-center gap-2 bg-gray-100 px-3 py-1.5 rounded-lg text-sm font-bold hover:bg-gray-200 transition-colors"
            >
              <Languages size={18} />
              {language === 'mr' ? 'English' : 'मराठी'}
            </button>

            <a
              href="tel:+919373334517"
              className="text-primary font-bold text-lg hover:brightness-90 transition-all ml-4"
            >
              +91 9373334517
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-4">
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-1 bg-gray-100 px-2.5 py-1 rounded-lg text-xs font-bold"
            >
              <Languages size={16} />
              {language === 'mr' ? 'EN' : 'MR'}
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-secondary"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="md:hidden absolute top-full left-0 right-0 z-40 bg-white border-t border-gray-100 shadow-xl"
          >
            <div className="px-4 pt-4 pb-6 space-y-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="block px-3 py-4 text-base font-medium text-secondary hover:text-primary border-b border-gray-50"
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-4">
                <a
                  href="tel:+919373334517"
                  className="w-full bg-primary text-white px-5 py-4 rounded-xl font-bold flex justify-center items-center gap-2"
                >
                  <Phone size={20} />
                  {t.nav.callNow}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
