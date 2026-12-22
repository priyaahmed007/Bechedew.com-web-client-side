/* eslint-disable @next/next/no-img-element */
"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

export default function Gallery({ images, title }: { images: string[]; title: string }) {
  const [active, setActive] = useState(0);

  return (
    <div>
      <img src={images[active]} alt={title} className="aspect-[4/3] w-full rounded-2xl bg-mist object-cover" />
      {images.length > 1 && (
        <div className="mt-3 grid grid-cols-5 gap-2">
          {images.map((url, index) => (
            <button key={url} type="button" onClick={() => setActive(index)} aria-label={`Show photo ${index + 1}`} aria-current={index === active}
              className={cn("cursor-pointer overflow-hidden rounded-lg border-2", index === active ? "border-ink" : "border-line")}>
              <img src={url} alt="" className="aspect-square w-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
