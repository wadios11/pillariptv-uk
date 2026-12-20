import React from "react";

const INTERFACE_SCREENS = [
  {
    src: "/images/interface/screen-1.webp",
    alt: "UK IPTV Live TV Electronic Programme Guide interface on Smart TV and Firestick",
  },
  {
    src: "/images/interface/screen-2.webp",
    alt: "UK IPTV Movies and Series on-demand interface on Firestick and Android TV",
  },
  {
    src: "/images/interface/screen-3.webp",
    alt: "UK IPTV 4K VOD and Catch-Up TV player interface",
  },
];

export function AppInterfacePreview() {
  return (
    <div className="grid gap-5 md:grid-cols-3">
      {INTERFACE_SCREENS.map((screen) => (
        <div
          key={screen.src}
          className="aspect-video overflow-hidden rounded-md border border-white/25 bg-[#0f1620] shadow-2xl"
        >
          <img
            src={screen.src}
            alt={screen.alt}
            width={640}
            height={360}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
          />
        </div>
      ))}
    </div>
  );
}
