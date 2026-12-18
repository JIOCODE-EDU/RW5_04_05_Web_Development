import React from "react";
import { useState } from "react";
import { NavLink } from "react-router-dom";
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

const Navbar = () => {

  const [activeCategory, setActiveCategory] = useState("All Gear");
  const [wishlist, setWishlist] = useState([]);
  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState("");
  const [mobileMenu, setMobileMenu] = useState(false);

  const categories = [
  "All Gear",
  "Keyboards",
  "Audio & DACs",
  "Monitors",
  "Mice & Input",
  "Docks & Power",
];

  return (
    <>
      {/* Announcement Bar */}
      <div className="bg-[#075d56] py-2 text-center text-[10px] font-medium tracking-wide text-white">
        Free 2-day shipping over $150
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-[#e9e0d9] bg-[#fffaf6]">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-5 px-5 py-4 lg:px-10">
          {/* Logo */}
          <a href="#" className="flex shrink-0 items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-md bg-[#075d56] text-white">
              <Zap size={19} fill="white" />
            </div>
            <span className="text-xl font-extrabold tracking-tight">
              MonoVolt
            </span>
          </a>

          {/* Search */}
          <div className="hidden max-w-md flex-1 items-center gap-2 rounded-md border border-[#ddd5ce] bg-white px-3 py-2 md:flex">
            <Search size={15} className="text-gray-500" />
            <input
              type="text"
              placeholder="Search keyboards, DACs, monitors..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-transparent text-xs outline-none"
            />
          </div>

          {/* Header Actions */}
          <div className="hidden items-center gap-5 text-xs font-medium md:flex">
            <NavLink
              to="/"
              className="flex items-center gap-1 hover:text-[#08756b]"
            >
              <UserRound size={16} />
              Home
            </NavLink>
            <NavLink
              to="/product"
              className="flex items-center gap-1 hover:text-[#08756b]"
            >
              <UserRound size={16} />
              Product
            </NavLink>
            <NavLink
              to="/cart"
              className="flex items-center gap-1 hover:text-[#08756b]"
            >
              <UserRound size={16} />
              Cart
            </NavLink>

            <NavLink to="/wishlist" className="flex items-center gap-1 rounded-md border border-[#e1d9d2] px-3 py-2 hover:bg-white">
              <Heart size={15} />
              Wishlist
              <span>{wishlist.length}</span>
            </NavLink>

            <NavLink to="/cart" className="flex items-center gap-1 rounded-md bg-[#075d56] px-3 py-2 text-white hover:bg-[#064a45]">
              <ShoppingCart size={15} />
              Cart
              <span>{cart.length}</span>
            </NavLink>
            <NavLink to="/login" className="flex items-center gap-1 hover:text-[#08756b]">
              <UserRound size={16} />
              Sign in
            </NavLink>
          </div>

          <NavLink
            className="md:hidden"
            onClick={() => setMobileMenu(!mobileMenu)}
          >
            <Menu size={24} />
          </NavLink>
        </div>

        {/* Mobile Menu */}
        {mobileMenu && (
          <div className="border-t border-[#e9e0d9] bg-white p-4 md:hidden">
            <div className="mb-3 flex items-center gap-2 rounded border p-2">
              <Search size={16} />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search products..."
                className="w-full text-sm outline-none"
              />
            </div>
            <p className="mb-2 text-sm">Wishlist: {wishlist.length}</p>
            <p className="text-sm">Cart: {cart.length}</p>
          </div>
        )}

        {/* Category Navigation */}
        <nav className="hidden items-center gap-7 px-10 pb-3 text-[11px] font-medium text-gray-600 md:flex">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`transition hover:text-[#08756b] ${
                activeCategory === category ? "font-bold text-[#075d56]" : ""
              }`}
            >
              {category}
            </button>
          ))}
        </nav>
      </header>
    </>
  );
};

export default Navbar;
