import React from "react";
import Link from "next/link";
import Image from "next/image";

interface LogoProps {
  variant?: "light" | "dark";
  className?: string;
  imageClassName?: string;
  showSubtitle?: boolean;
}

/**
 * Official Sphere Emblem Component
 * Displays the official 3D blue sphere with commercial buildings and orbital ring.
 */
export function SphereMark({
  className = "w-10 h-7",
}: {
  variant?: "light" | "dark";
  className?: string;
}) {
  return (
    <div className={`relative flex items-center justify-center shrink-0 ${className}`}>
      <Image
        src="/logo-emblem.png"
        alt="Blue Sphere Facilities Management Emblem"
        width={947}
        height={566}
        priority
        className="w-full h-auto object-contain"
      />
    </div>
  );
}

/**
 * Official Brand Logo Component
 * Incorporates optimized .webp logo with explicit 2x Retina dimensions (180x34).
 */
export function Logo({
  variant = "dark",
  className = "",
  imageClassName = "h-8 sm:h-9 w-auto",
}: LogoProps) {
  const isLight = variant === "light";

  return (
    <Link
      href="/"
      className={`group inline-flex items-center gap-2 transition-opacity hover:opacity-95 ${className}`}
      aria-label="Blue Sphere Facilities Management Home"
    >
      <div className="relative flex items-center">
        <Image
          src={isLight ? "/logo-horizontal-light.webp" : "/logo-horizontal.webp"}
          alt="Blue Sphere Facilities Management FZCO - Dubai UAE"
          width={180}
          height={34}
          priority
          fetchPriority="high"
          loading="eager"
          decoding="async"
          className={`${imageClassName} object-contain transition-transform duration-250 group-hover:scale-[1.02]`}
        />
      </div>
    </Link>
  );
}
