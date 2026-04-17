import { useLanguage } from "../LanguageContext";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-secondary text-white py-4 px-10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-sm font-medium">
        <div className="flex items-center gap-4">
          <span className="hidden sm:inline opacity-80">{t.footer.tags}</span>
          <span className="sm:hidden opacity-80">{t.footer.tagsMobile}</span>
        </div>
        <div className="flex items-center gap-2">
          <span>{t.footer.contactLabel}</span>
          <span className="text-accent font-bold tracking-wider">+91 9373334517 / +91 9823571067</span>
        </div>
      </div>
    </footer>
  );
}
