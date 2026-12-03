
import { Link , useNavigate} from "react-router-dom";
import API from "../api/api"
import { useState } from "react";
function Admin() {

   const navigate = useNavigate();

  const [error, setError] = useState("");

    // Admin Logout
 const handleLogout = async () => {
  try {
    setError("");

    await API.post("/auth/logout");

    navigate("/login");
  } catch (error) {
    setError(
      error.response?.data?.message || "Logout failed. Please try again."
    );
  }
};

  return (
    <div className="min-h-screen bg-gray-100 p-6 sm:p-8">

      {error && (
        <p className="text-red-500 text-center text-sm mt-3">
           {error}
       </p>
      )}

      {/* Dashboard Heading */}
     <div className="flex justify-between items-center">
      <div>
        <h2 className="text-3xl font-bold text-gray-800">
         Dashboard
        </h2>

        <p className="text-gray-500 mt-2">
           Welcome to Lavirs Admin Panel.
        </p>
      </div>

        {/* Logout Button */}
        <button
          onClick={handleLogout}
          className="bg-red-500 text-white px-5 py-2 rounded-lg hover:bg-red-600 transition"
        >
          Logout
        </button>
      </div>
      {/* Dashboard Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">

        {/* Products */}
        <div className="bg-white p-6 rounded-xl shadow-sm">
          <h3 className="text-gray-500">Products</h3>

          <p className="text-2xl font-bold mt-3">
            Manage Products
          </p>

          <Link
            to="/admin/products"
            className="text-blue-600 text-sm mt-4 inline-block hover:underline"
          >
            View Products →
          </Link>
        </div>

        {/* Orders */}
        <div className="bg-white p-6 rounded-xl shadow-sm">
          <h3 className="text-gray-500">Orders</h3>

          <p className="text-2xl font-bold mt-3">
            Manage Orders
          </p>

          <Link
            to="/admin/orders"
            className="text-blue-600 text-sm mt-4 inline-block hover:underline"
          >
            View Orders →
          </Link>
        </div>

      </div>
    </div>
  );
}

export default Admin;
