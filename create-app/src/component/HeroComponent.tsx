"use client";

import Image from "next/image";
import { FaHeart } from "react-icons/fa";
import { useFavorite}  from "@/utils/data";
import { recipes } from "@/utils/data";
import { useState } from "react";

type recipes = {
  id: number;
  name: string;
  image: string;
  type: string;
};
type Item = {
  id: number;
  name: string;
  image: string;
  type: string;
};

const [favorites, setFavorites] = useState<Item[]>([]);


export const HeroComponent = ({
  recipes,
}: {
  recipes: recipes;
}) => {
  const { addToFavorites, favorites } = useFavorite();

  const isFavorite = favorites.some(
    (fav?: Item) => fav?.id === recipes.id
  );

  return (
    <div className="w-[300px] rounded-3xl overflow-hidden shadow-lg bg-white p-4 relative">

      <button
        onClick={() => addToFavorites(recipes)}
        className="absolute top-4 right-4"
      >
        <FaHeart
          className={`text-2xl ${
            isFavorite
              ? "text-red-500"
              : "text-gray-300"
          }`}
        />
      </button>

      <Image
        src={recipes.image}
        alt={recipes.name}
        width={250}
        height={250}
        className="mx-auto"
      />

      <h1 className="text-2xl font-bold mt-4">
        {recipes.name}
      </h1>

      <p className="text-gray-500">
        {recipes.type}
      </p>
    </div>
  );
};
export default HeroComponent;