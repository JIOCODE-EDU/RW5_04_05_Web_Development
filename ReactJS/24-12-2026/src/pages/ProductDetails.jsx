import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../features/ProductSlice";
import { addToCart } from "../features/CartSlice";
import ProductCard from "../components/ProductCard";

export default function Products() {

  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const list = useSelector((state) => state.product.list);
  const loading = useSelector((state) => state.loading);
  const user = useSelector((state) => state.auth.user);

  console.log(list);
  

  useEffect(() => {
    dispatch(fetchProducts(id));
  }, [dispatch, id]);

  if (loading) return <p>Loding................</p>;

  const handleAdd = () => {
    if (!user) return navigate("/login");
    dispatch(addToCart());
    navigate("/cart");
  };

  return (
    <div className="min-h-screen bg-[#f8f5f0] text-[#202523]">
      {/* MAIN */}
      <main className="max-w-9xl mx-auto px-5 py-10">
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

          <section className="lg:col-span-3">

            {/* RESULTS INFO */}
            <div className="flex justify-between items-center mb-5">
              <p className="text-sm text-gray-500">
                Showing{" "}
                <span className="font-bold text-[#202523]">
                  {list.length}
                </span>{" "}
                products
              </p>

              <p className="text-xs text-gray-400">Premium Collection</p>
            </div>

            {list.length > 0 ? (
              <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-5">
                {list.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onAddToCart={addToCart}
                  />
                ))}
              </div>
            ) : (
              <div className="bg-white border border-[#e8e1d9] rounded-xl text-center py-20 px-5">
                <div className="text-4xl text-[#006b5e]">⌕</div>

                <h3 className="font-bold text-xl mt-4">No products found</h3>

                <p className="text-sm text-gray-500 mt-2">
                  Try changing your filters or search keywords.
                </p>

                {/* <button
                  onClick={resetFilters}
                  className="mt-6 bg-[#006b5e] text-white px-6 py-3 rounded-lg text-sm font-semibold"
                >
                  Clear Filters
                </button> */}
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}
