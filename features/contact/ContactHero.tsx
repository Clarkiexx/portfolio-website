import { ProfileAvatar } from "@/components/ProfileAvatar";

export function ContactHero() {
  return (
    <section className="w-full bg-[#8B5E3C] px-10 py-12 dark:bg-[#5c3f28]">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-8 md:flex-row md:items-center md:gap-12">
        <ProfileAvatar sizeClass="h-28 w-28" />
        <div className="flex flex-col gap-2 text-center md:text-left">
          <p className="text-xl font-bold tracking-wide uppercase text-[#F5F0E6] md:text-2xl">
            VALLE CLARK ANTHONY P.
          </p>
          <p className="text-base text-[#F5F0E6]">
            Information Technology Student
          </p>
        </div>
      </div>
    </section>
  );
}
