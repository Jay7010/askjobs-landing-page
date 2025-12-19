import { motion } from "motion/react";
import { ArrowRight, Sparkles, Briefcase, Users } from "lucide-react";
import { Button } from "../../ui/button";

export default function CTA() {
  return (
    <section id="pricing" className="py-20 bg-gradient-to-br from-[#C02C2A] via-[#A01E20] to-[#730F11] relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
        <motion.div
          animate={{ 
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-white/10 rounded-full"
        />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 mb-6"
          >
            <Sparkles className="h-4 w-4 text-white" />
            <span className="text-sm font-medium text-white">Start for Free</span>
          </motion.div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white text-balance">
            Ready to Transform Your{" "}
            <span className="text-white/90">Career Journey?</span>
          </h2>
          <p className="mt-4 text-lg text-white/80 max-w-2xl mx-auto">
            Join over 500,000 professionals who have already found their perfect match. 
            Whether you're looking for your dream job or your next star hire, AskJobs.ai has you covered.
          </p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-10 flex flex-col sm:flex-row gap-4 justify-center"
          >
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                size="lg"
                className="bg-white text-[#C02C2A] hover:bg-white/90 text-lg px-8 gap-2 shadow-xl"
              >
                <Briefcase className="h-5 w-5" />
                Find Jobs Now
                <ArrowRight className="h-5 w-5" />
              </Button>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                size="lg"
                variant="secondary"
                className="bg-white/10 text-white border-2 border-white/30 hover:bg-white/20 text-lg px-8 gap-2"
              >
                <Users className="h-5 w-5" />
                Start Hiring
              </Button>
            </motion.div>
          </motion.div>

          {/* Trust indicators */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-10 flex flex-wrap gap-6 justify-center text-white/70 text-sm"
          >
            <span>No credit card required</span>
            <span>•</span>
            <span>Free resume analysis</span>
            <span>•</span>
            <span>Cancel anytime</span>
          </motion.div>
        </motion.div>

        {/* Pricing Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 grid md:grid-cols-3 gap-6 max-w-5xl mx-auto"
        >
          {[
            {
              name: "Job Seeker Free",
              price: "$0",
              period: "forever",
              features: ["AI job matching", "Resume analysis", "5 applications/month", "Basic interview prep"],
              cta: "Get Started",
              featured: false,
            },
            {
              name: "Job Seeker Pro",
              price: "$19",
              period: "/month",
              features: ["Unlimited applications", "Advanced AI matching", "Priority visibility", "Full interview coaching", "Salary insights"],
              cta: "Start Free Trial",
              featured: true,
            },
            {
              name: "Recruiter",
              price: "$99",
              period: "/month",
              features: ["Unlimited job posts", "AI candidate screening", "Advanced analytics", "ATS integration", "Dedicated support"],
              cta: "Contact Sales",
              featured: false,
            },
          ].map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.5 + i * 0.1 }}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
              className={`p-6 rounded-2xl ${
                plan.featured 
                  ? "bg-white text-foreground shadow-2xl scale-105" 
                  : "bg-white/10 text-white border border-white/20"
              }`}
            >
              {plan.featured && (
                <div className="text-xs font-semibold text-[#C02C2A] mb-2">MOST POPULAR</div>
              )}
              <h3 className="text-lg font-semibold">{plan.name}</h3>
              <div className="mt-2">
                <span className="text-3xl font-bold">{plan.price}</span>
                <span className={plan.featured ? "text-muted-foreground" : "text-white/70"}>
                  {plan.period}
                </span>
              </div>
              <ul className="mt-4 space-y-2">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-sm">
                    <div className={`h-1.5 w-1.5 rounded-full ${plan.featured ? "bg-[#C02C2A]" : "bg-white"}`} />
                    {feature}
                  </li>
                ))}
              </ul>
              <Button 
                className={`w-full mt-6 ${
                  plan.featured 
                    ? "bg-gradient-to-r from-[#C02C2A] to-[#730F11] text-white hover:opacity-90" 
                    : "bg-white/10 hover:bg-white/20 text-white"
                }`}
              >
                {plan.cta}
              </Button>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
