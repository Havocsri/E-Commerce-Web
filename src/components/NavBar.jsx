import { Link } from "react-router-dom";
import { FiSearch, FiShoppingCart, FiUser, } from "react-icons/fi";

function NavBar() {
  return (
    <nav className="bg-white  flex  shadow-xl">
      <div className="mx-auto flex max-w-7xl justify-center gap-20 px-6 py-4">
        
              {/* Logo */}
             
        <Link
          to="/"
          className="text-2xl   mt-1 font-bold transition text-pink-400 "
        >
          LAV<span className="text-blue-900">IRS</span>
        </Link>

        {/* Navigation Links */}
        <div className="hidden items-center gap-8 md:flex">
          <Link
            to="/"
            className="font-medium text-gray-600 transition border-b-2 border-transparent hover:border-red-600 hover:text-red-600"
          >
            Home
          </Link>

          <Link
            to="/products"
            className="font-medium text-gray-600 transition border-b-2 border-transparent hover:border-red-600 hover:text-red-600"
          >
            Products
          </Link>

          <Link
            to="/categories"
            className="font-medium text-gray-600 transition border-b-2 border-transparent hover:border-red-600 hover:text-red-600"
          >
            Categories
          </Link>

          <Link
            to="/offers"
            className="font-medium text-gray-600 transition  border-b-2 border-transparent  hover:border-red-600 hover:text-red-600"
          >
            Offers
          </Link>
        </div>

        {/* Icons */}
        <div className="flex relative items-center px-3 py-2 h-10 justify-center rounded-lg bg-gray-200 gap-4">
          
                 
                      <input type="text" placeholder="Search..." className="bg-transparent text-gray-600 placeholder:text-gray-400 pl-6 w-xs 
                       focus:outline-none" />
                      <FiSearch className=" absolute left-3 text-gray-500" />
                      
              </div>
            
            <div className="flex items-center  gap-9"> 
          <Link
            to="/cart"
            className="rounded-full p-2 text-xl text-gray-600 transition hover:bg-purple-100 hover:text-purple-600"
          >
                      <FiShoppingCart className="relative">
                          <div className="absolute rounded-full bg-red-500  w-4 h-4 text-black">0</div>
                     </FiShoppingCart> 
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