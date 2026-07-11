"use client";

import Image from "next/image";
import { useState } from "react";
import { Cup } from "@/components/art/Icons";

export default function BlobPhoto({
  src,
  alt,
  blob = "blob-1",
  rotate = 0,
  caption,
  className = "",
  sizes = "(max-width: 768px) 90vw, 40vw",
}: {
  src: string;
  alt: string;
  blob?: string;
  rotate?: number;
  caption?: string;
  className?: string;
  sizes?: string;
}) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`relative overflow-hidden border-chunky shadow-hard-lg ${blob} ${className}`}
      style={{ rotate: `${rotate}deg` }}
    >
      {failed ? (
        <div className="grid h-full w-full place-items-center bg-gradient-to-br from-sun via-terracotta to-leaf">
          <div className="flex flex-col items-center gap-2 text-cream/90">
            <Cup className="h-14 w-14" />
            <span className="font-display text-lg">{caption ?? "صورة"}</span>
          </div>
        </div>
      ) : (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          className="object-cover"
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}
