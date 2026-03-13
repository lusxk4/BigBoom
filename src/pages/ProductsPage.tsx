import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ShoppingCart, Filter, ChevronDown, ArrowLeft } from "lucide-react";

const BASE = "https://raw.githubusercontent.com/lusxk4/bigboom-assets/main/img";

interface Product {
  id: string;
  name: string;
  image: string;
  price: string;
  originalPrice?: string;
  discount?: number;
  rating: number;
  reviews: number;
  link: string;
  category: string;
  description: string;
  installments?: string;
  badge?: string;
}

const allProducts: Product[] = [
  // === PROTEÍNAS ===
  {
    id: "combo-3-sabores",
    name: "Combo: 1 Proteína de Cada Sabor",
    image: `${BASE}/3%20potes%20proteina.png`,
    originalPrice: "R$ 499,90",
    price: "R$ 149,96",
    discount: 70,
    rating: 5,
    reviews: 312,
    link: "https://pv.b4you.com.br/api/product/c/gVcXEAQgJ4/zdgjceRJP2",
    category: "Proteína",
    description: "3 potes de Proteína Beauty — um de cada sabor. O combo mais completo e mais vendido!",
    installments: "3x de R$ 49,98",
    badge: "MAIS VENDIDO",
  },
  {
    id: "3-potes-chocolate",
    name: "Proteína Mousse de Chocolate - 3 Potes",
    image: `${BASE}/3%20potes%20proteina.png`,
    originalPrice: "R$ 499,90",
    price: "R$ 149,96",
    discount: 70,
    rating: 5,
    reviews: 245,
    link: "https://pv.b4you.com.br/api/product/c/u8476_MDUA/zdgjceRJP2",
    category: "Proteína",
    description: "Kit com 3 potes de Proteína Beauty sabor Mousse de Chocolate. Economia máxima!",
    installments: "3x de R$ 49,98",
  },
  {
    id: "3-potes-frutas",
    name: "Proteína Frutas Vermelhas - 3 Potes",
    image: `${BASE}/3%20potes%20proteina.png`,
    originalPrice: "R$ 499,00",
    price: "R$ 149,69",
    discount: 70,
    rating: 5,
    reviews: 198,
    link: "https://pv.b4you.com.br/api/product/c/u02H5vFAUU/zdgjceRJP2",
    category: "Proteína",
    description: "Kit com 3 potes de Proteína Beauty sabor Frutas Vermelhas. Sabor irresistível!",
    installments: "3x de R$ 49,89",
  },
  {
    id: "2-potes-mix",
    name: "Proteína Frutas Vermelhas + Mousse de Chocolate",
    image: `${BASE}/2%20potes%20choco-frutas.png`,
    originalPrice: "R$ 349,90",
    price: "R$ 104,96",
    discount: 70,
    rating: 5,
    reviews: 167,
    link: "https://pv.b4you.com.br/api/product/c/OxW_cSCxKe/zdgjceRJP2",
    category: "Proteína",
    description: "Combo com 2 sabores: Frutas Vermelhas + Mousse de Chocolate. O melhor dos dois mundos!",
    installments: "3x de R$ 34,98",
    badge: "COMBO",
  },
  {
    id: "2-potes-chocolate",
    name: "Proteína Mousse de Chocolate - 2 Potes",
    image: `${BASE}/2-potes.png`,
    originalPrice: "R$ 349,90",
    price: "R$ 104,96",
    discount: 70,
    rating: 5,
    reviews: 134,
    link: "https://pv.b4you.com.br/api/product/c/N3kkydgrZR/zdgjceRJP2",
    category: "Proteína",
    description: "2 potes de Proteína Beauty Mousse de Chocolate. Estoque para o mês inteiro!",
    installments: "3x de R$ 34,98",
  },
  {
    id: "2-potes-frutas",
    name: "Proteína Frutas Vermelhas - 2 Potes",
    image: `${BASE}/2%20potes%20choco-frutas.png`,
    originalPrice: "R$ 349,90",
    price: "R$ 104,96",
    discount: 70,
    rating: 5,
    reviews: 112,
    link: "https://pv.b4you.com.br/api/product/c/Q6CbovT5J7/zdgjceRJP2",
    category: "Proteína",
    description: "2 potes de Proteína Beauty Frutas Vermelhas. Sabor que vicia!",
    installments: "3x de R$ 34,98",
  },
  {
    id: "1-pote-chocolate",
    name: "Proteína Mousse de Chocolate",
    image: `${BASE}/Pote-chocolate.png`,
    originalPrice: "R$ 189,90",
    price: "R$ 56,96",
    discount: 70,
    rating: 5,
    reviews: 245,
    link: "https://pv.b4you.com.br/api/product/c/kEgtmTp9uR/zdgjceRJP2",
    category: "Proteína",
    description: "Proteína Beauty sabor Mousse de Chocolate. Deliciosa e nutritiva!",
    installments: "3x de R$ 18,98",
  },
  {
    id: "1-pote-frutas",
    name: "Proteína Frutas Vermelhas",
    image: `${BASE}/pote%20Frutas-Vermelhas.png`,
    originalPrice: "R$ 189,90",
    price: "R$ 56,96",
    discount: 70,
    rating: 5,
    reviews: 198,
    link: "https://pv.b4you.com.br/api/product/c/sKKQZDWahF/zdgjceRJP2",
    category: "Proteína",
    description: "Proteína Beauty sabor Frutas Vermelhas. Refrescante e poderosa!",
    installments: "3x de R$ 18,98",
  },

  // === CREATINA ===
  {
    id: "creatina-pink-3",
    name: "Creatina Big Boom Pink Lemonade - 3 Potes",
    image: "https://usebigboom.com.br/cdn/shop/files/estudio-pre-treino-uva.webp",
    originalPrice: "R$ 399,00",
    price: "R$ 139,64",
    discount: 65,
    rating: 5,
    reviews: 184,
    link: "https://b4.app/DP7bGcDH",
    category: "Creatina",
    description: "Kit com 3 potes de Creatina Pink Lemonade BigBoom. Máxima performance e sabor incrível!",
    installments: "3x de R$ 46,54",
    badge: "MAIS VENDIDO",
  },
  {
    id: "creatina-melancia-3",
    name: "Creatina Melancia Big Boom - 3 Potes",
    image: "https://usebigboom.com.br/cdn/shop/files/estudio-pre-treino-uva.webp",
    originalPrice: "R$ 397,90",
    price: "R$ 139,26",
    discount: 65,
    rating: 5,
    reviews: 156,
    link: "https://b4.app/CPCnCm7W",
    category: "Creatina",
    description: "Kit com 3 potes de Creatina Melancia BigBoom. Hidratação e força no treino!",
    installments: "3x de R$ 46,42",
  },
  {
    id: "creatina-pink-2",
    name: "Creatina Big Boom Pink Lemonade - 2 Potes",
    image: "https://usebigboom.com.br/cdn/shop/files/estudio-pre-treino-uva.webp",
    originalPrice: "R$ 299,00",
    price: "R$ 104,64",
    discount: 65,
    rating: 5,
    reviews: 97,
    link: "https://b4.app/hX5e2UmJ",
    category: "Creatina",
    description: "2 potes de Creatina Pink Lemonade BigBoom. Estoque garantido para seu treino!",
    installments: "3x de R$ 34,88",
  },
  {
    id: "creatina-melancia-2",
    name: "Creatina Melancia Big Boom - 2 Potes",
    image: "https://usebigboom.com.br/cdn/shop/files/estudio-pre-treino-uva.webp",
    originalPrice: "R$ 297,90",
    price: "R$ 104,25",
    discount: 65,
    rating: 5,
    reviews: 88,
    link: "https://b4.app/_UQJtzPx",
    category: "Creatina",
    description: "2 potes de Creatina Melancia BigBoom. Sabor refrescante para treinar mais!",
    installments: "3x de R$ 34,75",
  },
  {
    id: "creatina-mix",
    name: "Creatina Melancia + Creatina Pink Lemonade",
    image: "https://usebigboom.com.br/cdn/shop/files/estudio-pre-treino-uva.webp",
    originalPrice: "R$ 297,90",
    price: "R$ 104,25",
    discount: 65,
    rating: 5,
    reviews: 73,
    link: "https://b4.app/aOahelda",
    category: "Creatina",
    description: "Combo perfeito: um de cada sabor de Creatina BigBoom. Variedade e economia!",
    installments: "3x de R$ 34,75",
    badge: "COMBO",
  },
  {
    id: "creatina-melancia-bigcalm",
    name: "Creatina Melancia + Bigcalm Maracujá",
    image: "https://usebigboom.com.br/cdn/shop/files/estudio-pre-treino-uva.webp",
    originalPrice: "R$ 268,02",
    price: "R$ 93,80",
    discount: 65,
    rating: 5,
    reviews: 61,
    link: "https://b4.app/HZ-DDzeB",
    category: "Creatina",
    description: "Performance + descanso: Creatina Melancia com BigCalm Maracujá no mesmo kit!",
    installments: "3x de R$ 31,26",
    badge: "COMBO",
  },
  {
    id: "creatina-pink-1",
    name: "Creatina Big Boom Pink Lemonade - 1 Pote",
    image: "https://usebigboom.com.br/cdn/shop/files/estudio-pre-treino-uva.webp",
    originalPrice: "R$ 169,00",
    price: "R$ 59,14",
    discount: 65,
    rating: 5,
    reviews: 203,
    link: "https://b4.app/47vBMulu",
    category: "Creatina",
    description: "Creatina BigBoom sabor Pink Lemonade. Energia e força para seus treinos!",
    installments: "3x de R$ 19,71",
  },
  {
    id: "creatina-melancia-1",
    name: "Creatina Melancia Big Boom - 1 Pote",
    image: "https://usebigboom.com.br/cdn/shop/files/estudio-pre-treino-uva.webp",
    originalPrice: "R$ 167,90",
    price: "R$ 58,76",
    discount: 65,
    rating: 5,
    reviews: 178,
    link: "https://b4.app/s4yabULY",
    category: "Creatina",
    description: "Creatina BigBoom sabor Melancia. Refrescante e potente para cada treino!",
    installments: "3x de R$ 19,58",
  },

  // === BEM-ESTAR ===
  {
    id: "bigcalm-3",
    name: "Bigcalm Bigboom - 3 Potes",
    image: "https://usebigboom.com.br/cdn/shop/files/estudio-bigcalm.webp",
    originalPrice: "R$ 309,60",
    price: "R$ 108,35",
    discount: 65,
    rating: 5,
    reviews: 94,
    link: "https://b4.app/TRCZH9HJ",
    category: "Bem-Estar",
    description: "Kit 3 potes de BigCalm BigBoom. Sono profundo e recuperação máxima!",
    installments: "3x de R$ 36,11",
    badge: "MAIS VENDIDO",
  },
  {
    id: "bigcalm-2",
    name: "Bigcalm Bigboom - 2 Potes",
    image: "https://usebigboom.com.br/cdn/shop/files/estudio-bigcalm.webp",
    originalPrice: "R$ 219,30",
    price: "R$ 76,74",
    discount: 65,
    rating: 5,
    reviews: 67,
    link: "https://b4.app/VPC8kaRU",
    category: "Bem-Estar",
    description: "2 potes de BigCalm BigBoom. Relaxe, durma melhor e acorde renovada!",
    installments: "3x de R$ 25,58",
  },
  {
    id: "bigcalm-1",
    name: "Bigcalm Bigboom - 1 Pote",
    image: "https://usebigboom.com.br/cdn/shop/files/estudio-bigcalm.webp",
    originalPrice: "R$ 129,90",
    price: "R$ 45,46",
    discount: 65,
    rating: 5,
    reviews: 132,
    link: "https://b4.app/fe948AEm",
    category: "Bem-Estar",
    description: "BigCalm BigBoom. Fórmula natural para relaxamento e sono de qualidade!",
    installments: "3x de R$ 15,15",
  },
];

