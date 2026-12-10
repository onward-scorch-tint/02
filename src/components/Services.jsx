import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const services = [
  { number: "01", title: "Strategy & direction", detail: "Positioning, research, product thinking" },
  { number: "02", title: "Brand identity", detail: "Visual systems, voice, art direction" },
  { number: "03", title: "Digital experiences", detail: "Websites, interfaces, prototypes" },
  { number: "04", title: "Build & evolve", detail: "Front-end craft, iteration, support" },
];

export default function Services() {
  return (
    <section id="services" className="page-wrap grid gap-12 py-24 sm:py-28 lg:grid-cols-[.7fr_1.3fr] lg:gap-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="eyebrow">03 / What we do</div>
        <h2 className="mt-5 max-w-[400px] text-[42px] font-medium leading-[.98] tracking-tighter2 sm:text-[52px]">
          From first thought to final pixel.
        </h2>
        <p className="mt-5 max-w-[260px] text-xs leading-6 text-muted">
          One connected process, shaped around the problem — not a preset package.
        </p>
      </motion.div>

      <div className="border-t border-line">
        {services.map((service, index) => (
          <motion.a
            href="#contact"
            key={service.number}
            initial={{ opacity: 0, x: 15 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.45, delay: index * 0.06 }}
            className="service-row group"
          >
            <span className="font-mono text-[10px] text-muted">{service.number}</span>
            <h3>{service.title}</h3>
            <p>{service.detail}</p>
            <ArrowUpRight size={18} strokeWidth={1.5} className="text-ink/55 transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-clay" />
          </motion.a>
        ))}
      </div>
    </section>
  );
}
