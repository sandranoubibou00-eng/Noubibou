import SidebarComponent from "@/component/SidebarComponent";
import BlogGridComponent from "@/component/BlogCardComponent";
import Newsletter from "@/component/NewsletterComponent";
import { recipes } from "@/utils/data";
import Link from "next/link";

export default function Home() {
  return (
    <main>
      <div className="max-w-7xl mx-auto px-6">
        <section className="grid lg:grid-cols-4 gap-8 mt-12">
          <div className="lg:col-span-3">
            <BlogGridComponent recipes={recipes} />
          </div>
          <div className="min-h-screen bg-white">

    
      <section className="h-screen flex flex-col items-center justify-center text-center px-6 bg-orange-50">
        
        <h1 className="text-5xl font-bold text-gray-800 mb-6">
          Delicious Food Recipes
        </h1>

        <p className="text-gray-600 text-lg max-w-2xl mb-8">
          Discover healthy and delicious recipes from around the world.
        </p>

      
        <Link href="/contact">
          <button className="bg-orange-500 hover:bg-orange-600 transition-all duration-300 text-white px-8 py-4 rounded-full text-lg shadow-lg">
            Contact-nous 
          </button>
        </Link>
        {recipes.slice(0,3).map((recipe) => (
  <div key={recipe.id}>
    <img src={recipe.image} alt={recipe.title} />
    <h1>{recipe.title}</h1>
  </div>
))}

      </section>
      </div>


          <SidebarComponent />
        </section>

        <Newsletter />
      </div>
      
    </main>
  );


}