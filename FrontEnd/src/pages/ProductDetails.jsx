
import { useEffect, useState } from "react";
import { useParams,useNavigate} from "react-router-dom";
import API from "../api/api";
import { toast } from "react-toastify";

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedImage, setSelectedImage] = useState(0);

     // Store selected favorite product IDs
    const [favorites, setFavorites] = useState([]);
    
  const [favoriteError, setFavoriteError] = useState("");

  // Fetch product details
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await API.get(`/products/${id}`);
        setProduct(response.data);
      } catch {
        setError("Failed to load product details");
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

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
         ( error.response?.data?.message || "Failed to update favorites"
        ));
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

    
  if (loading) {
    return <p className="text-center py-20">Loading product...</p>;
  }

  if (error) {
    return <p className="text-center text-red-500 py-20">{error}</p>;
  }

  if (!product) {
    return <p className="text-center py-20">Product not found</p>;
  }

  return (
    <div className="min-h-screen bg-gray-50 py-10">
      <div className="max-w-6xl mx-auto px-4">

        {favoriteError && (
          <p className="text-red-500 text-sm mb-4 text-center">
              {favoriteError}
          </p>
        )}
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 bg-white p-5 sm:p-8 rounded-xl">

          {/* Product Images */}
          <div>
            <div className="bg-gray-100 relative rounded-xl h-96 flex items-center justify-center">
              <img
                src={product.images[selectedImage]}
                alt={product.name}
                className="w-full h-full object-contain"
                          />
                          <button
                        type="button"
                         onClick={(event) => {
                          event.stopPropagation();
                          handleFavorite(product._id);
                         }}

                        className="absolute top-3 right-3 bg-white rounded-full p-2 shadow hover:scale-110 cursor-pointer  transition"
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

            <div className="flex gap-4 mt-4">
              {product.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`w-20 h-20 rounded-lg border-2 p-1 ${
                    selectedImage === index
                      ? "border-black"
                      : "border-gray-200"
                  }`}
                >
                  <img
                    src={image}
                    className="w-full h-full object-contain "
                    
                  />
                      
                </button>
              ))}
            </div>
          </div>

          {/* Product Information */}
          <div>

            <p className="text-sm text-gray-500">
              {product.brand} / {product.category}
            </p>

            <h1 className="text-2xl sm:text-3xl font-bold mt-3">
              {product.name}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-2 mt-4">
              <span className="text-yellow-500">★</span>
              <span className="font-medium">{product.rating}</span>
              <span className="text-sm text-gray-500">
                ({product.numberOfReviews} Reviews)
              </span>
            </div>

            {/* Price */}
            <div className="flex items-center gap-3 mt-6 flex-wrap">
              <span className="text-3xl font-bold">
                ₹{product.price}
              </span>

              <span className="text-gray-400 line-through">
                ₹{product.originalPrice}
              </span>

              <span className="text-green-600 font-semibold">
                {product.discount}% OFF
              </span>
            </div>

            <hr className="my-6" />

            {/* Description */}
            <h2 className="font-semibold mb-2">Product Description</h2>

            <p className="text-gray-600 text-sm leading-6">
              {product.description}
            </p>

            {/* Color */}
            <div className="mt-6">
              <p className="font-semibold">
                Color: <span className="font-normal">{product.color}</span>
              </p>
            </div>

            {/* Material */}
            <div className="mt-4">
              <p className="font-semibold">
                Material: <span className="font-normal">{product.material}</span>
              </p>
            </div>

           

            {/* Stock */}
            <p className="mt-6 text-sm">
              {product.stock > 0 ? (
                <span className="text-green-600">
                  In Stock ({product.stock} available)
                </span>
              ) : (
                <span className="text-red-500">Out of Stock</span>
              )}
            </p>

            <div className="flex gap-4">
             <button
                        type="button"
                        onClick={() => handleAddToCart(product._id)}
                        className="w-50 mt-4 bg-black text-white py-2.5 rounded-lg text-xs sm:text-sm font-medium hover:bg-gray-800 transition"
                      >
                        Add to Cart
            </button>
             <button
                        type="button"
                        onClick={() => navigate("/checkout", {
                          state: {
                          buyNowProduct: product,
                          qty: 1,
                          },
                         })}
                        className="w-50 mt-4 bg-black text-white py-2.5 text-center rounded-lg text-xs sm:text-sm font-medium hover:bg-gray-800 transition"
                      >
                        Buy Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
