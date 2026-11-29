
import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="bg-pink-50 px-10 py-20">

      <div className="mx-auto flex max-w-7xl items-center justify-between">

        {/* Left Content */}
        <div className="max-w-lg">

          <h1 className="text-5xl font-bold text-gray-900">
            Discover Your
            <span className="text-pink-500"> Style</span>
          </h1>

          <p className="mt-5 text-lg text-gray-600">
            Find the best products for your everyday style.
            Shop your favorites at the best prices.
          </p>

          <Link
            to="/products"
            className="mt-8 inline-block rounded-lg bg-pink-500 px-6 py-3 text-white hover:bg-pink-600"
          >
            Shop Now
          </Link>

        </div>

        {/* Right Image */}
        <div>
          <img
            src=""
            alt="Fashion products"
            className="w-125 rounded-lg"
          />
        </div>

      </div>

    </section>
  );
}

export default Hero;
