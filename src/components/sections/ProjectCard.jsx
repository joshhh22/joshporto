import { motion } from "framer-motion";
import { Github, Instagram } from "lucide-react";

export default function ProjectCard({ project }) {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
      className="group relative overflow-hidden bg-gray-900"
    >
      {/* IMAGE */}
      <img
        src={project.image}
        alt={project.title}
        loading="lazy"
        className="w-full h-64 object-cover transition-transform duration-500
                   group-hover:scale-105"
      />

      {/* OVERLAY */}
      <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity">
        <div className="absolute bottom-0 p-6 w-full">
          <h3 className="text-xl font-semibold mb-2">
            {project.title}
          </h3>

          {project.description && (
            <p className="text-sm text-grayText mb-4 max-w-sm">
              {project.description}
            </p>
          )}

          {/* TECH STACK */}
          <div className="flex flex-wrap gap-2 mb-4">
            {project.tech?.map((tech) => (
              <span
                key={tech}
                className="text-xs px-2 py-1 border border-white/20 text-grayText"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* ICON LINKS */}
          <div className="flex gap-4">
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-grayText
                           hover:text-white transition"
              >
                <Instagram size={18} />
                <span>Instagram</span>
              </a>
            )}

            {project.source && (
              <a
                href={project.source}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-grayText
                           hover:text-white transition"
              >
                <Github size={18} />
                <span>GitHub</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
