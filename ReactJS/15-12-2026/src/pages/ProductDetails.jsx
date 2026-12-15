
import React, { useMemo, useState } from "react";

const productsData = [];

const categories = [
  "All Products",
  "Keyboards",
  "Accessories",
  "Audio",
  "Wearables",
];

const brands = [
  "MonoVolt",
  "Logitech",
  "Sony",
  "Apple",
  "JBL",
  "Casio",
];

function FilterSection({ title, children }) {

  const [open, setOpen] = useState(true);

  return (
    <div className="border-b border-[#eeeae4] py-5">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex justify-between items-center font-semibold text-sm"
      >
        {title}
        <span className="text-gray-400 text-lg">
          {open ? "−" : "+"}
        </span>
      </button>

      {open && <div className="mt-4 space-y-3">{children}</div>}
    </div>
  );
}

function ProductCard({ product, onAddToCart, onWishlist, isWishlisted }) {
  return (
    <div className="bg-white border border-[#e8e1d9] rounded-xl overflow-hidden group hover:shadow-lg transition duration-300">

      {/* IMAGE */}
      <div className="relative h-56 bg-[#f3eee8] overflow-hidden">

        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
        />

        {product.badge && (
          <span className="absolute top-3 left-3 bg-white text-[#006b5e] text-[11px] font-bold px-3 py-1.5 rounded-full">
            {product.badge}
          </span>
        )}

        <button
          onClick={() => onWishlist(product.id)}
          aria-label="Toggle wishlist"
          className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center shadow-sm transition ${
            isWishlisted
              ? "bg-[#006b5e] text-white"
              : "bg-white text-gray-500 hover:text-red-500"
          }`}
        >
          <svg
            className="w-5 h-5"
            fill={isWishlisted ? "currentColor" : "none"}
            stroke="currentColor"
            strokeWidth="1.8"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8z"
            />
          </svg>
        </button>
      </div>

      {/* PRODUCT DETAILS */}
      <div className="p-4">

        <p className="text-xs text-[#007768] font-semibold">
          {product.category}
        </p>

        <h3 className="font-bold mt-2 text-base min-h-12">
          {product.name}
        </h3>

        <div className="flex items-center gap-2 mt-2">
          <span className="text-amber-500 text-sm">★★★★★</span>
          <span className="text-xs text-gray-500">
            {product.rating} ({product.reviews})
          </span>
        </div>

        <div className="flex items-center gap-3 mt-4">
          <span className="text-lg font-bold">
            ${product.price}
          </span>

          <span className="text-sm text-gray-400 line-through">
            ${product.oldPrice}
          </span>
        </div>

        <button
          disabled={!product.stock}
          onClick={() => onAddToCart(product)}
          className={`w-full mt-4 py-3 rounded-lg text-sm font-semibold transition ${
            product.stock
              ? "bg-[#006b5e] hover:bg-[#00584e] text-white"
              : "bg-gray-100 text-gray-400 cursor-not-allowed"
          }`}
        >
          {product.stock ? "Add to Cart +" : "Out of Stock"}
        </button>
      </div>
    </div>
  );
}

export default function Products() {
  const [selectedCategory, setSelectedCategory] = useState("All Products");
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [maxPrice, setMaxPrice] = useState(350);
  const [minRating, setMinRating] = useState(0);
  const [sortBy, setSortBy] = useState("featured");
  const [search, setSearch] = useState("");
  const [wishlist, setWishlist] = useState([]);
  const [cart, setCart] = useState([]);
  const [mobileFilters, setMobileFilters] = useState(false);

  const filteredProducts = useMemo(() => {
    let result = productsData.filter((product) => {
      const categoryMatch =
        selectedCategory === "All Products" ||
        product.category === selectedCategory;

      const brandMatch =
        selectedBrands.length === 0 ||
        selectedBrands.includes(product.brand);

      const priceMatch = product.price <= maxPrice;
      const ratingMatch = product.rating >= minRating;

      const searchMatch = product.name
        .toLowerCase()
        .includes(search.toLowerCase());

      return (
        categoryMatch &&
        brandMatch &&
        priceMatch &&
        ratingMatch &&
        searchMatch
      );
    });

    if (sortBy === "low-high") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === "high-low") {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === "rating") {
      result.sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [selectedCategory, selectedBrands, maxPrice, minRating, sortBy, search]);

  const toggleBrand = (brand) => {
    setSelectedBrands((current) =>
      current.includes(brand)
        ? current.filter((item) => item !== brand)
        : [...current, brand]
    );
  };

  const toggleWishlist = (id) => {
    setWishlist((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  };

  const addToCart = (product) => {
    setCart((current) => {
      const existing = current.find((item) => item.id === product.id);

      if (existing) {
        return current.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...current, { ...product, quantity: 1 }];
    });
  };

  const resetFilters = () => {
    setSelectedCategory("All Products");
    setSelectedBrands([]);
    setMaxPrice(350);
    setMinRating(0);
    setSearch("");
    setSortBy("featured");
  };

  return (
    <div className="min-h-screen bg-[#f8f5f0] text-[#202523]">

      {/* MAIN */}
      <main className="max-w-7xl mx-auto px-5 py-10">

        {/* BREADCRUMB */}
        <div className="text-xs text-gray-400 mb-6">
          Home <span className="mx-2">/</span>
          <span className="text-[#006b5e]">Shop</span>
        </div>

        {/* PAGE HEADING */}
        <div className="mb-9">
          <span className="text-xs font-bold tracking-widest text-[#007768] uppercase">
            THE MONOVOLT COLLECTION
          </span>

          <h1 className="text-3xl md:text-4xl font-bold mt-3">
            Explore Products
          </h1>

          <p className="text-sm text-gray-500 mt-2">
            Discover premium technology and accessories for your everyday life.
          </p>
        </div>

        <div className="grid lg:grid-cols-4 gap-7 items-start">

          {/* MOBILE FILTER BUTTON */}
          <button
            onClick={() => setMobileFilters(!mobileFilters)}
            className="lg:hidden bg-white border border-[#e8e1d9] rounded-lg px-4 py-3 font-semibold text-sm flex justify-between"
          >
            Filters
            <span>{mobileFilters ? "−" : "+"}</span>
          </button>

          {/* SIDEBAR */}
          <aside className={`bg-white border border-[#e8e1d9] rounded-xl p-5 ${
            mobileFilters ? "block" : "hidden"
          } lg:block lg:sticky lg:top-5`}>

            <div className="flex items-center justify-between">
              <h2 className="font-bold text-lg">Filters</h2>

              <button
                onClick={resetFilters}
                className="text-xs text-[#007768] font-semibold hover:underline"
              >
                Clear All
              </button>
            </div>

            {/* CATEGORIES */}
            <FilterSection title="Categories">
              {categories.map((category) => (
                <label
                  key={category}
                  className="flex items-center justify-between gap-2 text-sm text-gray-600 cursor-pointer"
                >
                  <span className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="category"
                      checked={selectedCategory === category}
                      onChange={() => setSelectedCategory(category)}
                      className="accent-[#006b5e]"
                    />
                    {category}
                  </span>
                </label>
              ))}
            </FilterSection>

            {/* PRICE */}
            <FilterSection title="Price Range">
              <div className="flex justify-between text-sm font-semibold">
                <span>$0</span>
                <span>${maxPrice}</span>
              </div>

              <input
                type="range"
                min="0"
                max="350"
                step="10"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-[#006b5e]"
              />

              <p className="text-xs text-gray-400">
                Showing products up to ${maxPrice}
              </p>
            </FilterSection>

            {/* BRANDS */}
            <FilterSection title="Brands">
              {brands.map((brand) => (
                <label
                  key={brand}
                  className="flex items-center gap-3 text-sm text-gray-600 cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={selectedBrands.includes(brand)}
                    onChange={() => toggleBrand(brand)}
                    className="w-4 h-4 accent-[#006b5e]"
                  />
                  {brand}
                </label>
              ))}
            </FilterSection>

            {/* RATINGS */}
            <FilterSection title="Customer Rating">
              {[4.5, 4, 3, 0].map((rating) => (
                <label
                  key={rating}
                  className="flex items-center gap-3 text-sm cursor-pointer"
                >
                  <input
                    type="radio"
                    name="rating"
                    checked={minRating === rating}
                    onChange={() => setMinRating(rating)}
                    className="accent-[#006b5e]"
                  />

                  <span className="text-amber-500">
                    {rating === 0 ? "All Ratings" : `${rating}+ ★`}
                  </span>
                </label>
              ))}
            </FilterSection>

            <button
              onClick={resetFilters}
              className="w-full mt-5 border border-[#006b5e] text-[#006b5e] py-3 rounded-lg text-sm font-semibold hover:bg-[#e9f3ef] transition"
            >
              Reset Filters
            </button>

          </aside>

          {/* PRODUCTS AREA */}
          <section className="lg:col-span-3">

            {/* TOOLBAR */}
            <div className="bg-white border border-[#e8e1d9] rounded-xl p-4 mb-6 flex flex-col md:flex-row gap-4 justify-between">

              <div className="flex-1">
                <input
                  type="search"
                  placeholder="Search products..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full px-4 py-3 bg-[#f8f5f0] rounded-lg outline-none border border-transparent focus:border-[#007768] text-sm"
                />
              </div>

              <div className="flex items-center gap-3">
                <span className="text-xs text-gray-500 whitespace-nowrap">
                  Sort By:
                </span>

                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="border border-[#deded9] rounded-lg px-3 py-3 text-sm outline-none focus:border-[#007768]"
                >
                  <option value="featured">Featured</option>
                  <option value="low-high">Price: Low to High</option>
                  <option value="high-low">Price: High to Low</option>
                  <option value="rating">Top Rated</option>
                </select>
              </div>
            </div>

            {/* RESULTS INFO */}
            <div className="flex justify-between items-center mb-5">
              <p className="text-sm text-gray-500">
                Showing <span className="font-bold text-[#202523]">{filteredProducts.length}</span> products
              </p>

              <p className="text-xs text-gray-400">
                Premium Collection
              </p>
            </div>

            {/* PRODUCT GRID */}
            {filteredProducts.length > 0 ? (
              <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">

                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onAddToCart={addToCart}
                    onWishlist={toggleWishlist}
                    isWishlisted={wishlist.includes(product.id)}
                  />
                ))}

              </div>
            ) : (
              <div className="bg-white border border-[#e8e1d9] rounded-xl text-center py-20 px-5">
                <div className="text-4xl text-[#006b5e]">⌕</div>

                <h3 className="font-bold text-xl mt-4">
                  No products found
                </h3>

                <p className="text-sm text-gray-500 mt-2">
                  Try changing your filters or search keywords.
                </p>

                <button
                  onClick={resetFilters}
                  className="mt-6 bg-[#006b5e] text-white px-6 py-3 rounded-lg text-sm font-semibold"
                >
                  Clear Filters
                </button>
              </div>
            )}

          </section>
        </div>
      </main>

    </div>
  );
}
