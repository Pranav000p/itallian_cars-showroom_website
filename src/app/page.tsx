import HeroSection from "@/components/sections/HeroSection";
import MarqueeStrip from "@/components/ui/MarqueeStrip";
import ScrollingRoadSection from "@/components/sections/ScrollingRoadSection";
import VetrinaAuto from "@/components/sections/VetrinaAuto";
import RacingDivider from "@/components/ui/RacingDivider";
import NumeriSection from "@/components/sections/NumeriSection";
import Viewer360Section from "@/components/sections/Viewer360Section";
import EsperienzaSection from "@/components/sections/EsperienzaSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import PageTransition from "@/components/ui/PageTransition";

export default function HomePage() {
  return (
    <PageTransition>
      <HeroSection />
      <MarqueeStrip />
      <ScrollingRoadSection />
      <VetrinaAuto />
      <RacingDivider />
      <NumeriSection />
      <Viewer360Section />
      <EsperienzaSection />
      <TestimonialsSection />
    </PageTransition>
  );
}

