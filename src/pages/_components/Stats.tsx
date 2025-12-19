import { motion, useInView } from "motion/react";
import { useRef, useEffect, useState } from "react";

function AnimatedCounter({ 
  target, 
  suffix = "", 
  prefix = "",
  duration = 2000 
}: { 
  target: number; 
  suffix?: string; 
  prefix?: string;
  duration?: number;
}) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;
    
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
  }, [target, duration, isInView]);

  return (
    <span ref={ref}>
      {prefix}{count.toLocaleString()}{suffix}
    </span>
  );
}

const stats = [
  {
    value: 500000,
    suffix: "+",
    label: "Active Job Seekers",
    description: "Professionals using AskJobs.ai to find their next opportunity",
  },
  {
    value: 15000,
    suffix: "+",
    label: "Partner Companies",
    description: "From startups to Fortune 500, all hiring smarter",
  },
  {
    value: 2,
    suffix: "M+",
    label: "Jobs Matched",
    description: "Successful matches made through our AI platform",
  },
  {
    value: 94,
    suffix: "%",
    label: "Match Accuracy",
    description: "Of users find relevant opportunities within 2 weeks",
  },
];

export default function Stats() {
  return (
    <section className="py-20 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-balance">
            Trusted by{" "}
            <span className="bg-gradient-to-r from-[#C02C2A] via-[#A01E20] to-[#730F11] bg-clip-text text-transparent">
              Millions
            </span>{" "}
            Worldwide
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Our numbers speak for themselves. See why job seekers and recruiters 
            choose AskJobs.ai for their hiring needs.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="relative text-center p-8 rounded-2xl bg-gradient-to-br from-gray-50 to-white border border-border/50"
            >
              <motion.div
                initial={{ scale: 0.5, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 + 0.2 }}
              >
                <p className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-[#C02C2A] via-[#A01E20] to-[#730F11] bg-clip-text text-transparent">
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                </p>
              </motion.div>
              <p className="mt-2 text-lg font-semibold">{stat.label}</p>
              <p className="mt-1 text-sm text-muted-foreground">{stat.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
