import { motion } from "framer-motion";
import skills from "../../data/skills";

export default function SkillsSection() {
  if (!Array.isArray(skills)) return null;

  return (
    <section className="py-32 bg-black/30">
      <div className="max-w-6xl mx-auto px-6">
        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mb-16"
        >
          <h2 className="text-4xl font-bold mb-4">Skills</h2>
          <p className="text-grayText max-w-xl">
            Technologies and tools I use to build modern, performant interfaces.
          </p>
        </motion.div>

        {/* SKILLS */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={{
            show: {
              transition: { staggerChildren: 0.08 },
            },
          }}
          className="flex flex-wrap gap-3"
        >
          {skills.map((skill, i) => (
            <motion.span
              key={i}
              variants={{
                hidden: { opacity: 0, y: 20 },
                show: { opacity: 1, y: 0 },
              }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="px-4 py-2 border border-white/20 text-sm text-grayText
                         hover:border-white hover:text-white transition"
            >
              {skill}
            </motion.span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
