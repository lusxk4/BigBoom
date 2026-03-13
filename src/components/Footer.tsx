import { Instagram, Youtube, MessageCircle } from "lucide-react";
import { motion } from "framer-motion";

const footerLinks = [
  { label: "Sobre", href: "https://usebigboom.com.br/pages/a-bigboom" },
  { label: "Contato", href: "mailto:contato@usebigboom.com.br" },
  { label: "Trocas e devoluções", href: "https://usebigboom.com.br/policies/refund-policy" },
  { label: "Políticas de Privacidade", href: "https://usebigboom.com.br/policies/privacy-policy" },
];

const socials = [
  { icon: Instagram, href: "https://www.instagram.com/usebigboom/", label: "Instagram" },
  { icon: Youtube, href: "https://youtube.com/@bigboomnutrition", label: "YouTube" },
  { icon: MessageCircle, href: "https://wa.me/554891294753?text=Olá,%20tenho%20dúvidas", label: "WhatsApp" },
];

const Footer = () => {
  return (
    <footer className="bg-foreground text-primary-foreground py-10 sm:py-12">
      <div className="container px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 sm:gap-10">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <span className="font-display font-black text-xl sm:text-2xl text-primary">BIGBOOM</span>
            <p className="mt-3 text-xs sm:text-sm opacity-70 leading-relaxed">
              Estamos aqui para te ajudar a alcançar o corpo, a saúde e a aparência que você tanto busca!
            </p>
          </motion.div>

          {/* Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h4 className="font-display font-bold text-xs sm:text-sm mb-3 sm:mb-4 opacity-80">Links</h4>
            <nav className="flex flex-col gap-2">
              {footerLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs sm:text-sm opacity-60 hover:opacity-100 hover:translate-x-1 transition-all duration-200"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </motion.div>

          {/* Contact & Social */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h4 className="font-display font-bold text-xs sm:text-sm mb-3 sm:mb-4 opacity-80">Contato</h4>
            <p className="text-xs sm:text-sm opacity-60 mb-1">Atendimento: 09h - 18h - Dias Úteis</p>
            <p className="text-xs sm:text-sm opacity-60 mb-1">Email: contato@usebigboom.com.br</p>
            <p className="text-xs sm:text-sm opacity-60 mb-4">WhatsApp: (48) 9 9129-4753</p>

            <div className="flex items-center gap-3 sm:gap-4">
              {socials.map((s) => (
                <motion.a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.2, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  className="opacity-60 hover:opacity-100 hover:text-primary transition-all duration-200"
                  aria-label={s.label}
                >
                  <s.icon size={20} />
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          viewport={{ once: true }}
          className="border-t border-primary-foreground/10 mt-8 sm:mt-10 pt-5 sm:pt-6 text-center"
        >
          <p className="text-[10px] sm:text-xs opacity-40">
            Revendedor autorizado BigBoom © {new Date().getFullYear()}
          </p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
