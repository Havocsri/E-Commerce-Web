import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/api";

function Profile() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();
  const [error, setError] = useState("");
    
  // Get logged-in user details
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await API.get("/auth/profile");
        //console.log("Profile data:", response.data);
        setUser(response.data);
      } catch{
          navigate("/login");
          // console.log("Profile error:", error.response?.data || error.message);
      }
    };

    fetchProfile();
  }, [navigate]);

  // Logout user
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

  if (!user) return <p className="text-center mt-10">Loading...</p>;

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center px-4 py-12">
      {error && (
         <p className="text-red-500 text-sm mt-3">
           {error}
         </p>
        )}

      <div className="bg-white w-full max-w-md rounded-xl shadow p-6">

        <h1 className="text-2xl font-bold mb-6">My Account</h1>

        <div className="border-b pb-5 mb-5">
          <h2 className="text-lg font-semibold">{user.name}</h2>
          <p className="text-gray-500 text-sm">{user.email}</p>
        </div>

        <button
          onClick={() => navigate("/my-orders")}
          className="w-full text-left cursor-pointer py-4 border-b hover:text-gray-600"
        >
          My Orders
        </button>

        <button
          onClick={() => navigate("/checkout")}
          className="w-full text-left cursor-pointer py-4 border-b hover:text-gray-600"
        >
          Checkout
        </button>
              

        <button
          onClick={handleLogout}
          className="w-full text-left py-4 cursor-pointer  text-red-500 hover:text-red-600"
        >
          Logout
        </button>

      </div>
    </div>
  );
}

export default Profile;