import { create } from "zustand";

interface AnimationStore {
	introAnimationComplete: boolean;
	setIntroAnimationComplete: (complete: boolean) => void;
}

export const useAnimationStore = create<AnimationStore>((set) => ({
	introAnimationComplete: true,

	setIntroAnimationComplete: (complete: boolean) => {
		set({ introAnimationComplete: complete });
	},
}));
