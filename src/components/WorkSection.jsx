import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    number: "01 / 04",
    name: "Common Ground",
    description: "A more considered space to work and meet.",
    category: "Brand world · 2026",
    image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=88",
    alt: "Sunlit contemporary creative workspace",
    tone: "bg-[#d9dfd1]",
  },
  {
    number: "02 / 04",
    name: "Good Objects",
    description: "Making mindful shopping feel effortless.",
    category: "Digital product · 2025",
    image: "https://images.unsplash.com/photo-1558655146-9f40138edfeb?auto=format&fit=crop&w=1400&q=88",
    alt: "Colourful graphic design and printed visual identity",
    tone: "bg-[#e7d4c7]",
  },
  {
    number: "03 / 04",
    name: "Still / Form",
    description: "A quieter identity for modern spaces.",
    category: "Art direction · 2025",
    image: "https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1400&q=88",
    alt: "Sculptural contemporary architecture",
    tone: "bg-[#d5d8d1]",
  },
  {
    number: "04 / 04",
    name: "Future Folk",
    description: "Turning emerging technology into useful tools.",
    category: "Experience design · 2025",
    image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1400&q=88",
    alt: "Colourful retro-futuristic digital technology",
    tone: "bg-[#d9d4ca]",
  },
];

function ProjectCard({ project, index }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.65, delay: index % 2 ? 0.12 : 0 }}
      className={index % 2 ? "project-card project-card-offset" : "project-card"}
    >
      <a href="#contact" className="group block" aria-label={`Discuss a project like ${project.name}`}>
        <div className={`project-image ${project.tone}`}>
          <img src={project.image} alt={project.alt} loading="lazy" />
          <span className="project-tag">{project.category}</span>
          <span className="project-open"><ArrowUpRight size={20} /></span>
        </div>
        <div className="flex items-start justify-between gap-4 pt-4">
          <div>
            <h3 className="text-[22px] font-medium tracking-[-.055em] transition-colors group-hover:text-clay sm:text-[25px]">{project.name}</h3>
            <p className="mt-1 text-xs text-muted">{project.description}</p>
          </div>
          <span className="pt-1 font-mono text-[10px] text-muted">{project.number}</span>
        </div>
      </a>
    </motion.article>
  );
}

export default function WorkSection() {
  return (
    <section id="work" className="page-wrap pb-24 pt-10 sm:pb-32">
      <div className="section-heading">
        <div>
          <div className="eyebrow">01 / Selected work</div>
          <h2 className="section-title mt-4">Made to make<br /><em>a difference.</em></h2>
        </div>
        <p className="max-w-[230px] text-xs leading-6 text-muted">
          A few explorations in making complex things feel simple, useful and unmistakably themselves.
        </p>
      </div>
      <div className="grid gap-x-6 gap-y-12 pt-8 md:grid-cols-2 md:gap-y-16">
        {projects.map((project, index) => <ProjectCard key={project.name} project={project} index={index} />)}
      </div>
    </section>
  );
}
