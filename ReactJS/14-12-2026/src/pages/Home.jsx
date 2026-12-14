
import React, { useState } from "react";
import {
  Search,
  UserRound,
  Heart,
  ShoppingCart,
  ChevronDown,
  ArrowRight,
  Plus,
  Menu,
  Zap,
} from "lucide-react";
import Footer from "../components/Footer";

const products = [
  {
    id: 1,
    category: "Keyboards",
    name: "MV-65 Tactile Mechanical",
    description: "65% Aluminum • Hot-Swap • Tri-Mode",
    rating: "4.9",
    reviews: 142,
    price: 219,
    oldPrice: 259,
    image: "",
  },
  {
    id: 2,
    category: "Audio & DACs",
    name: "VoltDAC Reference Amp",
    description: "32-bit/768kHz • XLR • 4.4mm Balanced",
    rating: "4.8",
    reviews: 96,
    price: 349,
    image: "",
  },
  {
    id: 3,
    category: "Audio & DACs",
    name: "Planar-S1 Studio Headphones",
    description: "Planar Magnetics • Open-Back • 32 Ohm",
    rating: "4.8",
    reviews: 84,
    price: 429,
    image: "",
  },
  {
    id: 4,
    category: "Monitors",
    name: "Lumen 27 5K Reference",
    description: "5120×2880 IPS • 99% P3 • 96W PD",
    rating: "5.0",
    reviews: 31,
    price: 1199,
    image: "",
  },
  {
    id: 5,
    category: "Mice & Input",
    name: "MigaBlade Pro Wireless",
    description: "49g Magnesium • 4K Polling • USB-C",
    rating: "4.8",
    reviews: 214,
    price: 139,
    image:
      "https://images.unsplash.com/photo-1527814050087-3793815479db?w=500",
  },
  {
    id: 6,
    category: "Audio & DACs",
    name: "StudioNear M4 Monitors",
    description: "120W Bi-Amp • Walnut • DSP Room EQ",
    rating: "4.7",
    reviews: 67,
    price: 499,
    image: "",
  },
  {
    id: 7,
    category: "Docks & Power",
    name: "GridDock TB4 Hub",
    description: "14-Port Thunderbolt 4 • 96W Host Charge",
    rating: "4.9",
    reviews: 118,
    price: 249,
    image: "",
  },
  {
    id: 8,
    category: "Audio & DACs",
    name: "VoiceCore Dynamic Mic",
    description: "XLR + USB-C • Cardioid • Integrated Preamp",
    rating: "4.8",
    reviews: 73,
    price: 189,
    image: "",
  },
];

const categories = [
  "All Gear",
  "Keyboards",
  "Audio & DACs",
  "Monitors",
  "Mice & Input",
  "Docks & Power",
];

