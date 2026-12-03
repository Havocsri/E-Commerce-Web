
import { useEffect, useState } from "react";
import API from "../api/api";

function AdminOrders() {

  // Store all customer orders from the database
  const [orders, setOrders] = useState([]);

  // Check whether orders are loading
  const [loading, setLoading] = useState(true);

  // Store error messages
  const [error, setError] = useState("");

  // Store the ID of the order currently updating
  const [updatingOrder, setUpdatingOrder] = useState("");


  // Fetch all customer orders from the backend
  const fetchOrders = async () => {
    try {
      setError("");

      const response = await API.get("/orders");

      // Store the fetched orders
      setOrders(response.data);

    } catch (error) {
      setError(
        error.response?.data?.message || "Failed to load orders"
      );
    } finally {
      setLoading(false);
    }
  };


  // Fetch orders automatically when the page opens
  useEffect(() => {
    const load = async () => {
      fetchOrders();
    };

    load();
  }, []);


  // Update the status of a selected order
  const handleStatusChange = async (orderId, status) => {
    try {
      setError("");

      // Show updating state for the selected order
      setUpdatingOrder(orderId);

      // Send the new status to the backend
      await API.put(`/orders/${orderId}/status`, {
        status,
      });

      // Update the changed order in the existing orders list
      setOrders((previousOrders) =>
        previousOrders.map((order) =>
          order._id === orderId
            ? { ...order, status }
            : order
        )
      );

    } catch (error) {
      setError(
        error.response?.data?.message ||
        "Failed to update order status"
      );
    } finally {
      // Stop the updating state
      setUpdatingOrder("");
    }
  };


  return (

    // Main div - Covers the full screen with background and spacing
    <div className="min-h-screen bg-gray-100 px-4 py-8">

      {/* Inner div - Keeps the page content centered with maximum width */}
      <div className="max-w-7xl mx-auto">


        {/* Main page heading */}
        <h1 className="text-3xl font-bold mb-2">
          Manage Orders
        </h1>

        {/* Short description below the heading */}
        <p className="text-gray-500 mb-6">
          View and manage customer orders
        </p>


        {/* Display error message when an API request fails */}
        {error && (
          <p className="bg-red-100 text-red-600 p-3 rounded-lg mb-5">
            {error}
          </p>
        )}


        {/* Main white container - Holds the complete orders section */}
        <div className="bg-white rounded-xl shadow overflow-hidden">


          {/* Section heading - Displays the total number of orders */}
          <h2 className="text-xl font-semibold p-6">
            All Orders ({orders.length})
          </h2>


          {/* Show loading message while fetching orders */}
          {loading ? (

            <p className="p-6 text-gray-500">
              Loading orders...
            </p>

          ) : orders.length === 0 ? (

            // Show this message when there are no orders
            <p className="p-6 text-center text-gray-500">
              No orders found
            </p>

          ) : (

            // Inner div - Makes the orders table scrollable on small screens
            <div className="overflow-x-auto">


              {/* Table - Displays all customer order information */}
              <table className="w-full text-left">


                {/* Table heading section - Contains column names */}
                <thead className="bg-gray-100">

                  {/* Table heading row */}
                  <tr>

                    <th className="p-4">Order ID</th>
                    <th className="p-4">Customer</th>
                    <th className="p-4">Items</th>
                    <th className="p-4">Total</th>
                    <th className="p-4">Date</th>
                    <th className="p-4">Status</th>

                  </tr>
                </thead>


                {/* Table body - Displays all orders from the database */}
                <tbody>

                  {/* Loop through each order and create a table row */}
                  {orders.map((order) => (

                    // One table row for each customer order
                    <tr key={order._id} className="border-t">


                      {/* Display the last 6 characters of the order ID */}
                      <td className="p-4 text-sm">
                        #{order._id.slice(-6)}
                      </td>


                      {/* Customer column - Displays customer name and email */}
                      <td className="p-4">

                        <p className="font-medium">
                          {order.user?.name || "Customer"}
                        </p>

                        <p className="text-xs text-gray-500">
                          {order.user?.email}
                        </p>

                      </td>


                      {/* Items column - Displays products in this order */}
                      <td className="p-4">

                        {/* Loop through all products in the selected order */}
                        {order.items?.map((item, index) => (

                          <p
                            key={index}
                            className="text-sm mb-1"
                          >
                            {item.name} × {item.qty}
                          </p>

                        ))}

                      </td>


                      {/* Total column - Displays the order amount */}
                      <td className="p-4 font-medium">
                        ₹{order.totalPrice}
                      </td>


                      {/* Date column - Displays the order creation date */}
                      <td className="p-4 text-sm">
                        {new Date(
                          order.createdAt
                        ).toLocaleDateString("en-IN")}
                      </td>


                      {/* Status column - Allows admin to change order status */}
                      <td className="p-4">

                        <select
                          value={order.status}

                          // Disable the dropdown while this order is updating
                          disabled={updatingOrder === order._id}

                          // Call the status update function when an option changes
                          onChange={(e) =>
                            handleStatusChange(
                              order._id,
                              e.target.value
                            )
                          }

                          className="border rounded-lg px-3 py-2 text-sm outline-none cursor-pointer focus:border-black disabled:opacity-50"
                        >

                          {/* Available order status options */}
                          <option value="Pending">
                            Pending
                          </option>

                          <option value="Shipped">
                            Shipped
                          </option>

                          <option value="Delivered">
                            Delivered
                          </option>

                        </select>


                        {/* Display updating message while the API request runs */}
                        {updatingOrder === order._id && (
                          <p className="text-xs text-gray-500 mt-1">
                            Updating...
                          </p>
                        )}

                      </td>

                    </tr>
                  ))}

                </tbody>

              </table>

            </div>
          )}

        </div>

      </div>

    </div>
  );
}

export default AdminOrders;
