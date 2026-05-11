"use client";

import { recipes } from "@/utils/data";
import { FaHeart } from "react-icons/fa";
import { useFavoriteStore } from "@/contact/Favorite.store";

type recipes = {
  id: number;
  name: string;
  image: string;
};

export default function Page() {
  const { favorites, toggleFavorite } = useFavoriteStore();

  const colors = ["#f87171", "#60a5fa", "#34d399", "#fbbf24", "#a78bfa"];

  const getColor = (id: number) => {
    return colors[id % colors.length];
  };

  return (
    <main className="min-h-screen  text-center from-purple-200 bg-[#a78bfa] to-blue-100 p-6">

      <h1 className="text-4xl font-bold text-center mb-8 text-black">
        create-App Favoris
      </h1>

      {favorites.length === 0 ? (
        <div className="text-center">
          <p className="text-gray-500 text-xl">Aucun create-App favori sélectionné</p>
          <p className="text-gray-400 mt-2">Retournez à la page d'accueil pour ajouter des favoris</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {favorites.map((recipe) => {
            const color = getColor(recipe.id);

            return (
              <div
                key={recipe.id}
                className="rounded-xl shadow-md p-4 text-center relative transition-transform hover:scale-105 hover:shadow-lg flex flex-col items-center justify-center text-black"
                style={{ backgroundColor: color }}
              >
                <img src={recipe.image} className="w-50 mx-auto mb-2" />

                <h2 className="font-bold text-white text-lg mb-2">{recipe.name}</h2>
                <button className="text-sm text-gray-700 bg-white px-3 py-1 rounded-full hover:bg-gray-200 transition-colors" onClick={() => toggleFavorite(pokemon)}>
                  Retirer des favoris
                </button>
                <h4 className="text-sm text-gray-800 mt-2">ID: {recipe.id}</h4>
                <h4 className="text-sm text-gray-800">Type: {recipe.type}</h4>
                <h4 className="text-sm text-gray-800">HP: {recipe.hp}</h4>
                <h4 className="text-sm text-gray-800">Height: {recipe.height}</h4>
                <h4 className="text-sm text-gray-800">Weight: {recipe.weight}</h4>

                


                <button
                  onClick={() => toggleFavorite(recipe)}
                  className="absolute top-2 right-2 text-xl hover:scale-110 transition-transform"
                >
                  <FaHeart color="red" size={24} />
                </button>
              </div>
            );
          })}
        </div>
      )}
    </main>
  );
}