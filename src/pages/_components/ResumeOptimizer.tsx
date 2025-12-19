import { motion } from "motion/react";
import { Button } from "../../ui/button";
import { Textarea } from "../../ui/textarea";
import { Upload, FileText, Sparkles, ArrowRight, CheckCircle2, Zap } from "lucide-react";
import { useState, useRef } from "react";
import { toast } from "sonner";

export default function ResumeOptimizer() {
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [jobDescription, setJobDescription] = useState("");
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file && (file.type === "application/pdf" || file.type === "application/msword" || file.type === "application/vnd.openxmlformats-officedocument.wordprocessingml.document")) {
      setResumeFile(file);
      toast.success("Resume uploaded successfully!");
    } else {
      toast.error("Please upload a PDF or Word document");
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setResumeFile(file);
      toast.success("Resume uploaded successfully!");
    }
  };

  const handleOptimize = () => {
    if (!resumeFile) {
      toast.error("Please upload your resume first");
      return;
    }
    if (!jobDescription.trim()) {
      toast.error("Please paste a job description");
      return;
    }
    toast.success("Optimizing your resume with AI...");
  };

  return (
    <section id="resume-optimizer" className="py-20 bg-gradient-to-b from-white to-gray-50/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-[#C02C2A]/10 to-[#730F11]/10 border border-[#C02C2A]/20 mb-6">
            <Zap className="h-4 w-4 text-[#C02C2A]" />
            <span className="text-sm font-medium text-[#A01E20]">AI Resume Optimizer</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-balance">
            Optimize Your Resume for{" "}
            <span className="bg-gradient-to-r from-[#C02C2A] via-[#A01E20] to-[#730F11] bg-clip-text text-transparent">
              Any Job
            </span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Upload your resume and paste the job description. Our AI will analyze both and suggest 
            powerful improvements to help you stand out and pass ATS systems.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Resume Upload */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <FileText className="h-5 w-5 text-[#C02C2A]" />
              Step 1: Upload Your Resume
            </h3>
            <motion.div
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              className={`
                relative cursor-pointer rounded-2xl border-2 border-dashed p-8 
                transition-all duration-300 min-h-[240px] flex flex-col items-center justify-center
                ${isDragging 
                  ? "border-[#C02C2A] bg-[#C02C2A]/5" 
                  : resumeFile 
                    ? "border-green-500 bg-green-50" 
                    : "border-border hover:border-[#C02C2A]/50 hover:bg-[#C02C2A]/5"
                }
              `}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept=".pdf,.doc,.docx"
                onChange={handleFileSelect}
                className="hidden"
              />
              {resumeFile ? (
                <>
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="h-16 w-16 rounded-full bg-green-100 flex items-center justify-center mb-4"
                  >
                    <CheckCircle2 className="h-8 w-8 text-green-600" />
                  </motion.div>
                  <p className="font-semibold text-green-700">{resumeFile.name}</p>
                  <p className="text-sm text-muted-foreground mt-1">
                    Click or drag to replace
                  </p>
                </>
              ) : (
                <>
                  <motion.div
                    animate={{ y: [0, -5, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="h-16 w-16 rounded-full bg-gradient-to-br from-[#C02C2A]/10 to-[#730F11]/10 flex items-center justify-center mb-4"
                  >
                    <Upload className="h-8 w-8 text-[#C02C2A]" />
                  </motion.div>
                  <p className="font-semibold">Drop your resume here</p>
                  <p className="text-sm text-muted-foreground mt-1">
                    or click to browse (PDF, DOC, DOCX)
                  </p>
                </>
              )}
            </motion.div>
          </motion.div>

          {/* Job Description */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <FileText className="h-5 w-5 text-[#C02C2A]" />
              Step 2: Paste Job Description
            </h3>
            <Textarea
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              placeholder="Paste the job description here...

Example:
We are looking for a Senior Software Engineer with 5+ years of experience in React, Node.js, and cloud technologies. You will be responsible for..."
              className="min-h-[240px] resize-none rounded-2xl border-2 focus:border-[#C02C2A] transition-colors"
            />
          </motion.div>
        </div>

        {/* Optimize Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mt-8"
        >
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-block"
          >
            <Button
              size="lg"
              onClick={handleOptimize}
              className="bg-gradient-to-r from-[#C02C2A] via-[#A01E20] to-[#730F11] hover:opacity-90 text-lg px-10 py-6 gap-3 shadow-xl shadow-[#C02C2A]/25"
            >
              <Sparkles className="h-5 w-5" />
              Optimize My Resume
              <ArrowRight className="h-5 w-5" />
            </Button>
          </motion.div>
          <p className="text-sm text-muted-foreground mt-4">
            Free analysis • No sign-up required • Results in seconds
          </p>
        </motion.div>

        {/* Features */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="grid sm:grid-cols-3 gap-6 mt-16 max-w-4xl mx-auto"
        >
          {[
            {
              title: "ATS-Friendly Keywords",
              description: "Our AI identifies missing keywords from the job description and suggests where to add them naturally.",
            },
            {
              title: "Achievement Rewriting",
              description: "Transform bland bullet points into powerful achievement statements that grab attention.",
            },
            {
              title: "Match Score Analysis",
              description: "See exactly how well your resume matches the job requirements with detailed scoring.",
            },
          ].map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.5 + i * 0.1 }}
              className="text-center p-6 rounded-2xl bg-white border border-border/50 shadow-sm"
            >
              <div className="h-12 w-12 mx-auto rounded-xl bg-gradient-to-br from-[#C02C2A]/10 to-[#730F11]/10 flex items-center justify-center mb-4">
                <CheckCircle2 className="h-6 w-6 text-[#C02C2A]" />
              </div>
              <h4 className="font-semibold mb-2">{feature.title}</h4>
              <p className="text-sm text-muted-foreground">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
