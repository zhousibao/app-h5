import { create } from "zustand";

type ZustandDemoState = {
  counter: number;
  lastVisited: string;
  increment: () => void;
  decrement: () => void;
  reset: () => void;
  setLastVisited: (pageTitle: string) => void;
};

export const useZustandDemoStore = create<ZustandDemoState>()((set) => ({
  counter: 0,
  lastVisited: "菜单页",
  increment: () => set((state) => ({ counter: state.counter + 1 })),
  decrement: () => set((state) => ({ counter: state.counter - 1 })),
  reset: () => set({ counter: 0 }),
  setLastVisited: (pageTitle) => set({ lastVisited: pageTitle }),
}));
