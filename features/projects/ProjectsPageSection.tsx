"use client";

import { useState } from "react";
import { ProjectCard } from "@/features/projects/ProjectCard";
import { PROJECTS } from "@/features/projects/data";
import { ProjectsSubnav } from "@/features/projects/ProjectsSubnav";

type ActiveFilter = "all" | "web" | "react";

export function ProjectsPageSection() {
  const [activeFilter, setActiveFilter] = useState<ActiveFilter>("all");

  const filteredProjects =
    activeFilter === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeFilter);

  return (
    <>
      <ProjectsSubnav
        activeFilter={activeFilter}
        onFilterChange={setActiveFilter}
      />
      <div className="mx-auto max-w-6xl px-10 py-16">
        <div className="flex flex-col gap-14">
          <h1 className="text-center text-4xl font-bold text-[#1a1a1a] dark:text-[#EAE7DC] md:text-5xl">
            PROJECTS
          </h1>
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.title} project={project} />
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
