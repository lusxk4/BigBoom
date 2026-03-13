import { motion } from "framer-motion";

const HeroBanner = () => {
  return (
    <section className="relative w-full overflow-hidden">
      <motion.div
        initial={{ scale: 1.05, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <a href="#produtos" className="block">
          <img
            src="/images/hero-banner.png"
            alt="BigBoom - Comprou, Ganhou Presente - Shape Explosivo com Creatina 3 em 1"
            className="w-full h-auto object-cover"
            loading="eager"
          />
        </a>
      </motion.div>

      {/* Animated scroll indicator on mobile */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-4 left-1/2 -translate-x-1/2 md:hidden"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-6 h-10 border-2 border-primary-foreground/50 rounded-full flex justify-center pt-2"
        >
          <motion.div className="w-1.5 h-1.5 bg-primary-foreground/70 rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroBanner;
