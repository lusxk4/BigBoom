import { motion } from "framer-motion";
import { Star, ShoppingCart } from "lucide-react";

interface Product {
  name: string;
  image: string;
  price: string;
  originalPrice?: string;
  discount?: string;
  rating?: number;
  reviews?: number;
  link: string;
}

const products: Product[] = [
  {
    name: "Creatina 3 em 1 BigBoom",
    image: "/images/creatina.webp",
    price: "R$ 167,90",
    originalPrice: "R$ 169,00",
    discount: "1%",
    rating: 5,
    reviews: 732,
    link: "https://usebigboom.com.br/products/creatina-3-em-1-bigboom",
  },
  {
    name: "Proteína Beauty Mousse de Chocolate",
    image: "https://raw.githubusercontent.com/lusxk4/bigboom-assets/main/img/Pote-chocolate.png",
    price: "R$ 56,96",
    originalPrice: "R$ 189,90",
    discount: "70%",
    rating: 5,
    reviews: 245,
    link: "https://pv.b4you.com.br/api/product/c/kEgtmTp9uR/zdgjceRJP2",
  },
  {
    name: "Pré-Treino BigBoom",
    image: "https://usebigboom.com.br/cdn/shop/files/estudio-pre-treino-uva.webp",
    price: "R$ 129,90",
    originalPrice: "R$ 131,00",
    discount: "1%",
    rating: 5,
    reviews: 84,
    link: "https://usebigboom.com.br/products/pre-treino-bigboom",
  },
  {
    name: "Proteína Beauty Frutas Vermelhas",
    image: "https://raw.githubusercontent.com/lusxk4/bigboom-assets/main/img/pote%20Frutas-Vermelhas.png",
    price: "R$ 56,96",
    originalPrice: "R$ 189,90",
    discount: "70%",
    rating: 5,
    reviews: 198,
    link: "https://pv.b4you.com.br/api/product/c/sKKQZDWahF/zdgjceRJP2",
  },
  {
    name: "BigCalm BigBoom",
    image: "https://usebigboom.com.br/cdn/shop/files/estudio-bigcalm.webp",
    price: "R$ 129,90",
    rating: 5,
    reviews: 10,
    link: "https://usebigboom.com.br/products/bigcalm-bigboom",
  },
  {
    name: "Combo 3 Potes Proteína Beauty",
    image: "https://raw.githubusercontent.com/lusxk4/bigboom-assets/main/img/3%20potes%20proteina.png",
    price: "R$ 149,96",
    originalPrice: "R$ 499,90",
    discount: "70%",
    rating: 5,
    reviews: 312,
    link: "https://pv.b4you.com.br/api/product/c/u8476_MDUA/zdgjceRJP2",
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.5,
      delay: i * 0.12,
      ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number],
    },
  }),
};

const ProductCard = ({ product, index }: { product: Product; index: number }) => (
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
    className="group block bg-card rounded-xl overflow-hidden border border-border"
    style={{ boxShadow: "var(--shadow-card)" }}
  >
    <div className="relative overflow-hidden bg-secondary aspect-square flex items-center justify-center">
      {product.discount && (
        <motion.span
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 500, delay: 0.3 + index * 0.1 }}
          viewport={{ once: true }}
          className={`absolute top-2 left-2 sm:top-3 sm:left-3 z-10 text-primary-foreground text-[10px] sm:text-xs font-display font-bold px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-md ${
            parseInt(product.discount) >= 50 ? "bg-destructive" : "bg-primary"
          }`}
        >
          -{product.discount} OFF
        </motion.span>
      )}
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-full object-contain p-2 group-hover:scale-110 transition-transform duration-700 ease-out"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/5 transition-colors duration-300" />
      <div className="absolute bottom-3 right-3 w-9 h-9 sm:w-10 sm:h-10 bg-primary text-primary-foreground rounded-full items-center justify-center shadow-lg hidden sm:flex opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <ShoppingCart size={16} />
      </div>
    </div>
    <div className="p-3 sm:p-4">
      <h3 className="font-display font-bold text-foreground text-xs sm:text-sm mb-1.5 sm:mb-2 line-clamp-2">
        {product.name}
      </h3>
      {product.rating && (
        <div className="flex items-center gap-0.5 mb-1.5 sm:mb-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} size={10} className="fill-bigboom-gold text-bigboom-gold sm:w-3 sm:h-3" />
          ))}
          {product.reviews && (
            <span className="text-[10px] sm:text-xs text-muted-foreground ml-1">({product.reviews})</span>
          )}
        </div>
      )}
      <div className="flex items-baseline gap-1.5 sm:gap-2 flex-wrap">
        <span className={`font-display font-bold text-sm sm:text-base ${
          product.originalPrice && parseInt(product.discount || "0") >= 50
            ? "text-bigboom-green"
            : "text-foreground"
        }`}>
          {product.price}
        </span>
        {product.originalPrice && (
          <span className="text-[10px] sm:text-sm text-muted-foreground line-through">{product.originalPrice}</span>
        )}
      </div>
    </div>
  </motion.a>
);

const ProductsSection = () => {
  return (
    <section id="produtos" className="py-12 sm:py-16 md:py-24 bigboom-gradient-bg">
      <div className="container px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-8 sm:mb-12"
        >
          <h2 className="font-display font-black text-2xl sm:text-3xl md:text-4xl text-foreground mb-2">
            Nossos <span className="bigboom-text-gradient">Produtos</span>
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground">
            Os mais amados do Brasil 💖
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4 md:gap-6">
          {products.map((product, index) => (
            <ProductCard key={product.name} product={product} index={index} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-8 sm:mt-10"
        >
          <motion.a
            href="https://usebigboom.com.br/collections/all"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-block bg-primary text-primary-foreground font-display font-bold text-xs sm:text-sm px-6 sm:px-8 py-3 rounded-full hover:brightness-110 transition-all duration-300"
            style={{ boxShadow: "var(--shadow-cta)" }}
          >
            VER TODOS OS PRODUTOS
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default ProductsSection;
