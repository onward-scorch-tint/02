import { motion } from "framer-motion";

export default function Manifesto() {
  return (
    <section id="about" className="manifesto-section">
      <div className="page-wrap py-20 sm:py-28">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="grid gap-10 lg:grid-cols-[.55fr_1.45fr] lg:gap-20"
        >
          <div className="eyebrow text-paper/55">02 / Our point of view</div>
          <div>
            <h2 className="manifesto-title">
              Good design isn't decoration. It's the difference between being <em>seen</em> and being understood.
            </h2>
            <div className="mt-14 flex flex-col justify-between gap-6 border-t border-white/20 pt-5 sm:flex-row sm:items-end">
              <p className="max-w-[330px] text-xs leading-6 text-paper/65">
                We start with the why, get curious about the people, then make every decision earn its place. Less noise. More meaning.
              </p>
              <span className="micro-label text-paper/55">Curiosity first. Craft always.</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
