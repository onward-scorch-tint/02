import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    number: "01",
    name: "Common Ground",
    discipline: "Identity / Space",
    year: "2026",
    description: "A more considered way to work, meet and belong.",
    image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1800&q=88",
    alt: "Quiet sunlit workspace with a restrained material palette",
    className: "project-wide",
  },
  {
    number: "02",
    name: "Good Objects",
    discipline: "Digital / Commerce",
    year: "2025",
    description: "A calmer, more human approach to everyday choice.",
    image: "https://images.unsplash.com/photo-1558655146-9f40138edfeb?auto=format&fit=crop&w=1300&q=88",
    alt: "Graphic design compositions and colourful printed materials",
    className: "project-half",
  },
  {
    number: "03",
    name: "Still / Form",
    discipline: "Art direction / Culture",
    year: "2025",
    description: "An identity built around space, light and restraint.",
    image: "https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1300&q=88",
    alt: "Minimal contemporary architecture with sculptural geometry",
    className: "project-half",
  },
];

function Project({ project, index }) {
  return (
    <motion.article
      className={`project-card ${project.className}`}
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay: index === 2 ? 0.08 : 0 }}
    >
      <a href="#contact" className="project-link" aria-label={`Discuss a project like ${project.name}`}>
        <div className="project-visual">
          <img src={project.image} alt={project.alt} loading="lazy" />
          <span className="project-number">{project.number} / 03</span>
          <span className="project-action"><ArrowUpRight size={19} /></span>
        </div>
        <div className="project-meta">
          <div>
            <h3>{project.name}</h3>
            <p>{project.description}</p>
          </div>
          <div className="project-classification">
            <span>{project.discipline}</span>
            <span>{project.year}</span>
          </div>
        </div>
      </a>
    </motion.article>
  );
}

export default function WorkSection() {
  return (
    <section id="work" className="shell work-section">
      <div className="section-topline">
        <span className="eyebrow">02 / Selected work</span>
        <span className="micro-copy">A selection of ideas brought into focus</span>
      </div>
      <div className="work-heading">
        <h2>Considered<br /><span>in every detail.</span></h2>
        <p>Distinct challenges. Clear thinking. Work made to have a life beyond the launch.</p>
      </div>
      <div className="projects-grid">
        {projects.map((project, index) => <Project key={project.number} project={project} index={index} />)}
      </div>
      <div className="work-endnote"><span>Selected projects / 2025—26</span><span>More to come <ArrowUpRight size={13} /></span></div>
    </section>
  );
}
