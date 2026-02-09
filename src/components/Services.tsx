import { BookOpen, Printer, Shirt, Palette } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import ScrollReveal from "@/components/ScrollReveal";
import serviceBooks from "@/assets/service-books.jpg";
import serviceOffice from "@/assets/service-office.jpg";
import serviceGadgets from "@/assets/service-gadgets.jpg";
import serviceDesign from "@/assets/service-design.jpg";

const Services = () => {
  const { t } = useLanguage();

  const services = [
    {
      icon: BookOpen,
      image: serviceBooks,
      title: t("Book Publishing & Printing", "Éditions et Impression de Livres"),
      items: [
        t("Data entry and correction", "Saisie et correction"),
        t("ISBN code setup", "Mise du code barre ISBN"),
        t("Book assembly and production", "Montage et production des livres"),
        t("Professional book printing", "Impression professionnelle"),
      ],
    },
    {
      icon: Printer,
      image: serviceOffice,
      title: t("Office Secretariat Services", "Secrétariat Bureautique"),
      items: [
        t("Photocopying services", "Photocopie"),
        t("Black & white printing", "Impression noir sur blanc"),
        t("Text entry and formatting", "Saisie de texte"),
        t("Document preparation", "Préparation de documents"),
      ],
    },
    {
      icon: Shirt,
      image: serviceGadgets,
      title: t("Custom Gadget Design", "Conception des Gadgets"),
      items: [
        t("Polo shirts and t-shirts", "Polos et t-shirts"),
        t("Caps and hats", "Casquettes"),
        t("Calendars and planners", "Calendriers"),
        t("Banners and roll-ups", "Banderoles et roll-up"),
      ],
    },
    {
      icon: Palette,
      image: serviceDesign,
      title: t("Infographic Services", "Services d'Infographie"),
      items: [
        t("Logo design", "Conception de logos"),
        t("Branding materials", "Matériaux de marque"),
        t("Marketing collateral", "Supports marketing"),
        t("Visual identity creation", "Création d'identité visuelle"),
      ],
    },
  ];

  return (
    <section id="services" className="py-20 md:py-28">
      <div className="container">
        <ScrollReveal>
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="inline-block px-4 py-1.5 mb-4 text-sm font-medium text-primary bg-primary/10 rounded-full">
              {t("Our Services", "Nos Services")}
            </span>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
              {t("What We Offer", "Ce Que Nous Offrons")}
            </h2>
            <p className="text-muted-foreground">
              {t(
                "Professional printing and design solutions for your business",
                "Solutions professionnelles d'impression et de conception pour votre entreprise"
              )}
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service, i) => (
            <ScrollReveal key={i} delay={i * 0.1}>
              <div className="group bg-card rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300">
                {/* Image */}
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />
                  <div className="absolute bottom-4 left-4 flex items-center gap-2">
                    <div className="w-10 h-10 bg-primary-foreground/20 backdrop-blur-sm rounded-lg flex items-center justify-center text-primary-foreground">
                      <service.icon size={20} />
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="font-heading font-semibold text-xl text-foreground mb-4">
                    {service.title}
                  </h3>
                  <ul className="space-y-2">
                    {service.items.map((item, j) => (
                      <li key={j} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
