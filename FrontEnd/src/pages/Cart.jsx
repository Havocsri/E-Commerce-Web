
import { useEffect, useState } from "react";
import API from "../api/api";

function Cart() {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch cart products
  const fetchCart = async () => {
    try {
      const response = await API.get("/cart");
      console.log("Cart Data:", response.data);

      setCartItems(response.data);
    } catch (error) {
      setError(
        error.response?.data?.message || "Failed to load cart"
      );
    } finally {
      setLoading(false);
    }
  };

 useEffect(() => {
  API.get("/cart")
    .then((response) => {
      setCartItems(response.data);
    })
    .catch((error) => {
      setError(
        error.response?.data?.message || "Failed to load cart"
      );
    })
    .finally(() => {
      setLoading(false);
    });
}, []);useEffect(() => {
  const loadCart = async () => {
    try {
      const response = await API.get("/cart");

      console.log("Cart Data:", response.data);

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
      await API.put(`/cart/${productId}`, {
        qty: newQty,
      });

      fetchCart();
    } catch (error) {
      alert(error.response?.data?.message || "Quantity update failed");
    }
  };

  // Remove product
  const removeProduct = async (productId) => {
    try {
      await API.delete(`/cart/${productId}`);
      fetchCart();
    } catch {
      alert("Failed to remove product");
    }
  };

  // Calculate total price
  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.qty,
    0
  );

  if (loading) {
    return <p className="text-center py-20">Loading cart...</p>;
  }

  if (error) {
    return <p className="text-center py-20 text-red-500">{error}</p>;
  }

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-6xl mx-auto">

        <h1 className="text-3xl font-bold text-gray-900 mb-8">
          My Cart
        </h1>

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

                    <p className="text-lg font-bold mt-2">
                      ₹{item.price}
                    </p>

                    {/* Quantity Buttons */}
                    <div className="flex items-center gap-3 mt-4">
                      <button
                        onClick={() =>
                          updateQuantity(item._id, item.qty - 1)
                        }
                        disabled={item.qty <= 1}
                        className="border rounded px-3 py-1 disabled:opacity-40"
                      >
                        -
                      </button>

                      <span>{item.qty}</span>

                      <button
                        onClick={() =>
                          updateQuantity(item._id, item.qty + 1)
                        }
                        disabled={item.qty >= item.stock}
                        className="border rounded px-3 py-1 disabled:opacity-40"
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

                  {/* Subtotal */}
                  <div className="font-semibold">
                    ₹{item.price * item.qty}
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
                <span>
                  {cartItems.reduce(
                    (total, item) => total + item.qty,
                    0
                  )}
                </span>
              </div>

              <div className="flex justify-between mb-5">
                <span>Total Price</span>
                <span className="font-bold">
                  ₹{totalPrice}
                </span>
              </div>

              <button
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
