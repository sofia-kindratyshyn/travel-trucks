import { create } from "zustand";

interface FilterState {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  clearSearchQuery: (query: string) => void;
}

export const useFilterStore = create<FilterState>((set) => ({
  searchQuery: "",
  setSearchQuery: (query) =>
    set((state) => ({
      searchQuery: state.searchQuery
        ? `${state.searchQuery}&${query.toLowerCase()}=true`
        : `${query.toLowerCase()}=true`,
    })),
  clearSearchQuery: (query) =>
    set((state) => ({
      searchQuery: state.searchQuery
        .split("&")
        .filter((q) => q !== `${query}=true`)
        .join("&"),
    })),
}));