const categories = ["Todos", "Proteína", "Creatina", "Bem-Estar"];

const cardVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.4,
      delay: i * 0.06,
      ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number],
    },
  }),
};

const ProductsPage = () => {
  const [activeCategory, setActiveCategory] = useState("Todos");
  const [showFilters, setShowFilters] = useState(false);

  const filtered =
    activeCategory === "Todos"
      ? allProducts
      : allProducts.filter((p) => p.category === activeCategory);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-card/98 backdrop-blur-lg shadow-sm border-b border-border">
        <div className="container flex items-center justify-between h-14 sm:h-16 px-4">
          <a
            href="/"
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft size={18} />
            <span className="text-sm font-display font-semibold hidden sm:inline">Voltar</span>
          </a>
          <a href="/">
            <img
              src="https://usebigboom.com.br/cdn/shop/files/Logo_f488d001-8841-4383-be90-956770c8dcac.png?v=1723653254&width=150"
              alt="BigBoom Logo"
              className="h-8 sm:h-10 w-auto object-contain"
            />
          </a>
          <div className="w-16" />
        </div>
      </header>

      {/* Hero strip */}
      <div className="bg-primary text-primary-foreground text-center py-3 px-4">
        <p className="font-display font-bold text-sm sm:text-base tracking-wide">
          🔥 ATÉ 70% OFF — OFERTA POR TEMPO LIMITADO 🔥
        </p>
      </div>

      <div className="container px-4 py-8 sm:py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-8 sm:mb-10"
        >
          <h1 className="font-display font-black text-3xl sm:text-4xl md:text-5xl text-foreground mb-3">
            Todos os <span className="bigboom-text-gradient">Produtos</span>
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground max-w-lg mx-auto">
            Os suplementos mais amados do Brasil. Qualidade premium com os melhores preços.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="mb-8"
        >
          <div className="hidden sm:flex items-center justify-center gap-2 flex-wrap">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`font-display font-semibold text-xs sm:text-sm px-4 py-2 rounded-full transition-all duration-300 ${
                  activeCategory === cat
                    ? "bg-primary text-primary-foreground shadow-md"
                    : "bg-secondary text-muted-foreground hover:bg-primary/10 hover:text-primary"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="sm:hidden">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="w-full flex items-center justify-between bg-secondary rounded-lg px-4 py-3 font-display font-semibold text-sm text-foreground"
            >
              <span className="flex items-center gap-2">
                <Filter size={16} />
                {activeCategory}
              </span>
              <ChevronDown
                size={16}
                className={`transition-transform ${showFilters ? "rotate-180" : ""}`}
              />
            </button>
            <AnimatePresence>
              {showFilters && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="overflow-hidden"
                >
                  <div className="flex flex-col gap-1 mt-2">
                    {categories.map((cat) => (
                      <button
                        key={cat}
                        onClick={() => {
                          setActiveCategory(cat);
                          setShowFilters(false);
                        }}
                        className={`text-left px-4 py-2.5 rounded-lg text-sm font-display font-medium transition-colors ${
                          activeCategory === cat
                            ? "bg-primary/10 text-primary"
                            : "text-muted-foreground hover:bg-secondary"
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>

        <p className="text-xs text-muted-foreground mb-4 sm:mb-6">
          {filtered.length} produto{filtered.length !== 1 ? "s" : ""} encontrado
          {filtered.length !== 1 ? "s" : ""}
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
          <AnimatePresence mode="wait">
            {filtered.map((product, index) => (
              <motion.div
                key={product.id}
                custom={index}
                variants={cardVariants}
                initial="hidden"
                animate="visible"
                exit={{ opacity: 0, scale: 0.9 }}
                whileHover={{ y: -6, transition: { duration: 0.25 } }}
                className="group bg-card rounded-xl overflow-hidden border border-border relative flex flex-col"
                style={{ boxShadow: "var(--shadow-card)" }}
              >
                <div className="absolute top-2 left-2 sm:top-3 sm:left-3 z-10 flex flex-col gap-1">
                  {product.discount && product.discount >= 10 && (
                    <span className="bg-destructive text-destructive-foreground text-[10px] sm:text-xs font-display font-bold px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-md">
                      -{product.discount}% OFF
                    </span>
                  )}
                  {product.badge && (
                    <span className="bg-primary text-primary-foreground text-[10px] sm:text-xs font-display font-bold px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-md">
                      {product.badge}
                    </span>
                  )}
                </div>

                <div className="relative overflow-hidden bg-secondary aspect-square flex items-center justify-center p-3 sm:p-4">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-700 ease-out"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/5 transition-colors duration-300" />
                </div>

                <div className="p-3 sm:p-4 flex flex-col flex-1">
                  <h3 className="font-display font-bold text-foreground text-xs sm:text-sm mb-1.5 line-clamp-2 min-h-[2rem] sm:min-h-[2.5rem]">
                    {product.name}
                  </h3>

                  <p className="text-[10px] sm:text-xs text-muted-foreground leading-relaxed mb-2 line-clamp-2 hidden sm:block">
                    {product.description}
                  </p>

                  <div className="flex items-center gap-0.5 mb-2">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        size={10}
                        className="fill-bigboom-gold text-bigboom-gold sm:w-3 sm:h-3"
                      />
                    ))}
                    <span className="text-[10px] sm:text-xs text-muted-foreground ml-1">
                      ({product.reviews})
                    </span>
                  </div>

                  <div className="mt-auto">
                    {product.originalPrice && product.discount && product.discount >= 10 && (
                      <span className="text-[10px] sm:text-xs text-muted-foreground line-through block">
                        {product.originalPrice}
                      </span>
                    )}
                    <span
                      className={`font-display font-bold text-base sm:text-lg block ${
                        product.discount && product.discount >= 10
                          ? "text-bigboom-green"
                          : "text-foreground"
                      }`}
                    >
                      {product.price}
                    </span>
                    {product.installments && (
                      <span className="text-[9px] sm:text-[10px] text-muted-foreground">
                        ou {product.installments}
                      </span>
                    )}
                  </div>

                  <a
                    href={product.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 w-full flex items-center justify-center gap-1.5 bg-primary text-primary-foreground font-display font-bold text-[10px] sm:text-xs py-2 sm:py-2.5 rounded-lg hover:brightness-110 active:scale-95 transition-all duration-200"
                    style={{ boxShadow: "var(--shadow-cta)" }}
                  >
                    <ShoppingCart size={12} />
                    COMPRAR AGORA
                  </a>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Footer CTA */}
      <div className="bg-secondary py-10 sm:py-14">
        <div className="container px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display font-black text-xl sm:text-2xl md:text-3xl text-foreground mb-3">
              Dúvidas? Fale com a gente! 💬
            </h2>
            <p className="text-sm text-muted-foreground mb-5">
              Estamos prontos para te ajudar a escolher o melhor produto.
            </p>
            <a
              href="https://wa.me/5511980296318"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-bigboom-green text-primary-foreground font-display font-bold text-sm px-6 py-3 rounded-full hover:brightness-110 transition-all"
            >
              FALAR NO WHATSAPP
            </a>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default ProductsPage;