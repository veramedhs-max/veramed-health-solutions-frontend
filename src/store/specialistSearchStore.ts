import { create } from 'zustand';

interface SpecialistSearchState {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  clearSearch: () => void;
}

/**
 * Shared search query state between MobileHero's search bar and MobileSpecialists.
 */
export const useSpecialistSearchStore = create<SpecialistSearchState>((set) => ({
  searchQuery: '',
  setSearchQuery: (query) => set({ searchQuery: query.trim() }),
  clearSearch: () => set({ searchQuery: '' }),
}));
