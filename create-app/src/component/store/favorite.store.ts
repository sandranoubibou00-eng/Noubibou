
import { create } from "zustand";
import {
  persist,
  createJSONStorage,
  StateStorage,
} from "zustand/middleware";
import { useFavorite } from "@/utils/data";
import { recipes } from "@/utils/data";
const recipes = [
  { id: 1, name: "Pizza" },
  { id: 2, name: "Burger" }
];

type Recipe = {
  id: number
  name: string
}
console.log(recipes)

const recipe: Recipe[] = [...];
interface FavoriteState {
  favorites: Recipe[];


  toggleFavorite: (recipe: Recipe) => void;

  clearAll: () => void;
}

const noopStorage: StateStorage = {
  getItem: () => null,

  setItem: () => {},

  removeItem: () => {},
};

const getSafeStorage = (): StateStorage => {
  if (typeof window === "undefined") {
    return noopStorage;
  }

  try {
    return window.localStorage;
  } catch {
    return noopStorage;
  }
};

export const useFavoriteStore = create<FavoriteState>()(
  persist(
    (set, get) => ({
      favorites: [],

      toggleFavorite: (recipe: Recipe) => {
        const favorites = get().favorites;

        const exists = favorites.find(
          (fav) => fav.id === recipe.id
        );

        set({
          favorites: exists
            ? favorites.filter((fav) => fav.id !== recipe.id)
            : [...favorites, recipe],
        });
      },

      clearAll: () => set({ favorites: [] }),
    }),

    {
      name: "favorite-store",

      storage: createJSONStorage(() => getSafeStorage()),
    }
  )
);