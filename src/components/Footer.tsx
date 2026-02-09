import { MessageCircle, Mail, MapPin, Facebook, Instagram } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const Footer = () => {
  const { t } = useLanguage();

  const quickLinks = [
    { en: "Home", fr: "Accueil", href: "#home" },
    { en: "About", fr: "À Propos", href: "#about" },
    { en: "Services", fr: "Services", href: "#services" },
    { en: "Portfolio", fr: "Réalisations", href: "#portfolio" },
    { en: "Contact", fr: "Contact", href: "#contact" },
  ];

  const handleClick = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-foreground text-background/80">
      <div className="container py-14">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {/* About Column */}
          <div>
            <div className="font-heading font-bold text-xl text-background mb-4">
              <span className="text-primary">IMPRIMERIE</span>{" "}
              <span className="text-secondary">GLORY</span>
            </div>
            <p className="text-sm leading-relaxed">
              {t(
                "Professional printing services in Yaoundé. Quality products, fast delivery, affordable prices.",
                "Services d'impression professionnels à Yaoundé. Produits de qualité, livraison rapide, prix abordables."
              )}
            </p>
            <div className="flex gap-3 mt-5">
              <a
                href="#"
                className="w-9 h-9 rounded-lg bg-background/10 hover:bg-primary/20 flex items-center justify-center transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={16} />
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-lg bg-background/10 hover:bg-primary/20 flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={16} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading font-semibold text-background mb-4">
              {t("Quick Links", "Liens Rapides")}
            </h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => handleClick(link.href)}
                    className="text-sm hover:text-primary transition-colors"
                  >
                    {t(link.en, link.fr)}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-heading font-semibold text-background mb-4">
              {t("Contact", "Contact")}
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-sm">
                <MessageCircle size={16} className="mt-0.5 flex-shrink-0 text-glory-success" />
                <a
                  href="https://wa.me/237677161538"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-glory-success transition-colors"
                >
                  +237 677 161 538
                </a>
              </li>
              <li className="flex items-start gap-2 text-sm">
                <Mail size={16} className="mt-0.5 flex-shrink-0 text-primary" />
                <a
                  href="mailto:anyangwaglory@gmail.com"
                  className="hover:text-primary transition-colors break-all"
                >
                  anyangwaglory@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-2 text-sm">
                <MapPin size={16} className="mt-0.5 flex-shrink-0 text-secondary" />
                Yaoundé-château ngoa ekelle
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-background/10">
        <div className="container py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs">
          <p>© 2025 Imprimerie Glory. {t("All rights reserved.", "Tous droits réservés.")}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
