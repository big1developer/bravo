import HeroSection from "../HeroSection";

export default function HeroSectionExample() {
  return (
    <HeroSection
      onExploreServices={() => console.log("Explore services clicked")}
      onViewProjects={() => console.log("View projects clicked")}
      onContact={() => console.log("Contact clicked")}
    />
  );
}
