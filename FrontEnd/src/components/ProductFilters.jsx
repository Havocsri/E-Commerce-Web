
function ProductFilters({
  selectedCategory,
  setSelectedCategory,
  minPrice,
  setMinPrice,
  maxPrice,
  setMaxPrice,
  selectedDiscount,
  setSelectedDiscount,
  clearFilters,
  showFilters,
}) {
  const categories = [
    "All Products",
    "Men's Clothing",
    "Women's Clothing",
    "Electronics",
    "Women's Handbags",
    "Footwear",
    "Kids Toys"
  ];

    return (
        <>
    <aside
      className={`w-full lg:w-64 shrink-0 ${
        showFilters ? "block" : "hidden"
      } lg:block`}
     >
      <div className="bg-white border border-gray-200 rounded-xl p-5">

        {/* Filter Heading */}
        <div className="flex justify-between items-center mb-5">
          <h2 className="text-lg font-bold text-gray-900">
            Filters
          </h2>

          <button
            onClick={clearFilters}
            className="text-sm text-red-500 hover:underline"
          >
            Clear All
          </button>
        </div>

        {/* Category Filter */}
        <div className="mb-6">
          <h3 className="font-semibold text-gray-800 mb-3">
            Categories
          </h3>

          <div className="space-y-3">
            {categories.map((category) => (
              <label
                key={category}
                className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer"
              >
                <input
                  type="radio"
                  name="category"
                  checked={selectedCategory === category}
                  onChange={() => {
                    setSelectedCategory(category);
                    if (window.innerWidth < 1024) {
                       document
                        .getElementById("products-section")
                        ?.scrollIntoView({ behavior: "smooth" });
                    }
                  }}
                  className="accent-black"
                />

                {category}
              </label>
            ))}
          </div>
        </div>

        <hr className="mb-6" />

        {/* Price Filter */}
        <div className="mb-6">
          <h3 className="font-semibold text-gray-800 mb-3">
            Price Range
          </h3>

          <div className="flex gap-2">
            <input
              type="number"
              min="0"
              placeholder="Min ₹"
              value={minPrice}
              onChange={(e) => setMinPrice(e.target.value)}
              className="w-1/2 min-w-0 border border-gray-300 rounded-lg px-2 py-2 text-sm outline-none focus:border-black"
            />

            <input
              type="number"
              min="0"
              placeholder="Max ₹"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
              className="w-1/2 min-w-0 border border-gray-300 rounded-lg px-2 py-2 text-sm outline-none focus:border-black"
            />
          </div>
        </div>

        <hr className="mb-6" />

        {/* Discount Filter */}
        <div>
          <h3 className="font-semibold text-gray-800 mb-3">
            Discount
          </h3>

          <div className="space-y-3">
            {[
              { label: "All Discounts", value: "All" },
              { label: "10% and above", value: "10" },
              { label: "20% and above", value: "20" },
              { label: "30% and above", value: "30" },
            ].map((discount) => (
              <label
                key={discount.value}
                className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer"
              >
                <input
                  type="radio"
                  name="discount"
                  checked={selectedDiscount === discount.value}
                  onChange={() =>
                    setSelectedDiscount(discount.value)
                  }
                  className="accent-black"
                />

                {discount.label}
              </label>
            ))}
          </div>
        </div>

      </div>
            </aside>
            </>
  );
}

export default ProductFilters;
