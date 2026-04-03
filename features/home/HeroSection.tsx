import Link from "next/link";
import { ProfileAvatar } from "@/components/ProfileAvatar";

const INTRO =
  "I am Clark Valle, an Information Technology student passionate about building modern and user-friendly web applications. I enjoy learning new technologies and creating projects that solve real-world problems.";

export function HeroSection() {
  return (
    <div className="flex flex-col gap-16 md:flex-row md:items-start md:justify-between md:gap-20">
      <div className="flex max-w-xl flex-1 flex-col gap-8">
        <p className="text-sm font-medium tracking-wide uppercase text-[#1a1a1a] dark:text-[#EAE7DC]">
          WELCOME TO MY WORLD
        </p>
        <h1 className="text-5xl font-bold text-[#1a1a1a] dark:text-[#EAE7DC] md:text-6xl">
          Hi, I&apos;m Clark
        </h1>
        <p className="max-w-md text-base leading-relaxed text-[#1a1a1a] dark:text-[#EAE7DC] md:text-lg">
          {INTRO}
        </p>
        <Link
          href="/projects"
          className="flex h-24 w-40 items-center justify-center border border-solid border-[#999999] bg-[#D0D0D0] px-3 text-center text-base font-medium leading-tight text-[#1a1a1a] dark:border-[#555555] dark:bg-[#2d2d2d] dark:text-[#EAE7DC]"
        >
          View My Work
        </Link>
      </div>
      <div className="flex flex-1 items-center justify-center md:justify-end">
        <ProfileAvatar
          sizeClass="h-72 w-72 md:h-96 md:w-96"
          priority
        />
      </div>
    </div>
  );
}
