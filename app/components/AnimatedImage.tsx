"use client";

import Image from "next/image";
import { useState } from "react";

export function AnimatedImage({ src, alt, className, priority = false }: { src: string; alt: string; className?: string; priority?: boolean }) {
  const [loaded, setLoaded] = useState(false);
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        className={`object-cover transition-all duration-700 ${loaded ? "scale-100 opacity-100" : "scale-105 opacity-0"}`}
        onLoad={() => setLoaded(true)}
        sizes="100vw"
      />
    </div>
  );
}