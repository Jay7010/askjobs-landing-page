import Header from "./_components/Header.tsx";
import Hero from "./_components/Hero.tsx";
import ResumeOptimizer from "./_components/ResumeOptimizer.tsx";
import JobSeekerFeatures from "./_components/JobSeekerFeatures.tsx";
import RecruiterFeatures from "./_components/RecruiterFeatures.tsx";
import HowItWorks from "./_components/HowItWorks.tsx";
import Stats from "./_components/Stats.tsx";
import Testimonials from "./_components/Testimonials.tsx";
import CTA from "./_components/CTA.tsx";
import Footer from "./_components/Footer.tsx";

export default function Index() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        <Hero />
        <ResumeOptimizer />
        <JobSeekerFeatures />
        <RecruiterFeatures />
        <HowItWorks />
        <Stats />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
