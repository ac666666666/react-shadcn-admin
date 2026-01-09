import { create } from 'zustand';

interface Tab {
  title: string;
  path: string;
}

interface TabState {
  tabs: Tab[];
  addTab: (tab: Tab) => void;
  removeTab: (path: string) => void;
  clearTabs: () => void;
}

export const useTabStore = create<TabState>((set) => ({
  tabs: [],
  addTab: (tab) => set((state) => {
    // Check if tab already exists
    const exists = state.tabs.some((t) => t.path === tab.path);
    if (exists) {
        // Optionally update title if it changed, but usually path is unique key
        // For now, if exists, verify title is updated (useful for i18n key changes if we stored raw strings, 
        // but we store keys or handle i18n in component. 
        // Let's just return current state if exists to avoid re-renders or duplicates.
        // However, if we want to support title updates (e.g. if we navigated to same path but different title context - unlikely in this app structure),
        // we could map.
        
        // Simple implementation: do nothing if exists
        return state;
    }
    return { tabs: [...state.tabs, tab] };
  }),
  removeTab: (path) => set((state) => ({
    tabs: state.tabs.filter((t) => t.path !== path),
  })),
  clearTabs: () => set({ tabs: [] }),
}));
