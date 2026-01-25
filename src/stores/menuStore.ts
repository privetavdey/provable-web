import { create } from "zustand";

interface MenuStore {
	menuOpen: boolean;
	activePanel: number | null;
	setMenuOpen: (menuOpen: boolean) => void;
	setActivePanel: (activePanel: number | null) => void;
}

export const useMenuStore = create<MenuStore>((set) => ({
	menuOpen: false,
	activePanel: null,

	setMenuOpen: (menuOpen: boolean) => {
		set({ menuOpen });
	},
	setActivePanel: (activePanel: number | null) => {
		set({ activePanel });
	},
}));
