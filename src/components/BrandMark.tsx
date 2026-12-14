import React from "react";
import Image from "next/image";

/** Dr. Sunita Chouhan's logo mark (mother & baby, leaf, crescent, plus). */
export function BrandCrest({
  className = "w-11 h-11",
  priority = false,
  ...rest
}: {
  className?: string;
  priority?: boolean;
} & Omit<React.HTMLAttributes<HTMLSpanElement>, "className">) {
  return (
    <span className={`relative block ${className}`} {...rest}>
      <Image
        src="/images/brand/logo-mark.png"
        alt=""
        fill
        sizes="(min-width: 1900px) 160px, 64px"
        preload={priority}
        className="object-contain"
      />
    </span>
  );
}
