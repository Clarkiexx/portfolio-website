import Image from "next/image";
import type { ProjectItem } from "@/features/projects/data";

type ProjectCardProps = {
  project: ProjectItem;
};

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="flex flex-col gap-4">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#D0D0D0] dark:bg-[#2d2d2d]">
        <Image
          src={project.image}
          alt={project.title}
          fill
          className="object-cover"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
      </div>
      <div className="flex flex-col gap-2">
        <h2 className="text-base font-bold text-[#1a1a1a] dark:text-[#EAE7DC]">
          {project.title}
        </h2>
        <p className="text-base leading-relaxed text-[#1a1a1a] dark:text-[#EAE7DC]">
          {project.description}
        </p>
      </div>
    </article>
  );
}
