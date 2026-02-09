import { Zap, Award, Wallet, Briefcase } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import ScrollReveal from "@/components/ScrollReveal";

const WhyChooseUs = () => {
  const { t } = useLanguage();

  const features = [
    {
      icon: Zap,
      color: "primary",
      title: t("Fast Delivery", "Livraison Rapide"),
      desc: t(
        "Quick turnaround times for all projects, meeting your deadlines every time.",
        "Des délais d'exécution rapides pour tous les projets, respectant vos échéances à chaque fois."
      ),
    },
    {
      icon: Award,
      color: "secondary",
      title: t("Quality Products", "Produits de Qualité"),
      desc: t(
        "Professional results every time with premium materials and expert craftsmanship.",
        "Des résultats professionnels à chaque fois avec des matériaux de qualité et un savoir-faire expert."
      ),
    },
    {
      icon: Wallet,
      color: "primary",
      title: t("Affordable Prices", "Prix Accessibles"),
      desc: t(
        "Competitive pricing for all budgets without compromising on quality.",
        "Des prix compétitifs pour tous les budgets sans compromis sur la qualité."
      ),
    },
    {
      icon: Briefcase,
      color: "secondary",
      title: t("Professionalism", "Professionnalisme"),
      desc: t(
        "Expert team with over 19 years of experience in the printing industry.",
        "Une équipe experte avec plus de 19 ans d'expérience dans l'industrie de l'impression."
      ),
    },
  ];

  return (
    <section className="py-20 md:py-28 bg-muted/50">
      <div className="container">
        <ScrollReveal>
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="inline-block px-4 py-1.5 mb-4 text-sm font-medium text-secondary bg-secondary/10 rounded-full">
              {t("Why Us", "Pourquoi Nous")}
            </span>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground">
              {t("Why Choose Imprimerie Glory?", "Pourquoi Choisir Imprimerie Glory ?")}
            </h2>
          </div>
        </ScrollReveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feat, i) => (
            <ScrollReveal key={i} delay={i * 0.1}>
              <div className="group bg-card rounded-2xl p-6 shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 h-full">
                <div
                  className={`w-14 h-14 rounded-xl flex items-center justify-center mb-5 transition-colors ${
                    feat.color === "primary"
                      ? "bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground"
                      : "bg-secondary/10 text-secondary group-hover:bg-secondary group-hover:text-secondary-foreground"
                  }`}
                >
                  <feat.icon size={24} />
                </div>
                <h3 className="font-heading font-semibold text-lg text-foreground mb-2">
                  {feat.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{feat.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
