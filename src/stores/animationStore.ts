import { create } from "zustand";

interface AnimationStore {
  animationStart: boolean;
  introAnimationComplete: boolean;
  setAnimationStart: (animationStart: boolean) => void;
  setIntroAnimationComplete: (complete: boolean) => void;
}

export const useAnimationStore = create<AnimationStore>((set) => ({
  animationStart: false,
  introAnimationComplete: false,

  setAnimationStart: (animationStart: boolean) => {
    set({ animationStart });
  },

  setIntroAnimationComplete: (complete: boolean) => {
    set({ introAnimationComplete: complete });
  },
}));
