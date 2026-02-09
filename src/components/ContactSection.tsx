import { useState } from "react";
import { MessageCircle, Mail, Phone, MapPin, Clock, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useLanguage } from "@/contexts/LanguageContext";
import ScrollReveal from "@/components/ScrollReveal";
import { useToast } from "@/hooks/use-toast";

const ContactSection = () => {
  const { t } = useLanguage();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      toast({
        title: t("Error", "Erreur"),
        description: t("Please fill in all required fields.", "Veuillez remplir tous les champs obligatoires."),
        variant: "destructive",
      });
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast({
        title: t("Message Sent!", "Message Envoyé !"),
        description: t(
          "Thank you! We'll get back to you soon.",
          "Merci ! Nous vous répondrons bientôt."
        ),
      });
      setForm({ name: "", email: "", phone: "", service: "", message: "" });
    }, 1500);
  };

  const contactInfo = [
    {
      icon: MessageCircle,
      label: "WhatsApp",
      value: "+237 677 161 538",
      href: "https://wa.me/237677161538?text=Hello%20Imprimerie%20Glory",
      cta: t("Chat on WhatsApp", "Discuter sur WhatsApp"),
      color: "glory-success",
    },
    {
      icon: Mail,
      label: t("Email", "Email"),
      value: "anyangwaglory@gmail.com",
      href: "mailto:anyangwaglory@gmail.com",
      cta: t("Send Email", "Envoyer un Email"),
      color: "primary",
    },
    {
      icon: Phone,
      label: t("Phone", "Téléphone"),
      value: "+237 657 709 068",
      href: "tel:+237657709068",
      cta: t("Call Now", "Appelez Maintenant"),
      color: "secondary",
    },
    {
      icon: MapPin,
      label: t("Address", "Adresse"),
      value: "Yaoundé-château ngoa ekelle, descente lycée leclerc",
      color: "primary",
    },
    {
      icon: Clock,
      label: t("Business Hours", "Heures d'Ouverture"),
      value: t("Mon - Sat: 8:00 AM - 6:00 PM", "Lun - Sam: 8h00 - 18h00"),
      color: "secondary",
    },
  ];

  const serviceOptions = [
    { value: "books", label: t("Book Printing", "Impression de livres") },
    { value: "office", label: t("Office Services", "Services bureautiques") },
    { value: "gadgets", label: t("Custom Gadgets", "Gadgets personnalisés") },
    { value: "design", label: t("Infographic Design", "Conception infographique") },
    { value: "other", label: t("Other", "Autre") },
  ];

  return (
    <section id="contact" className="py-20 md:py-28 bg-muted/50">
      <div className="container">
        <ScrollReveal>
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="inline-block px-4 py-1.5 mb-4 text-sm font-medium text-secondary bg-secondary/10 rounded-full">
              {t("Contact", "Contact")}
            </span>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
              {t("Get In Touch", "Contactez-Nous")}
            </h2>
            <p className="text-muted-foreground">
              {t(
                "Ready to start your project? Reach out to us!",
                "Prêt à démarrer votre projet ? Contactez-nous !"
              )}
            </p>
          </div>
        </ScrollReveal>

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-14">
          {/* Form */}
          <ScrollReveal direction="left">
            <form onSubmit={handleSubmit} className="bg-card rounded-2xl shadow-card p-6 md:p-8 space-y-5">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-foreground mb-1.5 block">
                    {t("Name", "Nom")} *
                  </label>
                  <Input
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder={t("Your name", "Votre nom")}
                    maxLength={100}
                    required
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground mb-1.5 block">
                    Email *
                  </label>
                  <Input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder={t("your@email.com", "votre@email.com")}
                    maxLength={255}
                    required
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-foreground mb-1.5 block">
                    {t("Phone", "Téléphone")}
                  </label>
                  <Input
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+237..."
                    maxLength={20}
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground mb-1.5 block">
                    {t("Service", "Service")}
                  </label>
                  <Select
                    value={form.service}
                    onValueChange={(v) => setForm({ ...form, service: v })}
                  >
                    <SelectTrigger className="bg-background">
                      <SelectValue placeholder={t("Select a service", "Choisir un service")} />
                    </SelectTrigger>
                    <SelectContent className="bg-popover">
                      {serviceOptions.map((opt) => (
                        <SelectItem key={opt.value} value={opt.value}>
                          {opt.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-foreground mb-1.5 block">
                  Message *
                </label>
                <Textarea
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder={t("Tell us about your project...", "Parlez-nous de votre projet...")}
                  rows={5}
                  maxLength={1000}
                  required
                />
              </div>

              <Button type="submit" size="lg" className="w-full" disabled={loading}>
                {loading ? (
                  <span className="flex items-center gap-2">
                    <span className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                    {t("Sending...", "Envoi...")}
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    <Send size={18} />
                    {t("Send Message", "Envoyer le Message")}
                  </span>
                )}
              </Button>
            </form>
          </ScrollReveal>

          {/* Contact Info */}
          <ScrollReveal direction="right">
            <div className="space-y-4">
              {contactInfo.map((info, i) => (
                <div
                  key={i}
                  className="bg-card rounded-xl shadow-card p-5 flex items-start gap-4 hover:shadow-card-hover transition-shadow"
                >
                  <div
                    className={`w-11 h-11 rounded-lg flex items-center justify-center flex-shrink-0 ${
                      info.color === "glory-success"
                        ? "bg-glory-success/10 text-glory-success"
                        : info.color === "primary"
                        ? "bg-primary/10 text-primary"
                        : "bg-secondary/10 text-secondary"
                    }`}
                  >
                    <info.icon size={20} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-muted-foreground mb-0.5">{info.label}</p>
                    <p className="text-sm font-medium text-foreground break-words">{info.value}</p>
                    {info.href && info.cta && (
                      <a
                        href={info.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-medium text-primary hover:underline mt-1 inline-block"
                      >
                        {info.cta} →
                      </a>
                    )}
                  </div>
                </div>
              ))}

              {/* Map */}
              <div className="bg-card rounded-xl shadow-card overflow-hidden">
                <iframe
                  title="Imprimerie Glory Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15919.036974!2d11.4977!3d3.8667!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x108bcf09a5140e45%3A0xfcc3ee93d2a3e1a3!2sNgoa-Ek%C3%A9ll%C3%A9%2C%20Yaound%C3%A9!5e0!3m2!1sen!2scm!4v1700000000000!5m2!1sen!2scm"
                  className="w-full h-48 border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
