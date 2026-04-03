import Image from "next/image";

const PROFILE_SRC = "/profile.png";

type ProfileAvatarProps = {
  /** Tailwind size classes, e.g. h-10 w-10 or h-72 w-72 md:h-96 md:w-96 */
  sizeClass: string;
  priority?: boolean;
};

export function ProfileAvatar({ sizeClass, priority }: ProfileAvatarProps) {
  return (
    <div
      className={`relative shrink-0 overflow-hidden rounded-full bg-[#D0D0D0] dark:bg-[#2d2d2d] ${sizeClass}`}
    >
      <Image
        src={PROFILE_SRC}
        alt="Clark Valle"
        fill
        className="object-cover object-top"
        sizes="(max-width: 768px) 288px, 384px"
        priority={priority}
      />
    </div>
  );
}
