import { create } from "zustand";
import type { LifecycleEvent, LifecycleLogger } from "./types";

type LifecycleState = {
  parentMounted: boolean;
  childMounted: boolean;
  parentRevision: number;
  childRevision: number;
  lifecycleEvents: LifecycleEvent[];
  mountLifecycleComponents: () => void;
  updateParent: () => void;
  updateChild: () => void;
  unmountParent: () => void;
  unmountChild: () => void;
  recordLifecycleEvent: LifecycleLogger;
  clearLifecycleEvents: () => void;
};

export const useLifecycleStore = create<LifecycleState>()((set) => {
  let pendingEvents: LifecycleEvent[] = [];
  let nextEventId = 0;
  let flushTimer: number | null = null;

  const flushLifecycleEvents = () => {
    flushTimer = null;

    if (pendingEvents.length === 0) {
      return;
    }

    const eventsToFlush = pendingEvents;
    pendingEvents = [];
    set((state) => ({
      lifecycleEvents: [...state.lifecycleEvents, ...eventsToFlush],
    }));
  };

  return {
    parentMounted: false,
    childMounted: false,
    parentRevision: 0,
    childRevision: 0,
    lifecycleEvents: [],
    mountLifecycleComponents: () =>
      set((state) => {
        if (state.parentMounted && state.childMounted) {
          return state;
        }

        if (!state.parentMounted) {
          return {
            parentMounted: true,
            childMounted: true,
            parentRevision: 0,
            childRevision: 0,
          };
        }

        return {
          childMounted: true,
          childRevision: 0,
        };
      }),
    updateParent: () =>
      set((state) =>
        state.parentMounted
          ? { parentRevision: state.parentRevision + 1 }
          : state,
      ),
    updateChild: () =>
      set((state) =>
        state.parentMounted && state.childMounted
          ? { childRevision: state.childRevision + 1 }
          : state,
      ),
    unmountParent: () =>
      set((state) =>
        state.parentMounted
          ? {
              parentMounted: false,
              childMounted: false,
              parentRevision: 0,
              childRevision: 0,
            }
          : state,
      ),
    unmountChild: () =>
      set((state) =>
        state.parentMounted && state.childMounted
          ? { childMounted: false, childRevision: 0 }
          : state,
      ),
    recordLifecycleEvent: (component, method, phase) => {
      nextEventId += 1;
      pendingEvents.push({
        id: nextEventId,
        component,
        method,
        phase,
        at: performance.now(),
      });

      if (flushTimer === null) {
        flushTimer = window.setTimeout(flushLifecycleEvents, 0);
      }
    },
    clearLifecycleEvents: () => {
      if (flushTimer !== null) {
        window.clearTimeout(flushTimer);
        flushTimer = null;
      }

      pendingEvents = [];
      nextEventId = 0;
      set({ lifecycleEvents: [] });
    },
  };
});
