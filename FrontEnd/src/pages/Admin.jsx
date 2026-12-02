
import { Link } from "react-router-dom";

function Admin() {
  return (
    <div className="min-h-screen bg-gray-100 p-6 sm:p-8">

      {/* Dashboard Heading */}
      <h2 className="text-3xl font-bold text-gray-800">
        Dashboard
      </h2>

      <p className="text-gray-500 mt-2">
        Welcome to ShoEase Admin Panel.
      </p>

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

        {/* Users */}
        <div className="bg-white p-6 rounded-xl shadow-sm">
          <h3 className="text-gray-500">Users</h3>

          <p className="text-2xl font-bold mt-3">
            Manage Users
          </p>

          <Link
            to="/admin/users"
            className="text-blue-600 text-sm mt-4 inline-block hover:underline"
          >
            View Users →
          </Link>
        </div>

      </div>
    </div>
  );
}

export default Admin;
