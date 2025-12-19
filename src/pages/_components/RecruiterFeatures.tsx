import { motion } from "motion/react";
import { Users, Clock, Filter, BarChart3, Globe, Workflow } from "lucide-react";

const features = [
  {
    icon: Filter,
    title: "AI-Powered Screening",
    description: "Automatically screen hundreds of applications in minutes. Our AI evaluates candidates on skills, experience, and cultural fit — not just keywords.",
  },
  {
    icon: Clock,
    title: "70% Faster Hiring",
    description: "Reduce time-to-hire dramatically with smart automation. From sourcing to scheduling, we handle the busywork so you can focus on conversations.",
  },
  {
    icon: Users,
    title: "Diverse Talent Pipeline",
    description: "Access a broader, more diverse candidate pool. Our AI removes bias from initial screening to help you build inclusive teams.",
  },
  {
    icon: BarChart3,
    title: "Predictive Analytics",
    description: "Make data-driven hiring decisions with insights on candidate success probability, retention likelihood, and performance potential.",
  },
  {
    icon: Globe,
    title: "Global Talent Access",
    description: "Source candidates from anywhere in the world. Support for 40+ languages and automatic timezone coordination.",
  },
  {
    icon: Workflow,
    title: "Seamless ATS Integration",
    description: "Works with your existing tools. One-click integration with Greenhouse, Lever, Workday, and 50+ other platforms.",
  },
];

export default function RecruiterFeatures() {
  return (
    <section id="for-recruiters" className="py-20 bg-gradient-to-b from-gray-50/50 to-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-[#C02C2A]/10 to-[#730F11]/10 border border-[#C02C2A]/20 mb-6">
            <Users className="h-4 w-4 text-[#C02C2A]" />
            <span className="text-sm font-medium text-[#A01E20]">For Recruiters</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-balance">
            Hire Smarter,{" "}
            <span className="bg-gradient-to-r from-[#C02C2A] via-[#A01E20] to-[#730F11] bg-clip-text text-transparent">
              Not Harder
            </span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Stop drowning in resumes. AskJobs.ai brings you pre-qualified candidates who match 
            your exact requirements, so you can fill roles faster with better hires.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Features List */}
          <div className="space-y-6">
            {features.slice(0, 3).map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                whileHover={{ x: 5, transition: { duration: 0.2 } }}
                className="flex gap-5 p-6 rounded-2xl bg-white border border-border/50 shadow-sm hover:shadow-md transition-all"
              >
                <div className="h-12 w-12 shrink-0 rounded-xl bg-gradient-to-br from-[#C02C2A] to-[#730F11] flex items-center justify-center">
                  <feature.icon className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground text-sm">{feature.description}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Animated Dashboard Preview */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="bg-white rounded-2xl shadow-2xl border border-border/50 overflow-hidden">
              {/* Header */}
              <div className="p-4 border-b border-border/50 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full bg-red-400" />
                  <div className="h-3 w-3 rounded-full bg-yellow-400" />
                  <div className="h-3 w-3 rounded-full bg-green-400" />
                </div>
                <span className="text-sm text-muted-foreground">Candidate Pipeline</span>
              </div>

              {/* Content */}
              <div className="p-6 space-y-4">
                {[
                  { name: "Sarah Chen", role: "Senior Developer", match: 96, status: "Interview" },
                  { name: "Marcus Johnson", role: "Product Manager", match: 92, status: "Review" },
                  { name: "Emily Rodriguez", role: "UX Designer", match: 89, status: "New" },
                ].map((candidate, i) => (
                  <motion.div
                    key={candidate.name}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.4 + i * 0.1 }}
                    className="flex items-center justify-between p-4 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-full bg-gradient-to-br from-[#C02C2A] to-[#730F11] flex items-center justify-center text-white font-semibold text-sm">
                        {candidate.name.split(" ").map(n => n[0]).join("")}
                      </div>
                      <div>
                        <p className="font-medium text-sm">{candidate.name}</p>
                        <p className="text-xs text-muted-foreground">{candidate.role}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p className="text-lg font-bold text-[#C02C2A]">{candidate.match}%</p>
                        <p className="text-xs text-muted-foreground">Match</p>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        candidate.status === "Interview" 
                          ? "bg-green-100 text-green-700"
                          : candidate.status === "Review"
                            ? "bg-yellow-100 text-yellow-700"
                            : "bg-blue-100 text-blue-700"
                      }`}>
                        {candidate.status}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Floating Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.8 }}
              className="absolute -bottom-4 -right-4 px-4 py-2 rounded-xl bg-gradient-to-r from-[#C02C2A] to-[#730F11] text-white shadow-lg"
            >
              <p className="text-sm font-medium">23 new candidates today</p>
            </motion.div>
          </motion.div>
        </div>

        {/* More Features */}
        <div className="mt-16 grid md:grid-cols-3 gap-6">
          {features.slice(3).map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
              className="p-6 rounded-2xl bg-white border border-border/50 shadow-sm hover:shadow-lg transition-all"
            >
              <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-[#C02C2A]/10 to-[#730F11]/10 flex items-center justify-center mb-4">
                <feature.icon className="h-6 w-6 text-[#C02C2A]" />
              </div>
              <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
              <p className="text-muted-foreground text-sm">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
