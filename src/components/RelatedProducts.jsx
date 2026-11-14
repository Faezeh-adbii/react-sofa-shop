import React from "react";
import ProductsSliderCard from "./ProductsSliderCard";
import Loader from "./loader/Loader";
import { FaBoxes } from "react-icons/fa";

function RelatedProducts({ products, isLoading }) {
  if (isLoading) {
    return (
      <div className="text-center py-10">
        <Loader size={50} color="#BE185D" />
      </div>
    );
  }

  if (!products || products.length === 0) return null;

  return (
    <div className="mt-14  lg:mt-12">
      <h2 className="text-xl md:text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2 border-b border-gray-200 pb-4">
        <FaBoxes className="text-pink-700 text-2xl" />
        محصولات مشابه
      </h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6 lg:pe-10">
        {products.map((product) => (
          <ProductsSliderCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

export default RelatedProducts;