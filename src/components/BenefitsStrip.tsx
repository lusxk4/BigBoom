import { motion } from "framer-motion";
import { Zap, Truck, Shield, Heart } from "lucide-react";

const benefits = [
  { icon: Truck, label: "Frete Grátis", sub: "Acima de R$199" },
  { icon: Zap, label: "Shape Explosivo", sub: "Resultados reais" },
  { icon: Shield, label: "Sem Glúten", sub: "Sem lactose" },
  { icon: Heart, label: "Feito pra Você", sub: "Qualidade premium" },
];

const BenefitsStrip = () => {
  return (
    <section className="py-6 sm:py-8 bg-secondary overflow-hidden">
      <div className="container px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {benefits.map((b, i) => (
            <motion.div
              key={b.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              viewport={{ once: true, margin: "-50px" }}
              className="flex items-center gap-3 justify-center sm:justify-start"
            >
              <motion.div
                whileHover={{ rotate: 10, scale: 1.1 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0"
              >
                <b.icon size={20} className="text-primary" />
              </motion.div>
              <div>
                <p className="font-display font-bold text-xs sm:text-sm text-foreground">{b.label}</p>
                <p className="text-[10px] sm:text-xs text-muted-foreground">{b.sub}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BenefitsStrip;
