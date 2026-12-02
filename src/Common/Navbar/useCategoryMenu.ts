import { create } from "zustand";

// Which category bar dropdown is open, shared by the category bar and the
// header's "Products" link (hovering Products opens the bar's first dropdown).
// The timers are shared too, so moving from one to the other doesn't flicker.

/** How long the menu stays open after the pointer leaves it. */
const CLOSE_DELAY = 350;
/** How long the pointer must rest on another category before it switches, so
 *  sweeping across the tabs on the way to a link doesn't flip the dropdown. */
const SWITCH_DELAY = 140;

let closeTimer: ReturnType<typeof setTimeout> | null = null;
let switchTimer: ReturnType<typeof setTimeout> | null = null;

const clearTimers = () => {
  if (closeTimer) clearTimeout(closeTimer);
  if (switchTimer) clearTimeout(switchTimer);
  closeTimer = null;
  switchTimer = null;
};

interface CategoryMenuState {
  /** Label of the open category, or null when all are closed. */
  open: string | null;
  /** Open a category now (click, focus, tap). */
  openItem: (label: string) => void;
  /** Mouse hover: opens at once if the menu is shut, otherwise switches only
   *  after the pointer rests on the category for a moment. */
  hoverItem: (label: string) => void;
  /** The pointer left a category before its switch fired. */
  cancelHover: () => void;
  /** Keep the menu as it is (pointer is back inside it). */
  keepOpen: () => void;
  /** Close after a delay, so crossing a gap or another link doesn't snap it shut. */
  scheduleClose: () => void;
  close: () => void;
}

export const useCategoryMenu = create<CategoryMenuState>((set, get) => ({
  open: null,
  openItem: (label) => {
    clearTimers();
    set({ open: label });
  },
  hoverItem: (label) => {
    if (closeTimer) clearTimeout(closeTimer);
    closeTimer = null;
    if (switchTimer) clearTimeout(switchTimer);
    switchTimer = null;
    const current = get().open;
    if (current === null) {
      set({ open: label });
    } else if (current !== label) {
      switchTimer = setTimeout(() => {
        switchTimer = null;
        set({ open: label });
      }, SWITCH_DELAY);
    }
  },
  cancelHover: () => {
    if (switchTimer) clearTimeout(switchTimer);
    switchTimer = null;
  },
  keepOpen: () => {
    if (closeTimer) clearTimeout(closeTimer);
    closeTimer = null;
  },
  scheduleClose: () => {
    clearTimers();
    closeTimer = setTimeout(() => set({ open: null }), CLOSE_DELAY);
  },
  close: () => {
    clearTimers();
    set({ open: null });
  },
}));
