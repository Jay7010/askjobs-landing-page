import { motion } from "motion/react";
import { Quote, Star } from "lucide-react";

const testimonials = [
  {
    quote: "AskJobs.ai completely transformed my job search. Within two weeks, I had three interviews at companies I actually wanted to work for. The AI matching is incredibly accurate.",
    author: "Sarah Chen",
    title: "Senior Software Engineer",
    company: "Now at Google",
    rating: 5,
  },
  {
    quote: "As a recruiter, I was skeptical at first. But this platform cut our time-to-hire by 60%. The quality of candidates is outstanding — they're actually qualified, not just keyword matches.",
    author: "Marcus Thompson",
    title: "Head of Talent Acquisition",
    company: "Stripe",
    rating: 5,
  },
  {
    quote: "The resume optimizer alone is worth it. I made the suggested changes and got callbacks from companies that had ghosted me before. It's like having a career coach in your pocket.",
    author: "Emily Rodriguez",
    title: "Product Manager",
    company: "Now at Meta",
    rating: 5,
  },
  {
    quote: "We've tried every recruiting tool out there. AskJobs.ai is the first one that actually understands what we're looking for beyond just skills — it matches on values and potential too.",
    author: "David Kim",
    title: "VP of Engineering",
    company: "Airbnb",
    rating: 5,
  },
  {
    quote: "I switched careers from finance to tech at 35. AskJobs.ai didn't just match me with entry-level roles — it found opportunities that valued my transferable skills. Game changer.",
    author: "Jessica Liu",
    title: "Data Analyst",
    company: "Now at Netflix",
    rating: 5,
  },
  {
    quote: "The interview prep feature is incredible. It knew exactly what questions I'd be asked based on the company and role. I walked in feeling completely prepared.",
    author: "Alex Patel",
    title: "UX Designer",
    company: "Now at Apple",
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section className="py-20 bg-gradient-to-b from-gray-50/50 to-white overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-[#C02C2A]/10 to-[#730F11]/10 border border-[#C02C2A]/20 mb-6">
            <Quote className="h-4 w-4 text-[#C02C2A]" />
            <span className="text-sm font-medium text-[#A01E20]">Success Stories</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-balance">
            Loved by{" "}
            <span className="bg-gradient-to-r from-[#C02C2A] via-[#A01E20] to-[#730F11] bg-clip-text text-transparent">
              Job Seekers
            </span>{" "}
            and{" "}
            <span className="bg-gradient-to-r from-[#C02C2A] via-[#A01E20] to-[#730F11] bg-clip-text text-transparent">
              Recruiters
            </span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Join thousands of professionals who have found their perfect match with AskJobs.ai. 
            Here's what they have to say.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, i) => (
            <motion.div
              key={testimonial.author}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
              className="relative p-6 rounded-2xl bg-white border border-border/50 shadow-sm hover:shadow-lg transition-all"
            >
              {/* Quote Icon */}
              <div className="absolute -top-3 -left-3 h-8 w-8 rounded-full bg-gradient-to-br from-[#C02C2A] to-[#730F11] flex items-center justify-center">
                <Quote className="h-4 w-4 text-white" />
              </div>

              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, j) => (
                  <Star key={j} className="h-4 w-4 fill-[#C02C2A] text-[#C02C2A]" />
                ))}
              </div>

              {/* Quote */}
              <p className="text-foreground mb-6 leading-relaxed">
                "{testimonial.quote}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-full bg-gradient-to-br from-[#C02C2A] to-[#730F11] flex items-center justify-center text-white font-semibold">
                  {testimonial.author.split(" ").map(n => n[0]).join("")}
                </div>
                <div>
                  <p className="font-semibold">{testimonial.author}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                  <p className="text-xs text-[#C02C2A]">{testimonial.company}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Trust Logos */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 text-center"
        >
          <p className="text-sm text-muted-foreground mb-6">Trusted by professionals from</p>
          <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
            {["Google", "Meta", "Apple", "Amazon", "Microsoft", "Netflix"].map((company) => (
              <span key={company} className="text-xl font-bold text-gray-400">{company}</span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
