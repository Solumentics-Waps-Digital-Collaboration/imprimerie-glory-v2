import { Star } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import ScrollReveal from "@/components/ScrollReveal";
import { useState } from "react";

const Testimonials = () => {
  const { t } = useLanguage();
  const [active, setActive] = useState(0);

  const testimonials = [
    {
      name: "Marie Dubois",
      role: t("Small Business Owner", "Propriétaire de Petite Entreprise"),
      quote: t(
        "Excellent service! They delivered my business cards and t-shirts on time with outstanding quality.",
        "Excellent service ! Ils ont livré mes cartes de visite et t-shirts à temps avec une qualité exceptionnelle."
      ),
    },
    {
      name: "Jean Kamga",
      role: t("Author", "Auteur"),
      quote: t(
        "Professional book printing services. They handled my manuscript with care and the final product exceeded expectations.",
        "Services d'impression de livres professionnels. Ils ont traité mon manuscrit avec soin et le produit final a dépassé les attentes."
      ),
    },
    {
      name: "Sophie Nkolo",
      role: t("Event Organizer", "Organisatrice d'Événements"),
      quote: t(
        "Fast and affordable! Got all my event banners and roll-ups ready in just 3 days.",
        "Rapide et abordable ! J'ai eu toutes mes banderoles et roll-ups prêts en seulement 3 jours."
      ),
    },
  ];

  return (
    <section className="py-20 md:py-28">
      <div className="container">
        <ScrollReveal>
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="inline-block px-4 py-1.5 mb-4 text-sm font-medium text-primary bg-primary/10 rounded-full">
              {t("Testimonials", "Témoignages")}
            </span>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground">
              {t("What Our Clients Say", "Ce Que Disent Nos Clients")}
            </h2>
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <div className="max-w-3xl mx-auto">
            <div className="bg-card rounded-2xl shadow-card p-8 md:p-10 text-center">
              {/* Stars */}
              <div className="flex justify-center gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={20} className="fill-primary text-primary" />
                ))}
              </div>

              {/* Quote */}
              <blockquote className="text-lg md:text-xl text-foreground leading-relaxed mb-8 min-h-[80px]">
                "{testimonials[active].quote}"
              </blockquote>

              {/* Author */}
              <div className="mb-8">
                <div className="w-12 h-12 rounded-full bg-secondary/20 text-secondary flex items-center justify-center mx-auto mb-3 font-heading font-bold text-lg">
                  {testimonials[active].name.charAt(0)}
                </div>
                <p className="font-heading font-semibold text-foreground">
                  {testimonials[active].name}
                </p>
                <p className="text-sm text-muted-foreground">{testimonials[active].role}</p>
              </div>

              {/* Dots */}
              <div className="flex justify-center gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActive(i)}
                    className={`w-3 h-3 rounded-full transition-all duration-300 ${
                      i === active
                        ? "bg-primary w-8"
                        : "bg-border hover:bg-muted-foreground"
                    }`}
                    aria-label={`Testimonial ${i + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default Testimonials;
