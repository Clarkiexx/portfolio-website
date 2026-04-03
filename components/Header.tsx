import Link from "next/link";
import { ProfileAvatar } from "@/components/ProfileAvatar";
import { ThemeToggle } from "@/components/ThemeToggle";

export function Header() {
  return (
    <header className="border-b border-solid border-[#B8B0A0] bg-[#DDD8C8] dark:border-[#3d3d3d] dark:bg-[#1e1e1e]">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-10 py-5">
        <div className="flex items-center gap-3">
          <ProfileAvatar sizeClass="h-10 w-10" />
          <div className="text-base text-[#1a1a1a] dark:text-[#EAE7DC]">
            Clark Valle Information Technology
          </div>
        </div>
        <div className="flex items-center gap-4">
          <nav className="flex gap-6 text-base text-[#1a1a1a] dark:text-[#EAE7DC]">
            <Link href="/">Home</Link>
            <span className="text-[#1a1a1a] dark:text-[#EAE7DC]">|</span>
            <Link href="/about">About</Link>
            <span className="text-[#1a1a1a] dark:text-[#EAE7DC]">|</span>
            <Link href="/contact">Contact</Link>
          </nav>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
