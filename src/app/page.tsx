import HeroSection from "@/components/home/HeroSection";
import QuickAccessCards from "@/components/home/QuickAccessCards";
import StatsStrip from "@/components/home/StatsStrip";
import NewsSection from "@/components/home/NewsSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <QuickAccessCards />
      <StatsStrip />
      <NewsSection />
    </>
  );
}
