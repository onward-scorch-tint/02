import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const capabilities = [
  { n: "01", title: "Brand strategy", detail: "Positioning, naming, research and direction" },
  { n: "02", title: "Identity systems", detail: "Visual language, typography and art direction" },
  { n: "03", title: "Digital experiences", detail: "Websites, interfaces and product thinking" },
  { n: "04", title: "Creative development", detail: "Prototyping, front-end and digital craft" },
];

export default function Capabilities() {
  return (
    <section id="capabilities" className="capabilities-section">
      <div className="shell capabilities-grid">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
        >
          <span className="eyebrow">03 / Capabilities</span>
          <h2>Small by choice.<br /><span>Broad by nature.</span></h2>
          <p className="capabilities-intro">
            A focused practice, bringing the right mix of thinking and making to each project.
          </p>
        </motion.div>
        <div className="capability-list">
          {capabilities.map((item, index) => (
            <motion.a
              href="#contact"
              key={item.n}
              className="capability-row"
              initial={{ opacity: 0, x: 14 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.45, delay: index * 0.05 }}
            >
              <span className="capability-number">{item.n}</span>
              <div><h3>{item.title}</h3><p>{item.detail}</p></div>
              <ArrowUpRight size={18} />
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
