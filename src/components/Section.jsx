import { motion, useReducedMotion } from 'framer-motion';

export default function Section({ id, eyebrow, title, children }) {
  const reduced = useReducedMotion();
  return (
    <section id={id} className="section">
      <motion.div
        initial={reduced ? false : { opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.05 }}
        transition={{ duration: reduced ? 0 : 0.45 }}
      >
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
        {children}
      </motion.div>
    </section>
  );
}
