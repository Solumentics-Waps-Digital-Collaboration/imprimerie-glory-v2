import { useState } from "react";
import { X } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import ScrollReveal from "@/components/ScrollReveal";
import { motion, AnimatePresence } from "framer-motion";

const Portfolio = () => {
  const { t } = useLanguage();
  const [lightbox, setLightbox] = useState<string | null>(null);

  // Mapping the real shop images from the public folder
  const items = [
    {
      image: "/image-1.jpg",
      caption: t("Our Industrial Printing Press", "Notre Presse d'Impression Industrielle"),
    },
    {
      image: "/image-2.jpg",
      caption: t("Mass Book Production", "Production de Livres en Série"),
    },
    {
      image: "/image-3.jpg",
      caption: t("Custom T-Shirt Printing Process", "Processus d'Impression de T-shirts"),
    },
    {
      image: "/image-4.jpg",
      caption: t("Professional Heat Press Station", "Station de Pressage Thermique"),
    },
    {
      image: "/image-5.jpg",
      caption: t("Premium Book Binding", "Reliure de Livres Haut de Gamme"),
    },
    {
      image: "/image-6.jpg",
      caption: t("Finished Hardcover Books", "Livres Reliés Terminés"),
    },
    {
      image: "/image-7.jpg",
      caption: t("Offset Printing Machinery", "Machines d'Impression Offset"),
    },
    {
      image: "/image-8.jpg",
      caption: t("Precision Paper Cutting", "Massicotage de Précision"),
    },
  ];

  return (
    <section id="portfolio" className="py-20 md:py-28 bg-muted/50">
      <div className="container">
        <ScrollReveal>
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="inline-block px-4 py-1.5 mb-4 text-sm font-medium text-secondary bg-secondary/10 rounded-full">
              {t("Portfolio", "Réalisations")}
            </span>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
              {t("Our Work", "Nos Réalisations")}
            </h2>
            <p className="text-muted-foreground">
              {t(
                "Explore our workshop and the quality of our productions",
                "Explorez notre atelier et la qualité de nos productions"
              )}
            </p>
          </div>
        </ScrollReveal>

        {/* Updated grid for better display of 8 images */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item, i) => (
            <ScrollReveal key={i} delay={i * 0.05}>
              <button
                onClick={() => setLightbox(item.image)}
                className="group relative w-full rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 aspect-[4/5] sm:aspect-[4/3]"
              >
                <img
                  src={item.image}
                  alt={item.caption}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-start p-5">
                  <span className="text-white font-medium text-sm translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                    {item.caption}
                  </span>
                </div>
              </button>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={0.3}>
          <div className="mt-16 p-8 bg-card rounded-3xl border border-border text-center">
            <p className="text-xl font-heading font-semibold text-foreground mb-4">
              {t(
                "Ready to start your project?",
                "Prêt à commencer votre projet ?"
              )}
            </p>
            <p className="text-muted-foreground mb-6">
              {t(
                "From small prints to large scale publishing, we handle it all with precision.",
                "De la petite impression à l'édition à grande échelle, nous gérons tout avec précision."
              )}
            </p>
            <a 
              href="#contact" 
              className="inline-flex items-center justify-center px-6 py-3 text-sm font-medium text-white bg-primary rounded-full hover:bg-primary/90 transition-colors"
            >
              {t("Get a Free Quote", "Obtenir un Devis Gratuit")}
            </a>
          </div>
        </ScrollReveal>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4 md:p-10"
            onClick={() => setLightbox(null)}
          >
            <button
              className="absolute top-6 right-6 text-white/70 hover:text-white transition-colors"
              onClick={() => setLightbox(null)}
              aria-label="Close"
            >
              <X size={40} />
            </button>
            <motion.img
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              src={lightbox}
              alt="Workshop Gallery"
              className="max-w-full max-h-full object-contain shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Portfolio;