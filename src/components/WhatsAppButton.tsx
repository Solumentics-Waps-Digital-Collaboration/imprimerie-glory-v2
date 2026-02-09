import { MessageCircle } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useState } from "react";

const WhatsAppButton = () => {
  const { t } = useLanguage();
  const [hovered, setHovered] = useState(false);

  return (
    <a
      href="https://wa.me/237677161538?text=Hello%20Imprimerie%20Glory"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-glory-success text-primary-foreground rounded-full shadow-lg hover:shadow-xl transition-all duration-300 animate-pulse-glow"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      aria-label="Chat on WhatsApp"
    >
      <div className="flex items-center gap-2 px-4 py-3">
        <MessageCircle size={24} />
        {hovered && (
          <span className="text-sm font-medium whitespace-nowrap pr-1">
            {t("Chat with us", "Discutez avec nous")}
          </span>
        )}
      </div>
    </a>
  );
};

export default WhatsAppButton;
