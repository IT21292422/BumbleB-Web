"use client";

import Image from "next/image";
import type { CSSProperties } from "react";

type DynamicLogoProps = {
  src: string;
  maskSrc: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
  priority?: boolean;
};

export default function DynamicLogo({
  src,
  maskSrc,
  alt,
  width,
  height,
  className = "",
  priority = false,
}: DynamicLogoProps) {
  return (
    <span
      className={`dynamic-logo ${className}`}
      style={{ "--logo-accent-mask": `url("${maskSrc}")` } as CSSProperties}
    >
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        priority={priority}
      />
    </span>
  );
}
