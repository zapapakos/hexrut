import {
  Cpu,
  Gauge,
  Droplets,
  CircuitBoard,
  MemoryStick,
  HardDrive,
  Zap,
  Monitor,
  Radio
} from "lucide-react";

/**
 * Single source of truth for the HEXRUT OS hardware profile.
 * Both the desktop sidebar and the Server Monitor window use this list.
 */
export const hardwareProfile = [
  {
    label: "PROCESSOR",
    value: "AMD Ryzen 5 7500F",
    detail: "Desktop processor",
    icon: Cpu
  },
  {
    label: "GPU",
    value: "NVIDIA GeForce RTX 5080",
    detail: "16 GB graphics memory",
    icon: Gauge
  },
  {
    label: "COOLER",
    value: "ID-COOLING FX360 LCD ARGB-BLK",
    detail: "LCD display · ARGB · Black",
    icon: Droplets
  },
  {
    label: "MOTHERBOARD",
    value: "GIGABYTE X870 Gaming X WiFi 7",
    detail: "AMD X870 · Wi-Fi 7",
    icon: CircuitBoard
  },
  {
    label: "RAM",
    value: "G.SKILL Trident Z5 RGB (Black)",
    detail: "32 GB DDR5 · 6000 MHz",
    icon: MemoryStick
  },
  {
    label: "SSD",
    value: "4.5 TB · 3 Drives",
    detail: "500 GB M.2 NVMe SSD · 2 × ZHITAI Ti600 Gen4 2 TB",
    icon: HardDrive
  },
  {
    label: "POWER SUPPLY",
    value: "ANTEC GSK850",
    detail: "850 W · 80+ Gold",
    icon: Zap
  },
  {
    label: "CASING",
    value: "ANTEC C6 Curve ARGB",
    detail: "3 × ARGB fans",
    icon: Monitor
  },
  {
    label: "OS",
    value: "Windows 11 / Debian / Ubuntu",
    detail: "Multi-OS setup",
    icon: Radio
  }
] as const;
