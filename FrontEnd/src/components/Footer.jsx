import { Link } from "react-router-dom";


function Footer() {
  return (
    <footer className="bg-gray-900 px-5 py-10 text-white sm:px-8 lg:px-10">

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">

        {/* Website Details */}
        <div>
          <h2 className="mb-4 text-2xl font-bold text-pink-400">
            LAVIRS
          </h2>

          <p className="text-sm leading-6 text-gray-400">
            Find your favorite products at the best prices.
            Shop easily and enjoy your shopping.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="mb-4 font-semibold">Quick Links</h3>

          <div className="flex flex-col gap-3 text-sm text-gray-400">
            <Link to="/" className="hover:text-white">Home</Link>
            <Link to="/products" className="hover:text-white">Products</Link>
            <Link to="/categories" className="hover:text-white">Categories</Link>
          </div>
        </div>

        {/* Customer Service */}
        <div>
          <h3 className="mb-5 font-semibold">Customer Service</h3>

          <div className="flex flex-col gap-3 text-sm text-gray-400">
            <p className="hover:text-white">Contact Us</p>
            <p className="hover:text-white">FAQ</p>
            <p className="hover:text-white">Returns</p>
          </div>
        </div>

      </div>

      {/* Copyright */}
      <div className="mt-10 border-t border-gray-700 pt-5 text-center text-sm text-gray-400">
        © 2026 LAVIRS. All rights reserved.
      </div>

    </footer>
  );
}

export default Footer;
