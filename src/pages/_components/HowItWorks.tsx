import { motion } from "motion/react";
import { Upload, Cpu, Sparkles, Rocket } from "lucide-react";

const steps = [
  {
    icon: Upload,
    title: "Upload Your Profile",
    description: "Simply upload your resume or import from LinkedIn. Our AI extracts your skills, experience, and career trajectory in seconds.",
    color: "from-blue-500 to-blue-600",
  },
  {
    icon: Cpu,
    title: "AI Analysis",
    description: "Our advanced AI goes beyond keywords to understand your true potential, soft skills, and career aspirations through natural language processing.",
    color: "from-purple-500 to-purple-600",
  },
  {
    icon: Sparkles,
    title: "Smart Matching",
    description: "Get matched with opportunities based on fit, growth potential, and culture alignment — not just keyword overlap.",
    color: "from-[#C02C2A] to-[#730F11]",
  },
  {
    icon: Rocket,
    title: "Land Your Dream Role",
    description: "Apply with confidence using AI-optimized applications. Track progress and get feedback to continuously improve.",
    color: "from-green-500 to-green-600",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 bg-white overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-[#C02C2A]/10 to-[#730F11]/10 border border-[#C02C2A]/20 mb-6">
            <Sparkles className="h-4 w-4 text-[#C02C2A]" />
            <span className="text-sm font-medium text-[#A01E20]">How It Works</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-balance">
            From Resume to{" "}
            <span className="bg-gradient-to-r from-[#C02C2A] via-[#A01E20] to-[#730F11] bg-clip-text text-transparent">
              Dream Job
            </span>{" "}
            in 4 Steps
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Our AI-powered platform simplifies every step of your job search. Here's how 
            we help you find the perfect opportunity.
          </p>
        </motion.div>

        <div className="relative">
          {/* Connection Line */}
          <div className="absolute top-24 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-border to-transparent hidden lg:block" />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-4">
            {steps.map((step, i) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className="relative text-center"
              >
                {/* Step Number */}
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.15 + 0.2, type: "spring" }}
                  className="relative mx-auto mb-6"
                >
                  <div className={`h-20 w-20 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center shadow-lg`}>
                    <step.icon className="h-10 w-10 text-white" />
                  </div>
                  <div className="absolute -top-2 -right-2 h-8 w-8 rounded-full bg-white shadow-md flex items-center justify-center">
                    <span className="text-sm font-bold text-[#C02C2A]">{i + 1}</span>
                  </div>
                </motion.div>

                <h3 className="text-lg font-semibold mb-3">{step.title}</h3>
                <p className="text-muted-foreground text-sm">{step.description}</p>

                {/* Arrow for desktop */}
                {i < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-24 -right-2 transform translate-x-1/2">
                    <motion.svg
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: i * 0.15 + 0.3 }}
                      className="h-6 w-6 text-[#C02C2A]"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </motion.svg>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>

        {/* AI Technology Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-20 p-8 lg:p-12 rounded-3xl bg-gradient-to-br from-gray-50 to-gray-100/50 border border-border/50"
        >
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl sm:text-3xl font-bold mb-4">
                Powered by Advanced AI Technology
              </h3>
              <p className="text-muted-foreground mb-6">
                AskJobs.ai uses state-of-the-art natural language processing and machine 
                learning to understand candidates holistically — evaluating not just 
                skills and experience, but potential, adaptability, and cultural fit.
              </p>
              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  "Natural Language Understanding",
                  "Predictive Career Modeling",
                  "Bias-Free Evaluation",
                  "Continuous Learning",
                ].map((tech) => (
                  <div key={tech} className="flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full bg-[#C02C2A]" />
                    <span className="text-sm font-medium">{tech}</span>
                  </div>
                ))}
              </div>
            </div>
            
            {/* AI Visualization */}
            <div className="relative h-64 lg:h-80">
              <motion.div
                animate={{ 
                  scale: [1, 1.1, 1],
                  opacity: [0.3, 0.5, 0.3],
                }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute inset-0 m-auto h-40 w-40 rounded-full bg-gradient-to-br from-[#C02C2A]/20 to-[#730F11]/20"
              />
              <motion.div
                animate={{ 
                  scale: [1, 1.2, 1],
                  opacity: [0.2, 0.4, 0.2],
                }}
                transition={{ duration: 4, repeat: Infinity, delay: 0.5 }}
                className="absolute inset-0 m-auto h-56 w-56 rounded-full bg-gradient-to-br from-[#C02C2A]/10 to-[#730F11]/10"
              />
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 m-auto h-64 w-64"
              >
                {[0, 60, 120, 180, 240, 300].map((angle, i) => (
                  <motion.div
                    key={angle}
                    className="absolute h-4 w-4 rounded-full bg-gradient-to-br from-[#C02C2A] to-[#730F11]"
                    style={{
                      top: `calc(50% - 8px + ${Math.sin(angle * Math.PI / 180) * 100}px)`,
                      left: `calc(50% - 8px + ${Math.cos(angle * Math.PI / 180) * 100}px)`,
                    }}
                    animate={{ scale: [1, 1.3, 1] }}
                    transition={{ duration: 2, repeat: Infinity, delay: i * 0.2 }}
                  />
                ))}
              </motion.div>
              <div className="absolute inset-0 m-auto h-20 w-20 rounded-2xl bg-gradient-to-br from-[#C02C2A] to-[#730F11] flex items-center justify-center shadow-2xl">
                <Cpu className="h-10 w-10 text-white" />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
