import { motion } from "motion/react";
import { Target, Brain, TrendingUp, Shield, MessageSquare, Zap } from "lucide-react";

const features = [
  {
    icon: Target,
    title: "Precision Job Matching",
    description: "Our AI analyzes your skills, experience, and career goals to surface opportunities you'd actually want — not just keyword matches.",
  },
  {
    icon: Brain,
    title: "AI Career Coach",
    description: "Get personalized advice on skills to develop, certifications to pursue, and strategic moves to advance your career.",
  },
  {
    icon: TrendingUp,
    title: "Salary Insights",
    description: "Know your worth with real-time market data. See salary ranges, negotiation tips, and compensation trends for your target roles.",
  },
  {
    icon: Shield,
    title: "Privacy First",
    description: "You control who sees your profile. Browse jobs anonymously or make yourself visible only to verified recruiters.",
  },
  {
    icon: MessageSquare,
    title: "Interview Preparation",
    description: "Practice with AI-powered mock interviews tailored to specific companies and roles. Get feedback on answers and body language.",
  },
  {
    icon: Zap,
    title: "One-Click Apply",
    description: "Apply to multiple jobs instantly with your optimized profile. Track applications and get real-time status updates.",
  },
];

export default function JobSeekerFeatures() {
  return (
    <section id="for-job-seekers" className="py-20 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-[#C02C2A]/10 to-[#730F11]/10 border border-[#C02C2A]/20 mb-6">
            <Target className="h-4 w-4 text-[#C02C2A]" />
            <span className="text-sm font-medium text-[#A01E20]">For Job Seekers</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-balance">
            Your Career Journey,{" "}
            <span className="bg-gradient-to-r from-[#C02C2A] via-[#A01E20] to-[#730F11] bg-clip-text text-transparent">
              Supercharged by AI
            </span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Stop scrolling through irrelevant job postings. AskJobs.ai learns what makes you unique 
            and connects you with opportunities that truly match your potential.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
              className="group relative p-8 rounded-2xl bg-white border border-border/50 shadow-sm hover:shadow-xl hover:border-[#C02C2A]/30 transition-all duration-300"
            >
              <div className="h-14 w-14 rounded-xl bg-gradient-to-br from-[#C02C2A]/10 to-[#730F11]/10 flex items-center justify-center mb-6 group-hover:from-[#C02C2A] group-hover:to-[#730F11] transition-all duration-300">
                <feature.icon className="h-7 w-7 text-[#C02C2A] group-hover:text-white transition-colors duration-300" />
              </div>
              <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
              
              {/* Hover gradient overlay */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#C02C2A]/0 to-[#730F11]/0 group-hover:from-[#C02C2A]/5 group-hover:to-[#730F11]/5 transition-all duration-300 pointer-events-none" />
            </motion.div>
          ))}
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 grid sm:grid-cols-3 gap-8 p-8 rounded-2xl bg-gradient-to-r from-[#C02C2A] via-[#A01E20] to-[#730F11] text-white"
        >
          {[
            { value: "89%", label: "of users find relevant jobs within 2 weeks" },
            { value: "3.2x", label: "more interview callbacks than traditional applications" },
            { value: "45%", label: "average salary increase for career changers" },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.5 + i * 0.1 }}
              className="text-center"
            >
              <p className="text-4xl sm:text-5xl font-bold">{stat.value}</p>
              <p className="mt-2 text-white/80 text-sm">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
