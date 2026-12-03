
import { Link,useNavigate } from "react-router-dom";
import { FiSearch, FiShoppingCart, FiUser,FiHeart } from "react-icons/fi";
import { useState ,useEffect} from "react";
import API from "../api/api";

function NavBar() {

    const [search, setSearch] = useState("");
  const navigate = useNavigate();
  // State to control search suggestions visibility
  const [showSuggestions, setShowSuggestions] = useState(false);
  // Store all products fetched from the database
   const [allProducts, setAllProducts] = useState([]);

   // Search product
  const handleSearch = (e) => {
    e.preventDefault();

    const searchValue = search.trim();

    if (!searchValue) {
      return;
    }
    setShowSuggestions(false);
    navigate(`/products?search=${encodeURIComponent(searchValue)}`);
  };

   // Fetch products for search suggestions
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await API.get("/products");

        setAllProducts(
          response.data.products || response.data
        );
      } catch (error) {
         console.log("Failed to fetch products:", error);
      }
    };

    fetchProducts();
  }, []);

 // Filter matching products
  const suggestions = allProducts.filter((product) => {
    const searchText = search.trim().toLowerCase();

    return (
      searchText &&
      (
        (product.name || "").toLowerCase().includes(searchText) ||
        (product.category || "").toLowerCase().includes(searchText) ||
        (product.brand || "").toLowerCase().includes(searchText)
      )
    );
  }).slice(0, 3);

   // Click suggestion
  const handleSuggestionClick = (productName) => {
    setSearch("");

    navigate(
      `/products?search=${encodeURIComponent(productName)}`
    );
  };

  // Handle profile icon click
const handleUserClick = async () => {
  try {
    const response = await API.get("/auth/profile");

    // Navigate based on user role
    if (response.data.isAdmin === true) {
      navigate("/admin");
    } else {
      navigate("/profile");
    }

  } catch {
    navigate("/login");
  }
};

  return (
    <nav className="bg-white flex ">
     <div className="mx-auto flex flex-wrap max-w-7xl justify-between gap-4 px-6 py-4 md:flex-nowrap md:justify-center md:gap-20">

        {/* Logo */}
        <Link
          to="/"
         className="order-1 mt-1 text-2xl font-bold text-pink-400 transition md:order-0"
        >
          LAV<span className="text-blue-900">IRS</span>
        </Link>

        {/* Navigation Links */}
        <div className="hidden items-center gap-8 md:flex">

          <Link
            to="/"
            className="border-b-2 border-transparent font-medium text-gray-600 transition hover:border-red-600 hover:text-red-600"
          >
            Home
          </Link>

          <Link
            to="/categories"
            className="border-b-2 border-transparent font-medium text-gray-600 transition hover:border-red-600 hover:text-red-600"
          >
            Categories
          </Link>

        </div>

        {/* Search */}
        <form onSubmit={handleSearch} className="relative order-3 flex h-10 w-full items-center  gap-4 rounded-lg bg-gray-200 px-3 py-2 md:order-0 md:w-84">

          <input
            type="text"
            placeholder="Search..."
            // Show suggestions when the search input is focused
            onFocus={() => setShowSuggestions(true)}
            onKeyDown={(event) => {
              if (event.key == "Enter") {
                handleSearch();
              }
            }}
            className="w-40 bg-transparent pl-7 text-gray-600 placeholder:text-gray-400 focus:outline-none"
            value={search}
            // Show suggestions and update search text while typing
            onChange={(e) => {
              setShowSuggestions(true);
              setSearch(e.target.value)
            }}
          />
         
          <FiSearch className="absolute left-3 text-gray-500" />
          
           {/* Search Suggestions */}
          {showSuggestions &&search.trim() && (
            <div className="absolute left-0 top-12 z-50 w-full  min-w-72 overflow-hidden rounded-lg border border-gray-200 bg-white shadow-lg">

              {suggestions.length > 0 ? (
                suggestions.map((product) => (
                  <button
                    key={product._id}
                    type="button"
                    onClick={() =>
                      handleSuggestionClick(product.name)
                    }
                    className="block w-full px-4 py-3 text-left text-sm text-gray-700 hover:bg-gray-100"
                  >
                    {product.name}
                  </button>
                ))
              ) : (
                <p className="px-4 py-3 text-sm text-gray-500">
                  No matching products
                </p>
              )}

            </div>
          )}
        </form>

        {/* Icons */}
        <div className="order-2 flex items-center gap-4 md:order-0 md:gap-9">

          <Link
            to="/cart"
            className="relative rounded-full p-2 text-xl text-gray-600 transition hover:bg-purple-100 hover:text-purple-600"
          >
            <FiShoppingCart />

            {/* <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-xs text-white">
              0
            </span> */}
          </Link>
           <Link
            to="/favorites"
            className="rounded-full p-2 text-xl text-gray-600 transition hover:bg-purple-100 hover:text-purple-600"
          >
          <FiHeart ></FiHeart>
          </Link>

          <button
               type="button"
                 onClick={handleUserClick}
                  className="rounded-full p-2 text-xl text-gray-600 transition hover:bg-purple-100 cursor-pointer  hover:text-purple-600"
                >
                <FiUser />
             </button>

        </div>

      </div>
    </nav>
  );
}

export default NavBar;
