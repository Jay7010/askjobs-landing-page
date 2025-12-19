import { motion } from "motion/react";
import { Button } from "../../ui/button";
import { ArrowRight, Briefcase, Users, Sparkles, CheckCircle2 } from "lucide-react";
import { useEffect, useState } from "react";

function AnimatedCounter({ target, duration = 2000 }: { target: number; duration?: number }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [target, duration]);

  return <span>{count}</span>;
}

function FloatingCard({ children, className, delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay }}
      className={className}
    >
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

export default function Hero() {
  return (
    <section className="relative py-24 bg-white dark:bg-background overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-br from-[#C02C2A]/10 to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-tl from-[#730F11]/10 to-transparent rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-[#C02C2A]/5 via-[#A01E20]/5 to-[#730F11]/5 rounded-full blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-[#C02C2A]/10 to-[#730F11]/10 border border-[#C02C2A]/20 mb-6"
            >
              <Sparkles className="h-4 w-4 text-[#C02C2A]" />
              <span className="text-sm font-medium text-[#A01E20]">
                AI-Powered Career Platform
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-balance leading-tight"
            >
              AI That Truly{" "}
              <span className="bg-gradient-to-r from-[#C02C2A] via-[#A01E20] to-[#730F11] bg-clip-text text-transparent">
                Understands People
              </span>
              , Not Just Resumes
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-6 text-lg text-muted-foreground max-w-xl mx-auto lg:mx-0"
            >
              AskJobs.ai uses advanced AI to match candidates with opportunities 
              based on skills, potential, and career aspirations. Find your perfect 
              fit, faster than ever before.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-8 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-[#C02C2A] via-[#A01E20] to-[#730F11] hover:opacity-90 text-lg px-8 gap-2 shadow-lg shadow-[#C02C2A]/25"
                >
                  <Briefcase className="h-5 w-5" />
                  Find Your Dream Job
                  <ArrowRight className="h-5 w-5" />
                </Button>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  variant="secondary"
                  size="lg"
                  className="text-lg px-8 gap-2 border-2 border-[#C02C2A]/20 hover:border-[#C02C2A]/40"
                >
                  <Users className="h-5 w-5" />
                  Hire Top Talent
                </Button>
              </motion.div>
            </motion.div>

            {/* Trust Indicators */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-10 flex flex-wrap gap-6 justify-center lg:justify-start"
            >
              {[
                "No credit card required",
                "Free resume analysis",
                "AI-powered matching",
              ].map((item) => (
                <div key={item} className="flex items-center gap-2 text-sm text-muted-foreground">
                  <CheckCircle2 className="h-4 w-4 text-[#C02C2A]" />
                  {item}
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Content - Floating Cards */}
          <div className="relative h-[500px] lg:h-[600px] hidden md:block">
            {/* Main AI Card */}
            <FloatingCard
              delay={0.2}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
            >
              <div className="w-72 bg-white rounded-2xl shadow-2xl p-6 border border-border/50">
                <div className="flex items-center gap-3 mb-4">
                  <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-[#C02C2A] to-[#730F11] flex items-center justify-center">
                    <Sparkles className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-sm">AI Match Score</p>
                    <p className="text-xs text-muted-foreground">Based on your profile</p>
                  </div>
                </div>
                <div className="text-center py-4">
                  <div className="text-5xl font-bold bg-gradient-to-r from-[#C02C2A] to-[#730F11] bg-clip-text text-transparent">
                    <AnimatedCounter target={94} />%
                  </div>
                  <p className="text-sm text-muted-foreground mt-2">Perfect Match Found</p>
                </div>
                <div className="space-y-2">
                  {["Skills Match", "Experience", "Culture Fit"].map((item, i) => (
                    <div key={item} className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">{item}</span>
                      <div className="flex items-center gap-2">
                        <div className="w-20 h-2 bg-gray-100 rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${[95, 88, 92][i]}%` }}
                            transition={{ duration: 1.5, delay: 0.5 + i * 0.2 }}
                            className="h-full bg-gradient-to-r from-[#C02C2A] to-[#730F11] rounded-full"
                          />
                        </div>
                        <span className="font-medium w-8">{[95, 88, 92][i]}%</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </FloatingCard>

            {/* Job Card */}
            <FloatingCard delay={0.4} className="absolute top-8 right-0">
              <div className="w-52 bg-white rounded-xl shadow-lg p-4 border border-border/50">
                <div className="flex items-center gap-2 mb-2">
                  <div className="h-8 w-8 rounded-lg bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-sm">
                    G
                  </div>
                  <div>
                    <p className="font-semibold text-sm">Google</p>
                    <p className="text-xs text-muted-foreground">Senior Engineer</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full">Remote</span>
                  <span>$180K - $250K</span>
                </div>
              </div>
            </FloatingCard>

            {/* Resume Scan Card */}
            <FloatingCard delay={0.6} className="absolute bottom-16 left-0">
              <div className="w-56 bg-white rounded-xl shadow-lg p-4 border border-border/50">
                <p className="text-sm font-semibold mb-2">Resume Analysis</p>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs">
                    <CheckCircle2 className="h-4 w-4 text-green-500" />
                    <span>Skills extracted: 12</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    <CheckCircle2 className="h-4 w-4 text-green-500" />
                    <span>Experience: 5+ years</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                      className="h-4 w-4 border-2 border-[#C02C2A] border-t-transparent rounded-full"
                    />
                    <span className="text-[#C02C2A]">Finding matches...</span>
                  </div>
                </div>
              </div>
            </FloatingCard>

            {/* Stats Card */}
            <FloatingCard delay={0.8} className="absolute bottom-8 right-8">
              <div className="w-40 bg-gradient-to-br from-[#C02C2A] to-[#730F11] rounded-xl shadow-lg p-4 text-white">
                <p className="text-2xl font-bold">
                  <AnimatedCounter target={2847} />+
                </p>
                <p className="text-sm opacity-90">Jobs matched today</p>
              </div>
            </FloatingCard>
          </div>
        </div>
      </div>
    </section>
  );
}
