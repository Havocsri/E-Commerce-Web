
import { Link,useNavigate } from "react-router-dom";
import { FiSearch, FiShoppingCart, FiUser,FiHeart } from "react-icons/fi";
import { useState } from "react";

function NavBar() {

    const [search, setSearch] = useState("");
    const navigate = useNavigate();


   // Search product
  const handleSearch = (e) => {
    e.preventDefault();

    const searchValue = search.trim();

    if (!searchValue) {
      return;
    }

    navigate(`/products?search=${encodeURIComponent(searchValue)}`);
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
        <form onSubmit={handleSearch} className="relative order-3 flex h-10 w-full items-center justify-center gap-4 rounded-lg bg-gray-200 px-3 py-2 md:order-0 md:w-auto">

          <input
            type="text"
            placeholder="Search..."
            className="w-40 bg-transparent pl-6 text-gray-600 placeholder:text-gray-400 focus:outline-none"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          {/* <button type="submit"> */}
          <FiSearch className="absolute left-3 text-gray-500" />
          {/* </button> */}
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

          <Link
            to="/login"
            className="rounded-full p-2 text-xl text-gray-600 transition hover:bg-purple-100 hover:text-purple-600"
          >
            <FiUser />
          </Link>

        </div>

      </div>
    </nav>
  );
}

export default NavBar;
