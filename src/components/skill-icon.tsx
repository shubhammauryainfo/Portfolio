import Image from "next/image";
import { FiCloud, FiKey, FiServer, FiShield } from "react-icons/fi";
import { FaJava } from "react-icons/fa6";
import {
  SiCloudinary,
  SiGit,
  SiMysql,
  SiPostgresql,
  SiRedis,
  SiSpringboot,
  SiTypescript
} from "react-icons/si";
import type { IconType } from "react-icons";

const iconMap: Record<string, { Icon: IconType; color: string }> = {
  typescript: { Icon: SiTypescript, color: "#3178C6" },
  java: { Icon: FaJava, color: "#E76F00" },
  springboot: { Icon: SiSpringboot, color: "#6DB33F" },
  postgresql: { Icon: SiPostgresql, color: "#4169E1" },
  mysql: { Icon: SiMysql, color: "#4479A1" },
  redis: { Icon: SiRedis, color: "#DC382D" },
  cloudinary: { Icon: SiCloudinary, color: "#3448C5" },
  git: { Icon: SiGit, color: "#F05032" },
  azure: { Icon: FiCloud, color: "#0078D4" },
  shield: { Icon: FiShield, color: "#111111" },
  key: { Icon: FiKey, color: "#FF8A00" },
  api: { Icon: FiServer, color: "#E63946" }
};

type SkillIconProps = {
  name: string;
  image?: string;
  iconKey?: string;
  size?: "sm" | "md";
};

export function SkillIcon({ name, image, iconKey, size = "sm" }: SkillIconProps) {
  const dimension = size === "md" ? "h-12 w-12 sm:h-14 sm:w-14" : "h-7 w-7";
  const px = size === "md" ? 56 : 28;

  if (image) {
    return (
      <Image
        src={image}
        alt={name}
        width={px}
        height={px}
        className={`${dimension} shrink-0 object-contain`}
      />
    );
  }

  const entry = iconKey ? iconMap[iconKey] : undefined;
  if (entry) {
    const { Icon, color } = entry;
    const isNeutralShield = iconKey === "shield";
    return (
      <span
        aria-hidden="true"
        className={`inline-flex shrink-0 items-center justify-center border-2 border-[color:var(--ink-strong)] ${
          size === "md" ? "h-12 w-12 text-2xl sm:h-14 sm:w-14" : "h-7 w-7 text-sm"
        } ${isNeutralShield ? "bg-[color:var(--accent-main)] text-[#111111]" : "bg-white"}`}
        style={isNeutralShield ? undefined : { color }}
      >
        <Icon />
      </span>
    );
  }

  return null;
}