const Home = () =>  {
  const [activeCategory, setActiveCategory] = useState("All Gear");
  const [wishlist, setWishlist] = useState([]);
  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("Featured");
  const [mobileMenu, setMobileMenu] = useState(false);

  const filteredProducts = products
    .filter((product) => {
      const categoryMatch =
        activeCategory === "All Gear" ||
        product.category === activeCategory;

      const searchMatch =
        product.name.toLowerCase().includes(search.toLowerCase()) ||
        product.category.toLowerCase().includes(search.toLowerCase());

      return categoryMatch && searchMatch;
    })
    .sort((a, b) => {
      if (sort === "Price: Low to High") return a.price - b.price;
      if (sort === "Price: High to Low") return b.price - a.price;
      if (sort === "Top Rated") return Number(b.rating) - Number(a.rating);
      return a.id - b.id;
    });

  const toggleWishlist = (id) => {
    setWishlist((prev) =>
      prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id]
    );
  };

  const addToCart = (id) => {
    setCart((prev) => [...prev, id]);
  };

  const formatPrice = (price) =>
    price.toLocaleString("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 2,
    });

  return (
    <div className="min-h-screen bg-[#fffaf6] text-[#24211f]">

  

      <main className="mx-auto max-w-[1400px] px-5 py-5 lg:px-10">

        {/* Hero Section */}
        <section className="grid grid-cols-1 gap-4 lg:grid-cols-[1.65fr_0.75fr]">

          {/* Main Featured Product */}
          <div className="grid overflow-hidden rounded-md border border-[#e4d9d1] bg-white sm:grid-cols-2">

            <div className="flex flex-col justify-center p-6 lg:p-8">
              <span className="mb-3 w-fit rounded-full bg-[#ffedda] px-3 py-1 text-[10px] font-bold text-[#b75b18]">
                Save 15%
              </span>

              <h1 className="text-3xl font-extrabold leading-[1.15] tracking-tight lg:text-4xl">
                MV-65 Tactile
                <br />
                Mechanical
              </h1>

              <p className="mt-3 max-w-sm text-xs leading-5 text-gray-500">
                CNC-machined 6063 aluminum chassis, gasket-mounted
                POM plate, and tri-mode 2.4GHz wireless engineered
                for all-day studio work.
              </p>

              <div className="mt-5 flex items-center gap-2">
                <span className="text-lg font-bold">$219.00</span>
                <span className="text-xs text-gray-400 line-through">
                  $259.00
                </span>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                <button
                  onClick={() => addToCart(1)}
                  className="rounded bg-[#075d56] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#064a45]"
                >
                  Explore MV-65
                </button>
                <button className="rounded border border-gray-300 px-4 py-2.5 text-xs font-semibold hover:bg-gray-50">
                  Quick Add
                </button>
              </div>
            </div>

            <div className="min-h-[230px] bg-[#f5ebe5]">
              {/* Main product image placeholder */}
            </div>
          </div>

          {/* Secondary Featured Product */}
          <div className="flex flex-col overflow-hidden rounded-md border border-[#e4d9d1] bg-[#f9f1eb]">
            <div className="min-h-[140px] flex-1 bg-[#f5ebe5]"></div>

            <div className="p-5">
              <span className="text-[9px] font-bold text-[#08756b]">
                Audio & DACs
              </span>

              <h2 className="mt-1 text-xl font-bold">
                VoltDAC Reference Amp
              </h2>

              <p className="mt-2 text-xs leading-5 text-gray-500">
                Balanced dual-mono 32-bit desktop DAC with stepped
                relay attenuator.
              </p>

              <div className="mt-4 flex items-center justify-between">
                <span className="text-lg font-bold">$349.00</span>
                <button
                  onClick={() => addToCart(2)}
                  className="flex items-center gap-1 text-xs font-semibold text-[#075d56]"
                >
                  Filter Audio <ArrowRight size={14} />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Catalog Heading */}
        <section className="mt-9">
          <div className="flex flex-col justify-between gap-4 border-b border-[#e9e0d9] pb-4 lg:flex-row lg:items-end">

            <div>
              <h2 className="text-2xl font-bold tracking-tight">
                Catalog
              </h2>
              <p className="mt-1 text-xs text-gray-500">
                Showing {filteredProducts.length} of 8 precision instruments
              </p>
            </div>

            {/* Category Filters */}
            <div className="flex flex-wrap items-center gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-full border px-3 py-2 text-[10px] font-semibold transition ${
                    activeCategory === category
                      ? "border-[#075d56] bg-[#075d56] text-white"
                      : "border-[#ded8d2] bg-white hover:border-[#075d56]"
                  }`}
                >
                  {category}
                </button>
              ))}

              <div className="ml-2 flex items-center gap-2 text-xs">
                <span className="text-gray-500">Sort</span>
                <div className="relative">
                  <select
                    value={sort}
                    onChange={(e) => setSort(e.target.value)}
                    className="appearance-none rounded border border-[#ded8d2] bg-white py-2 pl-3 pr-7 text-xs outline-none"
                  >
                    <option>Featured</option>
                    <option>Price: Low to High</option>
                    <option>Price: High to Low</option>
                    <option>Top Rated</option>
                  </select>
                  <ChevronDown
                    size={13}
                    className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Product Grid */}
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="group overflow-hidden rounded-md border border-[#e5ddd6] bg-white transition hover:-translate-y-1 hover:shadow-lg"
              >
                {/* Product Image */}
                <div className="relative m-2 mb-0 flex h-36 items-center justify-center overflow-hidden rounded-sm bg-[#f5ebe5]">

                  {product.image ? (
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                    />
                  ) : (
                    <div className="text-xs text-[#d3c3b8]">
                      {/* Product Image */}
                    </div>
                  )}

                  {/* Wishlist */}
                  <button
                    onClick={() => toggleWishlist(product.id)}
                    className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded border border-gray-200 bg-white hover:text-red-500"
                  >
                    <Heart
                      size={15}
                      fill={
                        wishlist.includes(product.id)
                          ? "currentColor"
                          : "none"
                      }
                      className={
                        wishlist.includes(product.id)
                          ? "text-red-500"
                          : "text-gray-600"
                      }
                    />
                  </button>
                </div>

                {/* Product Details */}
                <div className="p-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[9px] font-bold text-[#08756b]">
                      {product.category}
                    </span>

                    <span className="whitespace-nowrap text-[9px] text-gray-500">
                      ★ {product.rating} ({product.reviews})
                    </span>
                  </div>

                  <h3 className="mt-1 truncate text-sm font-bold">
                    {product.name}
                  </h3>

                  <p className="mt-1 truncate text-[10px] text-gray-500">
                    {product.description}
                  </p>

                  <div className="mt-4 flex items-center justify-between border-t border-[#eee8e2] pt-3">
                    <div>
                      <span className="text-base font-extrabold">
                        {formatPrice(product.price)}
                      </span>
                      {product.oldPrice && (
                        <span className="ml-1 text-[9px] text-gray-400 line-through">
                          {formatPrice(product.oldPrice)}
                        </span>
                      )}
                    </div>

                    <button
                      onClick={() => addToCart(product.id)}
                      className="flex items-center gap-1 rounded bg-[#075d56] px-3 py-2 text-[10px] font-bold text-white transition hover:bg-[#064a45]"
                    >
                      <ShoppingCart size={12} />
                      Add
                    </button>
                  </div>
                </div>
              </div>
            ))}

            {filteredProducts.length === 0 && (
              <div className="col-span-full py-12 text-center">
                <p className="font-semibold">No products found.</p>
                <p className="mt-2 text-sm text-gray-500">
                  Try another category or search term.
                </p>
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer/>
 
    </div>
  );
}

export default Home
