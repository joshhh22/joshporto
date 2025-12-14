import { motion } from "framer-motion";
import josh from "../../assets/about.jpg";

export default function AboutSection() {
  return (
    <section id="about" className="py-32">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <img
            src= {josh}
            alt="Profile"
            className="w-full aspect-square object-cover grayscale hover:grayscale-0 transition"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <h2 className="text-4xl font-bold mb-6">About Me</h2>
          <p className="text-grayText leading-relaxed">
          I’m a student who loves coding and gaming, with a growing interest in software and game development. In my free time, I enjoy playing music and basketball, as they help me stay motivated and disciplined both academically and creatively.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
