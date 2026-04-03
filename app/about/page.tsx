import { AboutDetails } from "@/features/about/AboutDetails";
import { AboutHero } from "@/features/about/AboutHero";
import { SkillsGrid } from "@/features/about/SkillsGrid";

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl px-10 py-16">
      <div className="flex flex-col gap-12">
        <AboutHero />
        <div className="grid grid-cols-1 items-start gap-10 md:grid-cols-[2fr_1fr]">
          <AboutDetails />
          <SkillsGrid />
        </div>
      </div>
    </div>
  );
}
