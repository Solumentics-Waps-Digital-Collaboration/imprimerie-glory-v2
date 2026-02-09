import { MessageCircle, ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import { motion } from "framer-motion";
import heroBg from "@/assets/hero-bg.jpg";

const Hero = () => {
  const { t } = useLanguage();

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={heroBg}
          alt="Imprimerie Glory workspace"
          className="w-full h-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-hero-gradient" />
      </div>

      {/* Content */}
      <div className="container relative z-10 pt-24 pb-16">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <span className="inline-block px-4 py-1.5 mb-6 text-sm font-medium bg-primary-foreground/15 text-primary-foreground border border-primary-foreground/20 rounded-full backdrop-blur-sm">
              {t("Since 2005 • Yaoundé, Cameroon", "Depuis 2005 • Yaoundé, Cameroun")}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold text-primary-foreground leading-tight mb-6"
          >
            {t(
              "Quality Printing & Fast Service",
              "Impression de qualité et rapidité du service"
            )}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="text-lg sm:text-xl text-primary-foreground/85 mb-8 max-w-xl leading-relaxed"
          >
            {t(
              "Book publishing, office services, and custom gadget creation in Yaoundé",
              "Maison d'édition et d'impression des livres, secrétariat bureautique et conception des gadgets à Yaoundé"
            )}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.65 }}
            className="flex flex-wrap gap-4"
          >
            <Button
              variant="hero"
              size="xl"
              asChild
            >
              <a
                href="https://wa.me/237677161538?text=Hello%20Imprimerie%20Glory"
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="!size-5" />
                {t("Order Now", "Commander Maintenant")}
              </a>
            </Button>
            <Button
              variant="heroOutline"
              size="xl"
              onClick={() =>
                document.querySelector("#services")?.scrollIntoView({ behavior: "smooth" })
              }
            >
              <ArrowDown className="!size-5" />
              {t("View Services", "Voir nos Services")}
            </Button>
          </motion.div>
        </div>
      </div>

      {/* Decorative shapes */}
      <div className="absolute top-1/4 right-10 w-24 h-24 border-2 border-primary-foreground/10 rounded-full animate-float hidden lg:block" />
      <div className="absolute bottom-1/3 right-1/4 w-16 h-16 border-2 border-primary-foreground/10 rotate-45 animate-float hidden lg:block" style={{ animationDelay: "1s" }} />
    </section>
  );
};

export default Hero;
