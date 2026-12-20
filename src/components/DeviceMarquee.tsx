import React from "react";
import {
  Tv,
  Smartphone,
  Laptop,
  Monitor,
  Cast,
  Gamepad2,
  Cpu,
  Radio,
} from "lucide-react";

const DEVICES = [
  { name: "Amazon Fire TV Stick", icon: Cast },
  { name: "Samsung Smart TV", icon: Tv },
  { name: "LG webOS Smart TV", icon: Monitor },
  { name: "Android TV & Google TV", icon: Cpu },
  { name: "Apple TV & iOS", icon: Smartphone },
  { name: "Formuler & Set-Top Boxes", icon: Radio },
  { name: "Windows & macOS", icon: Laptop },
  { name: "Xbox & Streaming Sticks", icon: Gamepad2 },
];

export function DeviceMarquee() {
  const repeated = [...DEVICES, ...DEVICES];

  return (
    <section
      aria-label="Compatible UK streaming devices"
      className="border-y border-white/[0.06] bg-[#0c0c0c] py-8 overflow-hidden"
    >
      <div className="relative mx-auto max-w-[1440px] overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#0c0c0c] to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#0c0c0c] to-transparent" />
        <div className="animate-marquee items-center gap-10">
          {repeated.map((device, index) => {
            const Icon = device.icon;
            return (
              <div
                key={`${device.name}-${index}`}
                className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.02] px-5 py-3 text-white/85 whitespace-nowrap"
              >
                <Icon className="h-5 w-5 text-[#25c96f]" />
                <span className="text-sm font-medium tracking-wide">{device.name}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
