
import { useEffect, useState } from "react";
import API from "../api/api";
import { useNavigate } from "react-router-dom";

function Cart() {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  
  // Load cart products
  useEffect(() => {
    const loadCart = async () => {
      try {
         setError("");
        const response = await API.get("/cart");
        // console.log("Product Details:", response.data[0]);
        // console.log("Price:", response.data[0]?.price);
        // console.log("Original Price:", response.data[0]?.originalPrice);
        // console.log("Discount:", response.data[0]?.discount);
        setCartItems(response.data);
      } catch (error) {
        setError(
          error.response?.data?.message || "Failed to load cart"
        );
      } finally {
        setLoading(false);
      }
    };

    loadCart();
  }, []);

  // Update product quantity
  const updateQuantity = async (productId, newQty) => {
    try {
       setError("");
      await API.put(`/cart/${productId}`, {
        qty: newQty,
      });

      const response = await API.get("/cart");
      setCartItems(response.data);
    } catch (error) {
      setError(
      error.response?.data?.message || "Quantity update failed"
    );
    }
  };

  // Remove product
  const removeProduct = async (productId) => {
    try {
       setError("");
      await API.delete(`/cart/${productId}`);

      const response = await API.get("/cart");
      setCartItems(response.data);
    } catch (error) {
      setError(
      error.response?.data?.message || "Failed to remove product"
    );
    }
  };

  // Calculate total price
  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.qty,
    0
  );

  // Calculate original price
  const originalTotal = cartItems.reduce(
    (total, item) =>
      total + (item.originalPrice || item.price) * item.qty,
    0
  );

  // Calculate total discount
  const totalDiscount = originalTotal - totalPrice;

  // Calculate total items
  const totalItems = cartItems.reduce(
    (total, item) => total + item.qty,
    0
  );

  if (loading) {
    return (
      <p className="min-h-screen  flex justify-center items-center">
        Loading cart...
      </p>
    );
  }

  if (error) {
    return (
      <p className="min-h-screen text-red-500 flex items-center justify-center">
        {error}
      </p>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-6xl mx-auto">

        <h1 className="text-3xl font-bold text-gray-900 mb-8">
          My Cart
        </h1>
{error && (
  <p className="text-red-500 text-sm mb-4">
    {error}
  </p>
)}
        {cartItems.length === 0 ? (
          <div className="bg-white rounded-xl p-10 text-center">
            <h2 className="text-xl font-semibold">
              Your cart is empty
            </h2>

            <p className="text-gray-500 mt-2">
              Add some products to your cart.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

            {/* Cart Products */}
            <div className="lg:col-span-2 space-y-4">

              {cartItems.map((item) => (
                <div
                  key={item._id}
                  className="bg-white rounded-xl p-4 flex gap-4 shadow-sm"
                >

                  {/* Product Image */}
                  <img
                    src={item.images?.[0]}
                    alt={item.name}
                    className="w-28 h-32 object-contain bg-gray-100 rounded-lg"
                  />

                  {/* Product Details */}
                  <div className="flex-1">

                    <h2 className="font-semibold text-gray-800">
                      {item.name}
                    </h2>

                    {/* Product Price */}
                    <div className="mt-2">

                      {item.originalPrice > item.price && (
                        <div className="flex items-center gap-2 mt-1">

                          <p className="line-through text-gray-400 text-sm">
                            ₹{item.originalPrice}
                          </p>

                          <p className="text-green-600 text-sm font-medium">
                            {item.discount}% OFF
                          </p>

                        </div>
                      )}

                    </div>

                    {/* Quantity Buttons */}
                    <div className="flex items-center gap-3 mt-4">

                      <button
                        onClick={() =>
                          updateQuantity(item._id, item.qty - 1)
                        }
                        className="border rounded px-3 py-1 cursor-pointer "
                      >
                        -
                      </button>

                      <span>{item.qty}</span>

                      <button
                        onClick={() =>
                          updateQuantity(item._id, item.qty + 1)
                        }
                        
                        className="border rounded px-3 py-1 cursor-pointer"
                      >
                        +
                      </button>

                    </div>

                    {/* Remove Button */}
                    <button
                      onClick={() => removeProduct(item._id)}
                      className="text-red-500 text-sm mt-3 hover:underline"
                    >
                      Remove
                    </button>

                  </div>

                </div>
              ))}

            </div>

            {/* Order Summary */}
            <div className="bg-white rounded-xl p-6 shadow-sm h-fit">

              <h2 className="text-xl font-bold mb-5">
                Order Summary
              </h2>

              <div className="flex justify-between mb-4">
                <span>Total Items</span>
                <span>{totalItems}</span>
              </div>

              <div className="flex justify-between mb-4">
                <span>Original Price</span>
                <span>₹{originalTotal}</span>
              </div>

              <div className="flex justify-between mb-4 text-green-600">
                <span>Discount</span>
                <span>- ₹{totalDiscount}</span>
              </div>

              <div className="border-t pt-4 flex justify-between mb-5">
                <span className="font-semibold">
                  Total Price
                </span>

                <span className="font-bold">
                  ₹{totalPrice}
                </span>
              </div>

                <button
                onClick={() => navigate("/checkout")}
                className="w-full bg-black text-white py-3 rounded-lg hover:bg-gray-800"
              >
                Proceed to Checkout 
              </button>

            </div>

          </div>
        )}

      </div>
    </div>
  );
}

export default Cart;
