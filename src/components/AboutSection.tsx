import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const AboutSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const textY = useTransform(scrollYProgress, [0, 1], [20, -20]);

  return (
    <section ref={sectionRef} id="sobre" className="py-12 sm:py-16 md:py-24 bg-background overflow-hidden">
      <div className="container px-4">
        <div className="grid md:grid-cols-2 gap-8 sm:gap-12 items-center">
          {/* Text side */}
          <motion.div style={{ y: textY }}>
            <motion.span
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="inline-block bg-primary/10 text-primary font-display font-bold text-[10px] sm:text-xs px-3 py-1 rounded-full mb-4"
            >
              ✨ CONHEÇA A BIGBOOM
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
              className="font-display font-black text-2xl sm:text-3xl md:text-4xl text-foreground mb-4 sm:mb-6 leading-tight"
            >
              A Primeira Creatina{" "}
              <span className="bigboom-text-gradient">3 em 1</span> do Brasil!
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
              className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-4 sm:mb-6"
            >
              Descubra o segredo para alcançar um shape explosivo e uma beleza radiante com BigBoom —{" "}
              <strong className="text-foreground">a primeira creatina 3 em 1 do mercado!</strong>
            </motion.p>

            <motion.h3
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              viewport={{ once: true }}
              className="font-display font-bold text-lg sm:text-xl text-foreground mb-3 sm:mb-4"
            >
              A mais amada entre as mulheres 💖
            </motion.h3>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.35 }}
              viewport={{ once: true }}
              className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-4 sm:mb-6"
            >
              Nascemos com uma missão clara: mudar para melhor o mercado de suplementos para mulheres
              e oferecer algo realmente diferente, desmistificando a suplementação e mostrando que ela
              pode ser acessível a todos.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              viewport={{ once: true }}
              className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-6 sm:mb-8"
            >
              Em 2023, começamos com a Creatina 3 em 1, a primeira do mercado com colágeno e BCAA, e
              continuamos inovando com produtos que trazem qualidade e resultados para a sua vida.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.45 }}
              viewport={{ once: true }}
            >
              <motion.a
                href="https://usebigboom.com.br/pages/a-bigboom"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-block bg-primary text-primary-foreground font-display font-bold text-xs sm:text-sm px-6 sm:px-8 py-3 rounded-full hover:brightness-110 transition-all duration-300"
                style={{ boxShadow: "var(--shadow-cta)" }}
              >
                SAIBA MAIS
              </motion.a>
            </motion.div>
          </motion.div>

          {/* Image side */}
          <motion.div style={{ y: imageY }} className="relative order-first md:order-last">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              viewport={{ once: true }}
              className="rounded-2xl overflow-hidden shadow-xl"
            >
              <motion.img
                src="/images/creatina.webp"
                alt="Creatina 3 em 1 BigBoom - Shape Explosivo"
                className="w-full h-auto object-cover"
                loading="lazy"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.6 }}
              />
            </motion.div>

            {/* Floating decorative elements */}
            <motion.div
              animate={{ y: [-8, 8, -8], rotate: [0, 5, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-3 -left-3 sm:-bottom-4 sm:-left-4 w-16 h-16 sm:w-24 sm:h-24 bg-primary/15 rounded-full blur-xl"
            />
            <motion.div
              animate={{ y: [8, -8, 8], rotate: [0, -5, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-3 -right-3 sm:-top-4 sm:-right-4 w-20 h-20 sm:w-32 sm:h-32 bg-primary/10 rounded-full blur-xl"
            />

            {/* Stats badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0, x: 20 }}
              whileInView={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ type: "spring", stiffness: 200, delay: 0.6 }}
              viewport={{ once: true }}
              className="absolute -bottom-3 -right-2 sm:bottom-4 sm:right-4 bg-card border border-border rounded-xl px-3 sm:px-4 py-2 sm:py-3 shadow-lg"
            >
              <p className="font-display font-black text-lg sm:text-2xl bigboom-text-gradient">732+</p>
              <p className="text-[10px] sm:text-xs text-muted-foreground font-medium">Avaliações ⭐</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
