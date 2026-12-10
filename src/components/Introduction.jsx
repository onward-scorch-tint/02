import { motion } from "framer-motion";

export default function Introduction() {
  return (
    <section id="approach" className="intro-section">
      <div className="shell intro-grid">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="intro-label"
        >
          <span className="eyebrow">01 / The approach</span>
          <span className="intro-vertical">Independent thinking · Intentional making</span>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, delay: 0.08 }}
        >
          <h2 className="intro-statement">
            The best work starts with <span>a better question.</span>
          </h2>
          <div className="intro-bottom">
            <p>
              We work at the intersection of design, technology and culture. First we find what matters. Then we give it a form that feels clear, useful and distinct.
            </p>
            <div className="intro-note"><span>01</span><span>Listen closely.<br />Make deliberately.</span></div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
