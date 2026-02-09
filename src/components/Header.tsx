import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import { motion, AnimatePresence } from "framer-motion";

const navItems = [
  { en: "Home", fr: "Accueil", href: "#home" },
  { en: "About", fr: "À Propos", href: "#about" },
  { en: "Services", fr: "Services", href: "#services" },
  { en: "Portfolio", fr: "Réalisations", href: "#portfolio" },
  { en: "Contact", fr: "Contact", href: "#contact" },
];

const Header = () => {
  const { lang, toggleLanguage, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-card/95 backdrop-blur-md shadow-header"
          : "bg-transparent"
      }`}
    >
      <div className="container flex items-center justify-between h-16 md:h-20">
        {/* Logo Section */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick("#home");
          }}
          className="flex items-center gap-3 group"
        >
          <img 
            src="/logo.jpg" 
            alt="Imprimerie Glory Logo" 
            className="h-10 w-auto md:h-12 object-contain transition-transform group-hover:scale-105" 
          />
          <span className="font-heading font-bold text-lg md:text-xl flex flex-col leading-tight">
            <span className="text-primary">IMPRIMERIE</span>
            <span className="text-secondary">GLORY</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1">
          {navItems.map((item) => (
            <button
              key={item.href}
              onClick={() => handleNavClick(item.href)}
              className="px-4 py-2 text-sm font-medium text-foreground/80 hover:text-primary transition-colors rounded-md hover:bg-muted"
            >
              {t(item.en, item.fr)}
            </button>
          ))}
        </nav>

        {/* Right side */}
        <div className="hidden lg:flex items-center gap-3">
          <button
            onClick={toggleLanguage}
            className="flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium border border-border rounded-md hover:bg-muted transition-colors"
          >
            {lang === "en" ? "🇬🇧 EN" : "🇫🇷 FR"}
          </button>
          <Button
            variant="default"
            onClick={() => handleNavClick("#contact")}
          >
            {t("Contact Us", "Contactez-nous")}
          </Button>
        </div>

        {/* Mobile toggle */}
        <div className="flex lg:hidden items-center gap-2">
          <button
            onClick={toggleLanguage}
            className="flex items-center gap-1 px-2 py-1 text-xs font-medium border border-border rounded-md"
          >
            {lang === "en" ? "🇬🇧" : "🇫🇷"}
          </button>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="p-2 text-foreground"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-card border-b border-border overflow-hidden"
          >
            <nav className="container py-4 flex flex-col gap-1">
              {navItems.map((item) => (
                <button
                  key={item.href}
                  onClick={() => handleNavClick(item.href)}
                  className="px-4 py-3 text-left text-sm font-medium text-foreground/80 hover:text-primary hover:bg-muted rounded-md transition-colors"
                >
                  {t(item.en, item.fr)}
                </button>
              ))}
              <Button
                variant="default"
                className="mt-2"
                onClick={() => handleNavClick("#contact")}
              >
                {t("Contact Us", "Contactez-nous")}
              </Button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;