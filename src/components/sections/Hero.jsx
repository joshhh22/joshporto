import { motion } from "framer-motion";
import { ArrowDownRight } from "lucide-react";

export default function Hero() {
  const scrollToWork = () => {
    const el = document.getElementById("work");
    if (!el) return;

    const yOffset = -80; // tinggi navbar
    const y =
      el.getBoundingClientRect().top + window.pageYOffset + yOffset;

    window.scrollTo({
      top: y,
      behavior: "smooth",
    });
  };

  return (
    <section className="min-h-screen flex items-center">
      <div className="max-w-6xl mx-auto px-6">
        {/* NAME */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-hero font-extrabold leading-tight"
        >
          Josh<br />Rompis
        </motion.h1>

        {/* TAGLINE */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="mt-6 text-grayText max-w-xl"
        >
          Software Engineer student passionate on building beautiful, website, games, and desktop applications.
        </motion.p>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-10 flex gap-4"
        >
          {/* VIEW WORK */}
          <button
            onClick={scrollToWork}
            className="px-6 py-3 bg-white text-black flex items-center gap-2
                       hover:gap-4 transition-all"
          >
            View Work <ArrowDownRight size={18} />
          </button>

          {/* SAY HI (INSTAGRAM) */}
          <a
            href="https://instagram.com/joshrompis"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 border border-white/30 inline-flex items-center
                       hover:border-white transition"
          >
            Say Hi
          </a>
        </motion.div>
      </div>
    </section>
  );
}
