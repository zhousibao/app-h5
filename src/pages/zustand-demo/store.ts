import { create } from "zustand";

type ZustandDemoState = {
  counter: number;
  increment: () => void;
  decrement: () => void;
  reset: () => void;
};

export const useZustandDemoStore = create<ZustandDemoState>()((set) => ({
  counter: 0,
  increment: () => set((state) => ({ counter: state.counter + 1 })),
  decrement: () => set((state) => ({ counter: state.counter - 1 })),
  reset: () => set({ counter: 0 }),
}));
