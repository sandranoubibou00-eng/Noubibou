import RecipeCard from "./RecipeCardComponent";

type Recipe = {
  id: number;
  title: string;
  category: string;
  image: string;
};

export default function BlogGrid({
  recipes,
}: {
  recipes: Recipe[];
}) {
  return (
    <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
      {recipes.map((recipe) => (
        <RecipeCard
          key={recipe.id}
          title={recipe.title}
          category={recipe.category}
          image={recipe.image}
        />
      ))}
    </div>
  );
}