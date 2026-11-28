import React from "react";
import { Link } from "react-router-dom";

import Loader from "./loader/Loader";

function Breadcrumb({ categoryName, productName, isCheckout = false }) {

  const isProductsPage = categoryName === "محصولات";
  const isCategoryPage = categoryName && categoryName !== "محصولات";

  return (
    <ul className="flex items-center gap-2 text-base text-gray-500 mb-6">
      <li>
        <Link to="/" className="hover:text-pink-700 transition-colors">
          مبل آرا
        </Link>
      </li>
      <li className="text-gray-300">/</li>
      {isCheckout ? (
        <>
          <li>
            <Link to="/products" className="hover:text-pink-700 transition-colors">
              محصولات
            </Link>
          </li>
          <li className="text-gray-300">/</li>
          <li className="text-pink-800 font-bold">تسویه حساب</li>
        </>
      ) : (
        <>
          {/* صفحه محصولات */}
          {isProductsPage ? (
            <li className="text-pink-800 font-bold">محصولات</li>
          ) : (
            <li>
              <Link to="/products" className="hover:text-pink-700 transition-colors">
                محصولات
              </Link>
            </li>
          )}

          {/* صفحه دسته‌بندی */}
          {isCategoryPage && (
            <>
              <li className="text-gray-300">/</li>
              <li className="text-pink-800 font-bold">{categoryName}</li>
            </>
          )}

          {/* صفحه جزئیات محصول */}
          {productName && (
            <>
              <li className="text-gray-300">/</li>
              <li className="text-pink-800 font-bold">{productName}</li>
            </>
          )}
        </>
      )}
    </ul>
  );
}

export default Breadcrumb;
