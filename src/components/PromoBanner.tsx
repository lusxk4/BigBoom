import { motion } from "framer-motion";

const BASE = "https://raw.githubusercontent.com/lusxk4/bigboom-assets/main/img";

const PromoBanner = () => {
  return (
    <section className="relative w-full overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        {/* Desktop */}
        <a href="/produtos" className="hidden md:block">
          <img
            src={`${BASE}/hero-desktop.jpg`}
            alt="BigBoom - Proteína Beauty com até 70% OFF"
            className="w-full h-auto object-cover"
            loading="lazy"
          />
        </a>
        {/* Mobile */}
        <a href="/produtos" className="block md:hidden">
          <img
            src={`${BASE}/hero-mobile.jpg`}
            alt="BigBoom - Proteína Beauty com até 70% OFF"
            className="w-full h-auto object-cover"
            loading="lazy"
          />
        </a>
      </motion.div>

      {/* Overlay CTA */}
      <div className="absolute inset-0 flex items-end justify-center pb-6 sm:pb-10">
        <motion.a
          href="/produtos"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          viewport={{ once: true }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-primary text-primary-foreground font-display font-bold text-xs sm:text-sm px-6 sm:px-8 py-2.5 sm:py-3 rounded-full hover:brightness-110 transition-all duration-300"
          style={{ boxShadow: "var(--shadow-cta)" }}
        >
          VER TODOS OS PRODUTOS →
        </motion.a>
      </div>
    </section>
  );
};

export default PromoBanner;
