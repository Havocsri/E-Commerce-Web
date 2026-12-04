import { useEffect, useState } from "react";
import API from "../api/api";
import ProductFilters from "../components/ProductFilters";
import { useSearchParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

function Products() {
  // Store all products fetched from the backend
  const [products, setProducts] = useState([]);

  // Store loading state while fetching products
  const [loading, setLoading] = useState(true);

  // Store error message if API request fails
  const [error, setError] = useState("");

  // Store selected favorite product IDs
  const [favorites, setFavorites] = useState([]);

  // search 
  const [searchParams] = useSearchParams();

  
  const categoryFromUrl = searchParams.get("category") || "All Products";
  const searchQuery = searchParams.get("search") || "";

  // Store selected filter values
  const [selectedCategory, setSelectedCategory] =  useState(categoryFromUrl);
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [selectedDiscount, setSelectedDiscount] = useState("All");
  const [sortBy, setSortBy] = useState("default");

  // Control mobile filter visibility
  const [showFilters, setShowFilters] = useState(false);

  // fav error
  const [favoriteError, setFavoriteError] = useState("");

  const navigate = useNavigate();
  
  // Fetch products when the component loads
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        // Call the products API
        const response = await API.get("/products");
        // Save fetched products in state
        setProducts(response.data);
      } catch  {
        setError("Failed to load products");
      } finally {
        // Stop showing the loading state
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  useEffect(() => {
    const loadFavorites = async () => {
      try {
        const response = await API.get("/favorites");
        const favoriteIds = response.data.map((item) =>
          item._id.toString()
        );
        setFavorites(favoriteIds);
      } catch {
        setFavorites([]);
      }
    };

    loadFavorites();
  }, []);

  // Add or remove a product from backend favorites
 const handleFavorite = async (productId) => {
  try {
    setFavoriteError("");
    const response = await API.post(`/favorites/${productId}`);

    setFavorites(
      response.data.favorites.map((id) => id.toString())
    );

  } catch (error) {
    setFavoriteError(
      error.response?.data?.message || "Failed to update favorites"
    );
  }
};

  // Add product to cart
  const handleAddToCart = async (productId) => {
    try {

      await API.post(`/cart/${productId}`, {
        qty: 1
      });

      toast.success("Added to cart successfully!");


    } catch (error) {
       toast.error(
        error.response?.data?.message || "Failed to add product"
      );
    }
  };

  // Reset all filters to their default values
  const clearFilters = () => {
    setSelectedCategory("All Products");
    setMinPrice("");
    setMaxPrice("");
    setSelectedDiscount("All");
    setSortBy("default");
  };

  // Filter products based on category, price, and discount
  const filteredProducts = products
    .filter((product) => {
      const searchMatch =
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.brand.toLowerCase().includes(searchQuery.toLowerCase());
      
      // Check category match
      const categoryMatch = selectedCategory === "All Products" ||
        product.category === selectedCategory;

      // Check minimum price match
      const minMatch = minPrice === "" ||
        product.price >= Number(minPrice);

      // Check maximum price match
      const maxMatch = maxPrice === "" ||
        product.price <= Number(maxPrice);

      // Check discount match
      const discountMatch = selectedDiscount === "All" ||
        (product.discount || 0) >= Number(selectedDiscount);

      // Include product only when all filters match
      return categoryMatch && minMatch && maxMatch && discountMatch && searchMatch;
    })
    // Sort filtered products
    .sort((a, b) => {
      if (sortBy === "lowToHigh") {
        return a.price - b.price;
      }

      if (sortBy === "highToLow") {
        return b.price - a.price;
      }

      if (sortBy === "newest") {
        return (
          new Date(b.createdAt || 0) -
          new Date(a.createdAt || 0)
        );
      }

      return 0;
    });

  if (loading) {
    return (
      <p className="text-center py-20">
        Loading products...
      </p>
    );
  }

  if (error) {
    return (
      <p className="text-center py-20 text-red-500">
        {error}
      </p>
    );
  }

  return (
    // Page background and spacing
    <div className="min-h-screen bg-gray-50 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page title and description */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 text-center">
            Explore Our Collection
          </h1>

          <p className="text-gray-500 mt-2 text-center">
            Discover products made for your style.
          </p>
        </div>
                <button
                 type="button"
                 onClick={() => setShowFilters((visible) => !visible)}
                 className="mb-4 rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium lg:hidden"
                >
                {showFilters ? "Hide Filters" : "Show Filters"}
                </button>

        {/* Main layout containing filters and product cards */}
        <div className="flex flex-col lg:flex-row gap-8">

          {/* Filter component */}
          <ProductFilters
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            minPrice={minPrice}
            setMinPrice={setMinPrice}
            maxPrice={maxPrice}
            setMaxPrice={setMaxPrice}
            selectedDiscount={selectedDiscount}
            setSelectedDiscount={setSelectedDiscount}
            sortBy={sortBy}
            setSortBy={setSortBy}
            showFilters={showFilters}
            setShowFilters={setShowFilters}
            clearFilters={clearFilters}
          />

        
          {/* Products section */}
          <section id="products-section" className="flex-1 min-w-0">

            {/* Product count and sorting dropdown */}
            <div className="flex flex-wrap justify-between items-center gap-3 mb-5">
              <p className="text-sm text-gray-600">
                Showing{" "}
                <span className="font-semibold">
                  {filteredProducts.length}
                </span>{" "}
                products
              </p>

 
                {favoriteError && (
                  <p className="text-red-500  text-md mb-4">
                      {favoriteError}
                   </p>
                )}

              <select
                value={sortBy}
                onChange={(event) =>
                  setSortBy(event.target.value)
                }
                className="border border-gray-300 rounded-lg px-3 py-2 text-sm bg-white outline-none"
              >
                <option value="default">
                  Sort By: Default
                </option>
                <option value="lowToHigh">
                  Price: Low to High
                </option>
                <option value="highToLow">
                  Price: High to Low
                </option>
                <option value="newest">
                  Newest First
                </option>
              </select>
            </div>

            {/* Show empty state when no products match */}
            {filteredProducts.length === 0 ? (
              <div className="bg-white rounded-xl p-10 text-center">
                <h2 className="text-lg font-semibold text-gray-800">
                  No products found
                </h2>

                <p className="text-gray-500 text-sm mt-2">
                  Try another search or change your filters.
                </p>


              </div>
            ) : (
              // Responsive product card grid
              <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
                {filteredProducts.map((product) => (
                  // Single product card
                  <div
                    key={product._id}
                    className="group bg-white rounded-xl overflow-hidden border border-gray-200 hover:shadow-lg transition duration-300"
                  >
                    <div onClick={() => navigate(`/product/${product._id}`)}
                    className="relative bg-gray-100 h-48 sm:h-60 p-3">
                      <img
                        src={product.images[0]}
                        alt={product.name}
                        className="w-full h-full object-contain group-hover:scale-105 transition duration-300"
                      />

                      {/* Discount badge */}
                      {product.discount > 0 && (
                        <span className="absolute top-3 left-3 bg-red-500 text-white text-xs font-semibold px-2 py-1 rounded">
                          {product.discount}% OFF
                        </span>
                      )}

                      {/* Favorite button */}
                      <button
                        type="button"
                         onClick={(event) => {
                          event.stopPropagation();
                          handleFavorite(product._id);
                         }}

                        className="absolute top-3 right-3 bg-white rounded-full p-2 shadow hover:scale-110 transition"
                      >
                        <span
                          className={`text-xl ${favorites.includes(product._id)
                              ? "text-red-500"
                              : "text-gray-500"
                            }`}
                        >
                          {favorites.includes(product._id)
                            ? "♥"
                            : "♡"}
                        </span>
                      </button>
                    </div>

                    {/* Product name and price */}
                    <div className="p-3 sm:p-4">
                      <h2 className="text-sm sm:text-base font-semibold text-gray-800 line-clamp-2 min-h-10">
                        {product.name}
                      </h2>

                      {/* Current price */}
                      <div className="flex items-center gap-2 mt-3 flex-wrap">
                        <span className="text-base sm:text-lg font-bold text-gray-900">
                          ₹{product.price}
                        </span>

                        {/* Original price shown only when discounted */}
                        {product.originalPrice >
                          product.price && (
                            <span className="text-xs sm:text-sm text-gray-400 line-through">
                              ₹{product.originalPrice}
                            </span>
                          )}
                      </div>

                      {/* Add to cart button */}
                      <button
                        type="button"
                        onClick={() => handleAddToCart(product._id)}
                        className="w-full mt-4 bg-black text-white py-2.5 rounded-lg text-xs sm:text-sm font-medium hover:bg-gray-800 transition"
                      >
                        Add to Cart
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}

export default Products;