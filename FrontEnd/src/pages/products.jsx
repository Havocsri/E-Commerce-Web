
import { useEffect, useState } from "react";
import API from "../api/api";

function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await API.get("/products");

        setProducts(response.data);
      } catch (error) {
        setError("Failed to load products");
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) {
    return <p>Loading products...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

    const handleFavorite = (productId) => {
  setFavorites((prevFavorites) => {
    if (prevFavorites.includes(productId)) {
      return prevFavorites.filter((id) => id !== productId);
    }

    return [...prevFavorites, productId];
  });
};
 
return (
  <div className="min-h-screen bg-gray-50 py-10">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

      {/* Page Heading */}
      <div className="mb-8  " >
        <h1 className="text-3xl font-bold text-gray-900 flex justify-center items-center">
          Explore Our Collection
        </h1>
        <p className="text-gray-500 mt-2 flex justify-center items-center">
          Discover products made for your style.
        </p>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">

        {products.map((product) => (
          <div
            key={product._id}
            className="group bg-white rounded-xl overflow-hidden border border-gray-200 hover:shadow-lg transition duration-300"
          >

            {/* Image Section */}
            <div className="relative bg-gray-100 h-52 sm:h-64 p-4">

              <img
                src={product.images?.[0]}
                alt={product.name}
                className="w-full h-full object-contain group-hover:scale-105 transition duration-300"
              />

              {/* Discount Badge */}
              {product.discount > 0 && (
                <span className="absolute top-3 left-3 bg-red-500 text-white text-xs font-semibold px-2 py-1 rounded">
                  {product.discount}% OFF
                </span>
              )}

              {/* Favorite Button */}
              <button
  onClick={() => handleFavorite(product._id)}
  className="absolute top-3 right-3 bg-white rounded-full p-2 shadow hover:scale-110 transition"
>
  <span className="text-xl">
    {favorites.includes(product._id) ? "♥" : "♡"}
  </span>
</button>

            </div>

            {/* Product Details */}
            <div className="p-4">

              <h2 className="text-sm sm:text-base font-semibold text-gray-800 line-clamp-2 min-h-10">
                {product.name}
              </h2>

              {/* Price Section */}
              <div className="flex items-center gap-2 mt-3 flex-wrap">

                <span className="text-lg font-bold text-gray-900">
                  ₹{product.price}
                </span>

                {product.originalPrice > product.price && (
                  <span className="text-sm text-gray-400 line-through">
                    ₹{product.originalPrice}
                  </span>
                )}

              </div>

              {/* Add to Cart */}
              <button
                onClick={() => console.log("Add to cart:", product._id)}
                className="w-full mt-4 bg-black text-white py-2.5 rounded-lg text-sm font-medium hover:bg-gray-800 transition"
              >
                Add to Cart
              </button>

            </div>
          </div>
        ))}

      </div>
    </div>
  </div>
);

}

export default Products;
