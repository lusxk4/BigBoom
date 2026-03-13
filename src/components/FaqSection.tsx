import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { motion } from "framer-motion";

const faqs = [
  {
    question: "Qual a diferença entre a Creatina 3 em 1 e outros suplementos de creatina?",
    answer:
      "A Creatina 3 em 1 da BigBoom combina Creatina Monohidratada, BCAA e Colágeno em um único produto, oferecendo mais benefícios em uma só dose. É a primeira do mercado com essa formulação inovadora, trazendo mais força, recuperação e suporte para seus músculos e articulações.",
  },
  {
    question: "Qual a melhor forma de consumir o Pré-Treino para obter melhores resultados?",
    answer:
      "Para melhores resultados, consuma o Pré-Treino cerca de 20 a 30 minutos antes do treino. Misture uma dose com água e aproveite o aumento de energia e foco para um treino mais intenso e eficiente!",
  },
  {
    question: "Os produtos da BigBoom são veganos?",
    answer:
      "Atualmente, nossos produtos não são veganos, mas são feitos com ingredientes de alta qualidade e sem adição de açúcares e glúten.",
  },
  {
    question: "Tem glúten ou lactose nos suplementos?",
    answer:
      "Não! Todos os nossos produtos são livres de glúten e lactose, para você aproveitar sem preocupações.",
  },
  {
    question: "Qual é a garantia de satisfação dos produtos?",
    answer:
      "Garantimos a sua satisfação! Se você não ficar satisfeita com nossos produtos, oferecemos uma política de devolução fácil e sem complicações. Entre em contato com a gente para mais detalhes!",
  },
];

const faqItemVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: { duration: 0.4, delay: i * 0.1, ease: "easeOut" as const },
  }),
};

const FaqSection = () => {
  return (
    <section id="faq" className="py-12 sm:py-16 md:py-24 bg-secondary overflow-hidden">
      <div className="container px-4 max-w-3xl">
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
            💬
          </motion.span>
          <h2 className="font-display font-black text-2xl sm:text-3xl md:text-4xl text-foreground mb-2">
            Dúvidas
          </h2>
          <p className="text-sm sm:text-lg text-muted-foreground font-semibold">A gente te ajuda!</p>
        </motion.div>

        <Accordion type="single" collapsible className="space-y-2 sm:space-y-3">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              custom={index}
              variants={faqItemVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-30px" }}
            >
              <AccordionItem
                value={`item-${index}`}
                className="bg-card rounded-xl border border-border px-4 sm:px-6 shadow-sm hover:shadow-md transition-shadow duration-300"
              >
                <AccordionTrigger className="font-display font-semibold text-xs sm:text-sm md:text-base text-foreground text-left py-4 sm:py-5 hover:no-underline hover:text-primary transition-colors">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-xs sm:text-sm text-muted-foreground leading-relaxed pb-4 sm:pb-5">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            </motion.div>
          ))}
        </Accordion>
      </div>
    </section>
  );
};

export default FaqSection;
