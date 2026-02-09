import { useLanguage } from "@/contexts/LanguageContext";
import ScrollReveal from "@/components/ScrollReveal";

const About = () => {
  const { t } = useLanguage();

  return (
    <section id="about" className="py-20 md:py-28">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image */}
          <ScrollReveal direction="left">
            <div className="relative">
              <img
                src="/about-page.jpg" 
                alt={t("Imprimerie Glory team", "L'équipe Imprimerie Glory")}
                className="w-full rounded-2xl shadow-card object-cover aspect-square"
                loading="lazy"
              />
              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary/10 rounded-2xl -z-10" />
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-secondary/10 rounded-2xl -z-10" />
            </div>
          </ScrollReveal>

          {/* Content */}
          <ScrollReveal direction="right">
            <span className="inline-block px-4 py-1.5 mb-4 text-sm font-medium text-primary bg-primary/10 rounded-full">
              {t("About Us", "À Propos")}
            </span>

            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-6">
              {t("About Imprimerie Glory", "À Propos d'Imprimerie Glory")}
            </h2>

            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                {t(
                  "Imprimerie Glory is a publishing house specializing in data entry, correction, assembly, and book printing. We also offer office secretarial services and design custom gadgets including cards, calendars, t-shirts, outfits, and more.",
                  "Imprimerie Glory est une maison d'édition, de saisie, correction, montage et impression des livres. Nous offrons également des services de secrétariat bureautique et la conception de gadgets personnalisés incluant cartes, calendriers, t-shirts, tenues et autres."
                )}
              </p>
              <p>
                {t(
                  "We provide infographic services and have been serving businesses and individuals in Yaoundé since 2005.",
                  "Nous fournissons des services d'infographie et servons les entreprises et particuliers à Yaoundé depuis 2005."
                )}
              </p>
            </div>

            {/* Mission */}
            <div className="mt-8 p-5 bg-secondary/10 rounded-xl border-l-4 border-secondary">
              <p className="text-sm font-medium text-secondary mb-1">
                {t("Our Mission", "Notre Mission")}
              </p>
              <p className="font-heading font-semibold text-foreground">
                {t(
                  "To provide our clients with quality products and fast service",
                  "Offrir à nos clients des produits de qualité et un service rapide"
                )}
              </p>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

export default About;