import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const BASE = "https://raw.githubusercontent.com/lusxk4/bigboom-assets/main/img";

const reviews = [
  {
    name: "Andrine Oliveira",
    photo: `${BASE}/Andrine-Oliveira-1.webp`,
    rating: 5,
    text: "Melhor creatina que já tomei! A diferença no treino é absurda, e o sabor é delicioso. Super recomendo! 💪",
    product: "Creatina 3 em 1",
    date: "há 3 dias",
  },
  {
    name: "Daiane",
    photo: `${BASE}/Daiane-1.webp`,
    rating: 5,
    text: "O pré-treino me dá uma energia incrível! Não consigo mais treinar sem. Foco e disposição do início ao fim.",
    product: "Pré-Treino",
    date: "há 1 semana",
  },
  {
    name: "Débora",
    photo: `${BASE}/Debora-1.webp`,
    rating: 5,
    text: "A Proteína Beauty é perfeita! Além de ajudar na recuperação, minha pele e cabelo melhoraram muito. Amei! ✨",
    product: "Proteína Beauty",
    date: "há 2 semanas",
  },
  {
    name: "Kamily",
    photo: `${BASE}/Kamily-1.webp`,
    rating: 5,
    text: "BigCalm mudou minha rotina! Durmo muito melhor e acordo disposta. Produto incrível, nota 1000!",
    product: "BigCalm",
    date: "há 3 semanas",
  },
  {
    name: "Mariana Oliveira",
    photo: `${BASE}/Mariana-Oliveira-1.webp`,
    rating: 5,
    text: "Estou no segundo pote e os resultados são visíveis! Meus treinos ficaram muito mais intensos. Amo BigBoom! 🔥",
    product: "Creatina 3 em 1",
    date: "há 1 mês",
  },
  {
    name: "Thalita",
    photo: `${BASE}/Thalita-1.webp`,
    rating: 5,
    text: "Sabor de uva maravilhoso! Dá aquele boost que a gente precisa. Já indiquei pra todas as amigas!",
    product: "Pré-Treino",
    date: "há 1 mês",
  },
];

const ReviewCard = ({ review, index }: { review: typeof reviews[0]; index: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 30, scale: 0.95 }}
    whileInView={{ opacity: 1, y: 0, scale: 1 }}
    transition={{ duration: 0.5, delay: index * 0.1, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] }}
    viewport={{ once: true, margin: "-40px" }}
    whileHover={{ y: -4, transition: { duration: 0.2 } }}
    className="bg-card rounded-xl border border-border p-4 sm:p-5 relative overflow-hidden group"
    style={{ boxShadow: "var(--shadow-card)" }}
  >
    <Quote size={28} className="absolute top-3 right-3 text-primary/10 group-hover:text-primary/20 transition-colors duration-300" />

    <div className="flex items-center gap-3 mb-3">
      <motion.div
        whileHover={{ scale: 1.1 }}
        className="w-12 h-12 sm:w-14 sm:h-14 rounded-full overflow-hidden border-2 border-primary/30 flex-shrink-0"
      >
        <img
          src={review.photo}
          alt={review.name}
          className="w-full h-full object-cover"
          loading="lazy"
        />
      </motion.div>
      <div>
        <p className="font-display font-bold text-foreground text-xs sm:text-sm">{review.name}</p>
        <p className="text-[10px] sm:text-xs text-muted-foreground">{review.date}</p>
      </div>
    </div>

    <div className="flex items-center gap-0.5 mb-2">
      {Array.from({ length: review.rating }).map((_, i) => (
        <motion.div
          key={i}
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 400, delay: 0.3 + i * 0.05 }}
          viewport={{ once: true }}
        >
          <Star size={12} className="fill-bigboom-gold text-bigboom-gold sm:w-3.5 sm:h-3.5" />
        </motion.div>
      ))}
    </div>

    <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mb-3">
      {review.text}
    </p>

    <span className="inline-block text-[10px] sm:text-xs font-display font-semibold text-primary bg-primary/10 px-2 py-0.5 rounded-full">
      {review.product}
    </span>
  </motion.div>
);

const ReviewsSection = () => {
  return (
    <section id="avaliacoes" className="py-12 sm:py-16 md:py-24 bg-secondary overflow-hidden">
      <div className="container px-4">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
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
            ⭐
          </motion.span>
          <h2 className="font-display font-black text-2xl sm:text-3xl md:text-4xl text-foreground mb-2">
            O que nossas <span className="bigboom-text-gradient">clientes</span> dizem
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground">
            +800 avaliações 5 estrelas 💖
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 md:gap-6">
          {reviews.map((review, index) => (
            <ReviewCard key={review.name} review={review} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ReviewsSection;
