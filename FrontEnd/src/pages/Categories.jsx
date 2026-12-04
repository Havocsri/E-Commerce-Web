import { Link } from "react-router-dom";
import image1 from "../assets/image1.png";
import image2 from "../assets/image2.png";
import image3 from "../assets/image3.png";
import image4 from "../assets/image4.png";
import image5 from "../assets/image5.png";
import image from "../assets/image.png";
const categories = [
  { name: "Men's Clothing", image: image1 },
  { name: "Women's Clothing", image: image2 },
  { name: "Electronics", image: image3 },
  { name: "Women's Handbags", image: image4 },
    { name: "Footwear", image: image5 },
  { name: "Kids Toys", image: image },
];

function Categories() {
  return (
    <main className="min-h-screen bg-gray-50 py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <header className="mb-8 text-center sm:mb-10">
          <h1 className="text-3xl font-bold text-gray-900">
            Shop by Category
          </h1>
          <p className="mt-2 text-gray-500">
            Find something you’ll love.
          </p>
        </header>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5 lg:gap-6">
          {categories.map((category) => (
            <Link
              to={`/products?category=${encodeURIComponent(category.name)}`}
              key={category.name}
              className="group overflow-hidden rounded-xl border border-gray-200 bg-white transition hover:shadow-md"
            >
              <div className="h-40 overflow-hidden bg-gray-100 sm:h-52">
                <img
                  src={category.image}
                  alt={category.name}
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                />
              </div>

              <div className="p-4 text-center">
                <h2 className="font-semibold text-gray-900">
                  {category.name}
                </h2>
                <span className="mt-1 inline-block text-sm text-gray-500">
                  Explore products
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}

export default Categories;