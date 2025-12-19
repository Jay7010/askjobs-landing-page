import { motion } from "motion/react";
import { Sparkles, Linkedin, Twitter, Github, Mail } from "lucide-react";

const footerLinks = {
  "For Job Seekers": [
    "Find Jobs",
    "Resume Builder",
    "Career Advice",
    "Salary Calculator",
    "Interview Prep",
  ],
  "For Recruiters": [
    "Post a Job",
    "Talent Search",
    "Pricing",
    "Enterprise",
    "Success Stories",
  ],
  Company: [
    "About Us",
    "Careers",
    "Press",
    "Blog",
    "Contact",
  ],
  Legal: [
    "Privacy Policy",
    "Terms of Service",
    "Cookie Policy",
    "GDPR",
    "Accessibility",
  ],
};

export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-border/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-6 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <motion.a
              href="#"
              className="flex items-center gap-2 mb-4"
              whileHover={{ scale: 1.02 }}
            >
              <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-[#C02C2A] via-[#A01E20] to-[#730F11] flex items-center justify-center">
                <Sparkles className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-[#C02C2A] to-[#730F11] bg-clip-text text-transparent">
                AskJobs.ai
              </span>
            </motion.a>
            <p className="text-muted-foreground text-sm max-w-xs mb-6">
              AI that truly understands people, not just resumes. Connecting talent 
              with opportunity through intelligent matching.
            </p>
            <div className="flex gap-4">
              {[
                { icon: Linkedin, href: "#" },
                { icon: Twitter, href: "#" },
                { icon: Github, href: "#" },
                { icon: Mail, href: "#" },
              ].map(({ icon: Icon, href }) => (
                <motion.a
                  key={href}
                  href={href}
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="h-10 w-10 rounded-lg bg-white border border-border/50 flex items-center justify-center text-muted-foreground hover:text-[#C02C2A] hover:border-[#C02C2A]/30 transition-colors"
                >
                  <Icon className="h-5 w-5" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="font-semibold mb-4">{category}</h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <motion.a
                      href="#"
                      className="text-sm text-muted-foreground hover:text-[#C02C2A] transition-colors"
                      whileHover={{ x: 3 }}
                    >
                      {link}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-border/50 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            {new Date().getFullYear()} AskJobs.ai. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <span>Made with AI</span>
            <span className="text-[#C02C2A]">for humans</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
