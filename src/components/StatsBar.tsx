import { Calendar, Users, Truck, Wallet } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import ScrollReveal from "@/components/ScrollReveal";

const StatsBar = () => {
  const { t } = useLanguage();

  const stats = [
    { icon: Calendar, value: "19+", label: t("Years Experience", "Ans d'Expérience") },
    { icon: Users, value: "1000+", label: t("Happy Clients", "Clients Satisfaits") },
    { icon: Truck, value: "100%", label: t("Fast Delivery", "Livraison Rapide") },
    { icon: Wallet, value: "100%", label: t("Affordable Prices", "Prix Accessibles") },
  ];

  return (
    <section className="relative z-10 -mt-12 sm:-mt-16">
      <div className="container">
        <ScrollReveal>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 bg-card rounded-2xl shadow-card p-6 md:p-8">
            {stats.map((stat, i) => (
              <div key={i} className="flex items-center gap-3 md:gap-4">
                <div className={`flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center ${
                  i % 2 === 0 ? "bg-primary/10 text-primary" : "bg-secondary/10 text-secondary"
                }`}>
                  <stat.icon size={22} />
                </div>
                <div>
                  <div className="text-xl md:text-2xl font-heading font-bold text-foreground">
                    {stat.value}
                  </div>
                  <div className="text-xs md:text-sm text-muted-foreground">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default StatsBar;
