import type { EquipmentGroup } from "./types";

// Add/remove categories freely. `note` is optional (e.g. specs or "upgraded 2024").
// icon: "telescope" | "camera" | "mount" | "filter" | "guiding" | "software" | "accessory"
export const equipment: EquipmentGroup[] = [
  {
    category: "Optics",
    icon: "telescope",
    items: [
      { name: "WO ZenithStar 61 II", note: "61mm · 360mm · f/5.9" },
      { name: "WO FLAT 61A 1.0x" },
    ],
  },
  {
    category: "Cameras",
    icon: "camera",
    items: [
      { name: "ZWO ASI533MC Pro", note: "9MP · cooled" },
    ],
  },
  {
    category: "Mount",
    icon: "mount",
    items: [{ name: "Sky-Watcher HEQ5 Pro", note: "" }],
  },
  {
    category: "Guiding",
    icon: "guiding",
    items: [
      { name: "ZWO ASI120MM Mini" },
      { name: "SVBONY SV165" },
    ],
  },
  // {
  //   category: "Filters",
  //   icon: "filter",
  //   items: [
  //     { name: "[e.g. Ha / OIII / SII narrowband]" },
  //     { name: "[e.g. L-eXtreme dual-band]" },
  //   ],
  // },
  {
    category: "Software",
    icon: "software",
    items: [
      { name: "ASIAIR" },
      { name: "DeepSkyStacker" },
      { name: "Siril" },
      { name: "GIMP" },
    ],
  },
  {
    category: "Accessories",
    icon: "accessory",
    items: [
      { name: "ZWO ASIAIR Plus 256GB" },
      { name: "2 x NEEWER USB Dew heater  " },
    ],
  },
];
