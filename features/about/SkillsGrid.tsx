const HIGHLIGHTS = [
  "Frontend Development",
  "UI Design",
  "Problem Solving",
  "Continuous Learning",
] as const;

export function SkillsGrid() {
  return (
    <div className="min-h-[200px] w-full bg-[#D0D0D0] p-6 dark:bg-[#2d2d2d]">
      <ul className="flex flex-col gap-3 text-base leading-relaxed text-[#1a1a1a] dark:text-[#EAE7DC]">
        {HIGHLIGHTS.map((item) => (
          <li key={item}>• {item}</li>
        ))}
      </ul>
    </div>
  );
}
