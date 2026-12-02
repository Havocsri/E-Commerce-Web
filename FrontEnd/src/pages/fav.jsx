
import { useEffect, useState } from "react";
import API from "../api/api";

function Favorites() {
    const [favorites, setFavorites] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [removeError, setRemoveError] = useState("");
    // Get favorite products from backend
    useEffect(() => {
        const getFavorites = async () => {
            setError("");
            try {
                // await new Promise((resolve) => setTimeout(resolve, 3000));
                const response = await API.get("/favorites");

                setFavorites(response.data);
            } catch (error) {
                setError(
                    error.response?.data?.message || "Failed to load favorites"
                );
            } finally {
                setLoading(false);
            }
        };

        getFavorites();
    }, []);

    // Remove product from favorites
    const handleRemoveFavorite = async (productId) => {
        try {
            setRemoveError("");

            await API.post(`/favorites/${productId}`);

            setFavorites(
                favorites.filter((product) => product._id !== productId)
            );

        } catch (error) {
            setRemoveError(
                error.response?.data?.message || "Failed to remove favorite"
            );
        }
    };
    
    // Loading
    if (loading) {
        return (
            <div className="min-h-screen flex justify-center items-center">
                <p>Loading favorites...</p>
            </div>
        );
    }

    // Error
    if (error) {
        return (
            <div className="min-h-screen flex justify-center items-center">
                <p className="text-red-500">{error}</p>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 px-4 sm:px-8 lg:px-16 py-10">

            <h1 className="text-2xl sm:text-3xl font-bold mb-2">
                My Favorites
            </h1>

            <p className="text-gray-500 mb-8">
                Your favorite products
            </p>
            {removeError && (
                <p className="text-red-500 text-sm mb-4 text-center">
                    {removeError}
                </p>
            )}
            {/* Empty Favorites */}
            {favorites.length === 0 ? (
                <div className="text-center py-20">
                    <h2 className="text-xl font-semibold mb-2">
                        No Favorites Yet
                    </h2>

                    <p className="text-gray-500">
                        Add products to your favorites to see them here.
                    </p>
                </div>
            ) : (

                /* Favorite Products */
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">

                    {favorites.map((product) => (
                        <div
                            key={product._id}
                            className="bg-white rounded-xl shadow-sm overflow-hidden"
                        >

                            {/* Product Image */}
                            <div className="h-64 bg-gray-100 relative">
                                {product.originalPrice > product.price && (
                                    <span className="absolute top-3 left-3 bg-red-500 text-white text-xs font-semibold px-2.5 py-1 rounded-md">
                                        {product.discount}% OFF
                                    </span>
                                )}
                                <img
                                    src={product.images?.[0]}
                                    alt={product.name}
                                    className="w-full h-full object-contain p-4"
                                />
                            </div>

                            {/* Product Details */}
                            <div className="p-4">

                                <h3 className="font-semibold text-gray-900">
                                    {product.name}
                                </h3>

                                <p className="text-sm text-gray-500 mt-1">
                                    {product.category}
                                </p>

                                <div className="flex items-center gap-2 mt-3">

                                    <span className="font-bold text-lg">
                                        ₹{product.price}
                                    </span>

                                    {product.originalPrice > product.price && (
                                        <span className="text-gray-400 line-through text-sm">
                                            ₹{product.originalPrice}
                                        </span>
                                    )}

                                </div>

                                {/* Remove Button */}
                                <button
                                    onClick={() =>
                                        handleRemoveFavorite(product._id)
                                    }
                                    className="w-full mt-4 border border-red-500 text-red-500 py-2 rounded-lg hover:bg-red-500 hover:text-white transition"
                                >
                                    Remove from Favorites
                                </button>

                            </div>
                        </div>
                    ))}

                </div>
            )}

        </div>
    );
}

export default Favorites;
