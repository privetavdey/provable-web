import { create } from "zustand";

type DeviceType = "mobile" | "tablet" | "desktop";

interface ScreenState {
  width: number;
  height: number;
  device: DeviceType;
  setSize: (width: number, height: number) => void;
}

function getDevice(width: number): DeviceType {
  if (width < 768) return "mobile";
  if (width >= 768 && width < 1024) return "tablet";
  return "desktop";
}

export const useScreenStore = create<ScreenState>((set) => ({
  width: 0,
  height: 0,
  device: "desktop",
  setSize: (width, height) =>
    set({
      width,
      height,
      device: getDevice(width),
    }),
}));
