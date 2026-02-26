import Navbar from "@/components/landing/Navbar";
import Hero from "@/components/landing/Hero";
import LogoStrip from "@/components/landing/LogoStrip";
import AlternatingSections from "@/components/landing/AlternatingSections";
import ProblemAfter from "@/components/landing/ProblemAfter";
import ToolsGrid from "@/components/landing/ToolsGrid";
import CtaBand from "@/components/landing/CtaBand";
import FaqSection from "@/components/landing/FaqSection";
import Footer from "@/components/landing/Footer";

const Index = () => (
  <>
    <Navbar />
    <main>
      <Hero />
      <LogoStrip />
      <AlternatingSections />
      <ProblemAfter />
      <ToolsGrid />
      <CtaBand />
      <FaqSection />
    </main>
    <Footer />
  </>
);

export default Index;
