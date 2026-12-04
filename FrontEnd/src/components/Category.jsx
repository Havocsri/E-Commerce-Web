import { Link } from "react-router-dom";
import image1 from "../assets/image1.png"
import image2 from "../assets/image2.png";
import image3 from "../assets/image3.png";
import image4 from "../assets/image4.png";
import image5 from "../assets/image5.png";
function Category() {

  // Store category details
  const categories = [
    {
      name: "Men's Clothing",
      image: image1
    },
    {
      name: "Women's Clothing",
      image: image2
    },
    {
      name: "Electronics",
      image: image3
    },
    {
      name: "Women's Handbags",
      image: image4
    },
    {
      name: "Footwear",
      image: image5
    }
  ];

  return (
    <section className="px-4 py-10 md:px-8 lg:px-10 lg:py-12">

      <h2 className="mb-8 text-center text-3xl font-bold text-gray-900">
        Shop By Category
      </h2>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-5 lg:grid-cols-5 lg:gap-6">

        {categories.map((category, index) => (

          <Link
            to={`/products?category=${encodeURIComponent(category.name)}`}
            key={index}
            className="overflow-hidden rounded-lg shadow-md"
          >

            <img
              src={category.image}
              alt={category.name}
              className="h-40 w-full object-cover md:h-48 lg:h-52"
            />

            <h3 className="py-4 text-center font-semibold text-gray-800">
              {category.name}
            </h3>

          </Link>

        ))}

      </div>

    </section>
  );
}

export default Category;
