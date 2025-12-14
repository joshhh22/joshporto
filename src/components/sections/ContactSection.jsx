import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";
import { Github, Instagram, Mail } from "lucide-react";
import { contactSchema } from "../../schema/contactSchema";

export default function ContactSection() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data) => {
    try {
      const res = await fetch("https://formspree.io/f/mnnerjoe", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: data.name,
          email: data.email,
          message: data.message,
        }),
      });

      if (!res.ok) throw new Error("Failed");

      toast.success("Message sent successfully!");
      reset();
    } catch (error) {
      toast.error("Something went wrong. Please try again.");
    }
  };

  return (
    <section id="contact" className="py-32">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16">
        {/* LEFT */}
        <div>
          <h2 className="text-4xl font-bold mb-4">Let’s Talk</h2>
          <p className="text-grayText mb-8 max-w-md">
            Have a project in mind or just want to say hi?
            Feel free to reach out.
          </p>

          {/* SOCIAL */}
          <div className="flex gap-4">
            <a
              href="https://github.com/joshhh22"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github />
            </a>
            <a
              href="https://instagram.com/joshrompis"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Instagram />
            </a>
            <a href="mailto:joshuarompisb@gmail.com">
              <Mail />
            </a>
          </div>
        </div>

        {/* FORM */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div>
            <input
              {...register("name")}
              placeholder="Your name"
              className="w-full bg-transparent border border-white/20 px-4 py-3"
            />
            {errors.name && (
              <p className="text-sm text-red-400">
                {errors.name.message}
              </p>
            )}
          </div>

          <div>
            <input
              {...register("email")}
              placeholder="Your email"
              className="w-full bg-transparent border border-white/20 px-4 py-3"
            />
            {errors.email && (
              <p className="text-sm text-red-400">
                {errors.email.message}
              </p>
            )}
          </div>

          <div>
            <textarea
              {...register("message")}
              placeholder="Your message"
              rows="5"
              className="w-full bg-transparent border border-white/20 px-4 py-3"
            />
            {errors.message && (
              <p className="text-sm text-red-400">
                {errors.message.message}
              </p>
            )}
          </div>

          <button
            disabled={isSubmitting}
            className="px-6 py-3 bg-white text-black disabled:opacity-50"
          >
            {isSubmitting ? "Sending..." : "Send Message"}
          </button>
        </form>
      </div>
    </section>
  );
}
