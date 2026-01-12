// src/store/filtersStore.ts
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { FilterState, FiltersStore } from '../types';

const initialState: FilterState = {
  onlyInStock: false,
  isDiscount: false,
  categories: [
    'Горные', 'Гравийные', 'Шоссейные', 'Городские',
    'Электрические', 'Двухподвесные', 'Акссесуары'
  ],
  priceRange: [0, 1437900], // макс цена из примера
  models: [],
  materials: [],
  colors: [],
  sortBy: 'rating',
};

export const useFiltersStore = create<FiltersStore>()(
  persist(
    (set) => ({
      ...initialState,
      setOnlyInStock: (value: boolean) => set({ onlyInStock: value }),
      setIsDiscount: (value: boolean) => set({ isDiscount: value }),
      setCategories: (categories: string[]) => set({ categories }),
      setPriceRange: (range: [number, number]) => set({ priceRange: range }),
      setModels: (models: string[]) => set({ models }),
      setMaterials: (materials: string[]) => set({ materials }),
      setColors: (colors: string[]) => set({ colors }),
      setSortBy: (sortBy: FilterState['sortBy']) => set({ sortBy }),

      resetFilters: () => set(initialState),
    }),
    { name: 'filters-storage' }
  )
);