import { motion } from "framer-motion";
import { Star, ShoppingCart, Flame } from "lucide-react";

const BASE = "https://raw.githubusercontent.com/lusxk4/bigboom-assets/main/img";

interface ComboProduct {
  name: string;
  image: string;
  originalPrice: string;
  price: string;
  link: string;
  badge?: string;
}

const combos: ComboProduct[] = [
  {
    name: "Combo: 1 Proteína de Cada Sabor",
    image: `${BASE}/3%20potes%20proteina.png`,
    originalPrice: "R$ 499,90",
    price: "R$ 149,96",
    link: "https://pv.b4you.com.br/api/product/c/gVcXEAQgJ4/zdgjceRJP2",
    badge: "MAIS VENDIDO",
  },
  {
    name: "Proteína Mousse de Chocolate - 3 Potes",
    image: `${BASE}/3%20potes%20proteina.png`,
    originalPrice: "R$ 499,90",
    price: "R$ 149,96",
    link: "https://pv.b4you.com.br/api/product/c/u8476_MDUA/zdgjceRJP2",
  },
  {
    name: "Proteína Frutas Vermelhas - 3 Potes",
    image: `${BASE}/3%20potes%20proteina.png`,
    originalPrice: "R$ 499,00",
    price: "R$ 149,69",
    link: "https://pv.b4you.com.br/api/product/c/u02H5vFAUU/zdgjceRJP2",
  },
  {
    name: "Proteína Frutas Vermelhas + Mousse de Chocolate",
    image: `${BASE}/2%20potes%20choco-frutas.png`,
    originalPrice: "R$ 349,90",
    price: "R$ 104,96",
    link: "https://pv.b4you.com.br/api/product/c/OxW_cSCxKe/zdgjceRJP2",
    badge: "COMBO",
  },
  {
    name: "Proteína Mousse de Chocolate - 2 Potes",
    image: `${BASE}/2-potes.png`,
    originalPrice: "R$ 349,90",
    price: "R$ 104,96",
    link: "https://pv.b4you.com.br/api/product/c/N3kkydgrZR/zdgjceRJP2",
  },
  {
    name: "Proteína Frutas Vermelhas - 2 Potes",
    image: `${BASE}/2%20potes%20choco-frutas.png`,
    originalPrice: "R$ 349,90",
    price: "R$ 104,96",
    link: "https://pv.b4you.com.br/api/product/c/Q6CbovT5J7/zdgjceRJP2",
  },
  {
    name: "Proteína Mousse de Chocolate",
    image: `${BASE}/Pote-chocolate.png`,
    originalPrice: "R$ 189,90",
    price: "R$ 56,96",
    link: "https://pv.b4you.com.br/api/product/c/kEgtmTp9uR/zdgjceRJP2",
  },
  {
    name: "Proteína Frutas Vermelhas",
    image: `${BASE}/pote%20Frutas-Vermelhas.png`,
    originalPrice: "R$ 189,90",
    price: "R$ 56,96",
    link: "https://pv.b4you.com.br/api/product/c/sKKQZDWahF/zdgjceRJP2",
  },
];

const calcDiscount = (original: string, price: string) => {
  const o = parseFloat(original.replace("R$ ", "").replace(",", "."));
  const p = parseFloat(price.replace("R$ ", "").replace(",", "."));
  return Math.round(((o - p) / o) * 100);
};

const cardVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.5,
      delay: i * 0.08,
      ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number],
    },
  }),
};

const ComboCard = ({ product, index }: { product: ComboProduct; index: number }) => {
  const discount = calcDiscount(product.originalPrice, product.price);

  return (
    <motion.a
      href={product.link}
      target="_blank"
      rel="noopener noreferrer"
      custom={index}
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-40px" }}
      whileHover={{ y: -6, transition: { duration: 0.25 } }}
      whileTap={{ scale: 0.97 }}
      className="group block bg-card rounded-xl overflow-hidden border border-border relative"
      style={{ boxShadow: "var(--shadow-card)" }}
    >
      {/* Discount badge */}
      <motion.span
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 500, delay: 0.3 + index * 0.05 }}
        viewport={{ once: true }}
        className="absolute top-2 left-2 sm:top-3 sm:left-3 z-10 bg-destructive text-destructive-foreground text-[10px] sm:text-xs font-display font-bold px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-md"
      >
        -{discount}% OFF
      </motion.span>

      {product.badge && (
        <motion.span
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 500, delay: 0.4 + index * 0.05 }}
          viewport={{ once: true }}
          className="absolute top-2 right-2 sm:top-3 sm:right-3 z-10 bg-primary text-primary-foreground text-[10px] sm:text-xs font-display font-bold px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-md flex items-center gap-1"
        >
          <Flame size={10} />
          {product.badge}
        </motion.span>
      )}

      <div className="relative overflow-hidden bg-secondary aspect-square flex items-center justify-center p-4">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-700 ease-out"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/5 transition-colors duration-300" />
        <div className="absolute bottom-3 right-3 w-9 h-9 sm:w-10 sm:h-10 bg-primary text-primary-foreground rounded-full items-center justify-center shadow-lg hidden sm:flex opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <ShoppingCart size={16} />
        </div>
      </div>

      <div className="p-3 sm:p-4">
        <h3 className="font-display font-bold text-foreground text-xs sm:text-sm mb-1.5 sm:mb-2 line-clamp-2 min-h-[2rem] sm:min-h-[2.5rem]">
          {product.name}
        </h3>

        <div className="flex items-center gap-0.5 mb-1.5 sm:mb-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} size={10} className="fill-bigboom-gold text-bigboom-gold sm:w-3 sm:h-3" />
          ))}
        </div>

        <div className="flex flex-col gap-0.5">
          <span className="text-[10px] sm:text-xs text-muted-foreground line-through">
            {product.originalPrice}
          </span>
          <span className="font-display font-bold text-bigboom-green text-base sm:text-lg">
            {product.price}
          </span>
          <span className="text-[9px] sm:text-[10px] text-muted-foreground">
            ou 3x de R$ {(parseFloat(product.price.replace("R$ ", "").replace(",", ".")) / 3).toFixed(2).replace(".", ",")}
          </span>
        </div>
      </div>
    </motion.a>
  );
};

const CombosSection = () => {
  return (
    <section id="combos" className="py-12 sm:py-16 md:py-24 bg-background overflow-hidden">
      <div className="container px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-8 sm:mb-12"
        >
          <motion.span
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 300, delay: 0.2 }}
            viewport={{ once: true }}
            className="inline-block text-3xl sm:text-4xl mb-3"
          >
            🔥
          </motion.span>
          <h2 className="font-display font-black text-2xl sm:text-3xl md:text-4xl text-foreground mb-2">
            Combos <span className="bigboom-text-gradient">Proteína Beauty</span>
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground max-w-md mx-auto">
            Até <span className="font-bold text-primary">70% OFF</span> nos combos mais amados do Brasil 💖
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
          {combos.map((product, index) => (
            <ComboCard key={product.name} product={product} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default CombosSection;
