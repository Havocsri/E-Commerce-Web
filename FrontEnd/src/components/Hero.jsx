import image from "../assets/image6.png"
import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="bg-pink-50 px-5 py-10 md:px-10 md:py-16 lg:py-20">

      <div className="mx-auto flex max-w-7xl flex-col items-center gap-8 md:flex-row md:justify-between">

        {/* Left Content */}
        <div className="max-w-lg text-center md:text-left">

          <h1 className="text-3xl font-bold text-gray-900 md:text-4xl lg:text-5xl">
            Discover Your
            <span className="text-pink-500"> Style</span>
          </h1>

          <p className="mt-5 text-base text-gray-600 md:text-lg">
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
        <div className="w-full md:w-1/2">

          <img
            src={image}
            alt="Fashion products"
            className="mx-auto w-full max-w-125 rounded-lg"
          />

        </div>

      </div>

    </section>
  );
}

export default Hero;
