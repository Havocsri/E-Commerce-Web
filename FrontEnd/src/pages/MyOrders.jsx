
import { useEffect, useState } from "react";
import API from "../api/api";
import { useNavigate } from 'react-router-dom';

function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  // Fetch logged-in user's orders
  const fetchOrders = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await API.get("/orders/mine");

      setOrders(response.data);
    } catch (error) {
      setError(
        error.response?.data?.message || "Failed to fetch orders"
      );
    } finally {
      setLoading(false);
    }
  };

 useEffect(() => {
  const loadOrders = async () => {
    await fetchOrders();
  };

  loadOrders();
}, []);

  // Loading
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-500">Loading orders...</p>
      </div>
    );
  }

  // Error
  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-red-500">{error}</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-10 sm:px-8">

      <div className="max-w-5xl mx-auto">

         <button
          type="button"
          onClick={() => navigate("/checkout")}
          className="mb-5 text-xl font-medium cursor-pointer  bg-black text-white px-3 py-1 rounded-lg hover:bg-gray-800"
        >
           ← Back to Checkout 
        </button>

        <h1 className="text-2xl font-semibold mb-2">
          My Orders
        </h1>

        <p className="text-gray-500 text-sm mb-8">
          Track and manage your orders
        </p>

        {orders.length === 0 ? (
          <div className="bg-white rounded-xl p-10 text-center">
            <h2 className="text-lg font-medium mb-2">
              No orders yet
            </h2>

            <p className="text-gray-500 text-sm">
              You haven't placed any orders yet.
            </p>
          </div>
        ) : (

          <div className="space-y-5">

            {orders.map((order) => (

              <div
                key={order._id}
                className="bg-white rounded-xl border border-gray-200 p-5"
              >

                {/* Order Header */}
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 border-b pb-4 mb-4">

                  <div>
                    <p className="text-xs text-gray-500">
                      Order ID
                    </p>

                    <p className="text-sm font-medium">
                      #{order._id}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-gray-500">
                      Order Date
                    </p>

                    <p className="text-sm font-medium">
                      {new Date(order.createdAt).toLocaleDateString()}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-gray-500">
                      Order Status
                    </p>

                    <span className={`inline-block mt-1 px-3 py-1 rounded-full text-xs font-medium
                      ${
                        order.status === "Delivered"
                          ? "bg-green-100 text-green-700"
                          : order.status === "Shipped"
                          ? "bg-blue-100 text-blue-700"
                          : order.status === "Cancelled"
                          ? "bg-red-100 text-red-700"
                          : "bg-yellow-100 text-yellow-700"
                      }`}
                    >
                      {order.status}
                    </span>
                  </div>

                </div>

                {/* Ordered Products */}
                <div className="space-y-4">

                  {order.items.map((item, index) => (

                    <div
                      key={index}
                      className="flex items-center gap-4"
                    >

                      <img
                        src={item.images}
                        alt={item.name}
                        className="w-16 h-16 object-cover rounded-lg bg-gray-100"
                      />

                      <div className="flex-1">
                        <h3 className="text-sm font-medium">
                          {item.name}
                        </h3>

                        <p className="text-xs text-gray-500 mt-1">
                          Quantity: {item.qty}
                        </p>
                      </div>

                      <p className="text-sm font-semibold">
                        ₹{item.price * item.qty}
                      </p>

                    </div>

                  ))}

                </div>

                {/* Order Total */}
                <div className="border-t mt-5 pt-4 flex justify-between items-center">

                  <p className="text-sm text-gray-500">
                    Total Amount
                  </p>

                  <p className="text-lg font-semibold">
                    ₹{order.totalPrice}
                  </p>

                </div>

              </div>

            ))}

          </div>

        )}

      </div>

    </div>
  );
}

export default MyOrders;
