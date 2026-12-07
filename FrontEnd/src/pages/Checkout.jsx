
import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import API from "../api/api";

function Checkout() {
  const [cartItems, setCartItems] = useState([]);
  const [shippingAddress, setShippingAddress] = useState("");
  const [loading, setLoading] = useState(true);
  const [placingOrder, setPlacingOrder] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();
  const location = useLocation();

   // Get Buy Now product details
  const buyNowProduct = location.state?.buyNowProduct;
  const buyNowQty = location.state?.qty || 1;

  // Fetch cart products
  useEffect(() => {
    const fetchCart = async () => {
      try {
        setError("");
      // If user clicks Buy Now
        if (buyNowProduct) {
          setCartItems([
            {
              _id: buyNowProduct._id,
              name: buyNowProduct.name,
              price: buyNowProduct.price,
              images: buyNowProduct.images,
              qty: buyNowQty,
            },
          ]);
        } else {
          // Normal cart checkout
          const response = await API.get("/cart");
          setCartItems(response.data);
        }

      } catch (error) {
        setError(
          error.response?.data?.message || "Failed to load cart"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchCart();
  }, [buyNowProduct, buyNowQty]);

  // Calculate total price
  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.qty,
    0
  );

  // Place order
  const handlePlaceOrder = async () => {
    try {
      setError("");

      if (!shippingAddress.trim()) {
        setError("Please enter your shipping address");
        return;
      }

      if (cartItems.length === 0) {
        setError("Your cart is empty");
        return;
      }

      setPlacingOrder(true);

      const items = cartItems.map((item) => ({
        product: item._id,
        qty: item.qty,
      }));

      await API.post("/orders", {
        items,
        shippingAddress,
      });

      navigate("/my-orders");

    } catch (error) {
      setError(
        error.response?.data?.message || "Failed to place order"
      );
    } finally {
      setPlacingOrder(false);
    }
  };

  if (loading) {
    return (
      <p className="min-h-screen flex justify-center items-center">
        Loading checkout...
      </p>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-10">
      <div className="max-w-5xl mx-auto">

         <button
          type="button"
          onClick={() => navigate("/cart")}
          className="mb-5 text-xl font-medium cursor-pointer  bg-black text-white px-3 py-1 rounded-lg hover:bg-gray-800"
        >
          ← Cart 
        </button>

        <h1 className="text-3xl font-bold text-gray-900 mb-8">
          Checkout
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
              Add products before checkout.
            </p>
          </div>
        ) : (

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

            {/* Shipping Address */}
            <div className="bg-white rounded-xl p-6 shadow-sm">

              <h2 className="text-xl font-semibold mb-5">
                Shipping Address
              </h2>

              <textarea
                value={shippingAddress}
                onChange={(e) => setShippingAddress(e.target.value)}
                placeholder="Enter your delivery address"
                rows="5"
                className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:border-black"
              />

              <h3 className="font-semibold mt-6 mb-3">
                Payment Method
              </h3>

              <div className="border rounded-lg p-4">
                <p className="text-sm font-medium">
                  Cash on Delivery
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  Pay when your order is delivered.
                </p>
              </div>

            </div>

            {/* Order Summary */}
            <div className="bg-white rounded-xl p-6 shadow-sm h-fit">

              <h2 className="text-xl font-semibold mb-5">
                Order Summary
              </h2>

              {cartItems.map((item) => (
                <div
                  key={item._id}
                  className="flex items-center gap-3 mb-4"
                >

                  <img
                    src={item.images?.[0]}
                    alt={item.name}
                    className="w-14 h-16 object-contain bg-gray-100 rounded"
                  />

                  <div className="flex-1">
                    <p className="text-sm font-medium">
                      {item.name}
                    </p>

                    <p className="text-xs text-gray-500">
                      Qty: {item.qty}
                    </p>
                  </div>

                  <p className="text-sm font-semibold">
                    ₹{item.price * item.qty}
                  </p>

                </div>
              ))}

              <div className="border-t pt-4 flex justify-between">
                <span className="font-semibold">
                  Total Amount
                </span>

                <span className="font-bold text-lg">
                  ₹{totalPrice}
                </span>
              </div>

              <button
                onClick={handlePlaceOrder}
                disabled={placingOrder}
                className="w-full bg-black text-white py-3 rounded-lg mt-6 hover:bg-gray-800 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {placingOrder ? "Placing Order..." : "Place Order"}
              </button>

            </div>

          </div>
        )}

      </div>
    </div>
  );
}

export default Checkout;
