export default function Sidebar() {
  const categories = [
    "Milks & Dairies",
    "Clothing",
    "Pet Foods",
    "Baking material",
    "Fresh Fruit",
  ];

  const trendingItems = [
    {
      title: "Chen Cardigan",
      price: "$99.50",
      image: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518",
    },
    {
      title: "Chen Sweater",
      price: "$89.50",
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff",
    },
    {
      title: "Colorful Jacket",
      price: "$25",
      image: "https://images.unsplash.com/photo-1495521821757-a1efb6729352",
    },
    {
      title: "Lorem, ipsum",
      price: "$25",
      image: "https://images.unsplash.com/photo-1552062407-c551eeda4bbb",
    },
  ];

  const tags = ["Cabbage", "Broccoli", "Carrot", "Salad", "Tomato"];

  return (
    <aside className="space-y-8">
    
      <div className="bg-white rounded-2xl p-6 shadow-sm">
        <h3 className="text-xl font-bold mb-6">Category</h3>

        <div className="space-y-3">
          {categories.map((item) => (
            <div
              key={item}
              className="flex justify-between items-center border border-gray-200 rounded-xl px-4 py-3 hover:bg-gray-50"
            >
              <span className="text-gray-700">{item}</span>
              <span className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded-full font-medium">
                2
              </span>
            </div>
          ))}
        </div>
      </div>

    
      <div className="bg-white rounded-2xl p-6 shadow-sm">
        <h3 className="text-xl font-bold mb-6">Trending Now</h3>

        <div className="space-y-4">
          {trendingItems.map((item) => (
            <div key={item.title} className="flex gap-3">
              <img
                src={item.image}
                alt={item.title}
                className="w-16 h-16 rounded-lg object-cover"
              />
              <div>
                <p className="font-semibold text-gray-800 text-sm">
                  {item.title}
                </p>
                <p className="text-green-600 font-bold text-sm">{item.price}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

    
      <div className="bg-white rounded-2xl p-6 shadow-sm">
        <h3 className="text-xl font-bold mb-6">Gallery</h3>

        <div className="grid grid-cols-3 gap-3">
          {[1, 2, 3, 4, 5, 6].map((item) => (
            <img
              key={item}
              src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c"
              alt="gallery"
              className="rounded-lg h-20 w-full object-cover hover:opacity-90 transition"
            />
          ))}
        </div>
      </div>

      
      <div className="bg-white rounded-2xl p-6 shadow-sm">
        <h3 className="text-xl font-bold mb-6">Popular Tags</h3>

        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className="bg-gray-100 text-gray-700 px-3 py-2 rounded-full text-sm hover:bg-green-100 hover:text-green-700 transition cursor-pointer"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </aside>
  );
}