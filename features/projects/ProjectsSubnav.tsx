type FilterValue = "all" | "web" | "react";

type ProjectsSubnavProps = {
  activeFilter: FilterValue;
  onFilterChange: (filter: FilterValue) => void;
};

export function ProjectsSubnav({
  activeFilter,
  onFilterChange,
}: ProjectsSubnavProps) {
  const tabClass = (filter: FilterValue) =>
    [
      "cursor-pointer border-0 bg-transparent p-0 text-sm text-[#1a1a1a] dark:text-[#EAE7DC]",
      activeFilter === filter ? "font-bold underline" : "",
    ]
      .filter(Boolean)
      .join(" ");

  return (
    <nav
      aria-label="Project categories"
      className="border-b border-solid border-[#B8B0A0] bg-[#EAE7DC] px-10 py-2 dark:border-[#3d3d3d] dark:bg-[#121212]"
    >
      <div className="mx-auto flex max-w-6xl flex-wrap gap-x-4 gap-y-1 text-sm text-[#1a1a1a] dark:text-[#EAE7DC]">
        <button
          type="button"
          className={tabClass("all")}
          onClick={() => onFilterChange("all")}
        >
          All Projects
        </button>
        <span className="text-[#999999] dark:text-[#666666]">|</span>
        <button
          type="button"
          className={tabClass("web")}
          onClick={() => onFilterChange("web")}
        >
          Web Projects
        </button>
        <span className="text-[#999999] dark:text-[#666666]">|</span>
        <button
          type="button"
          className={tabClass("react")}
          onClick={() => onFilterChange("react")}
        >
          React Projects
        </button>
      </div>
    </nav>
  );
}
