import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import {
  FaShieldAlt,
  FaChevronLeft,
  FaTrashAlt,
  FaShoppingBag,
  FaPhoneAlt,
  FaTruck,
  FaCreditCard,
  FaShoppingCart
} from "react-icons/fa";
import { MdOutlineShoppingCart } from "react-icons/md";

import { useCart } from "../hooks/useCart";
import { useUser } from "../hooks/useUser";
import { getFinalPrice } from "../utils/priceUtils";
import LoginRequiredModal from "../components/LoginRequiredModal";
import Breadcrumb from "../components/Breadcrumb";
import Stepper from "../components/Stepper";
import EmptyCart from "../components/EmptyCart";

const steps = [
  { icon: <FaShoppingCart size={22} /> },
  { icon: <FaTruck size={22} /> },
  { icon: <FaCreditCard size={22} /> },
];
function Checkout() {
  
  //دریافت از context
  const {
    selectedItems,
    itemsCounter,
    total,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
    clearCart,
    setCheckout,
  } = useCart();

  //دریافت از context
  const { user } = useUser();
  const navigate = useNavigate();

  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // دکمه‌ی پرداخت 
  const handleCheckout = () => {
    if (!user) {
      setIsLoginModalOpen(true);
      return;
    }
    setCheckout(true); // شروع فرآیند تسویه
  };
  // سبد خالی
  if (selectedItems.length === 0) {
   return <EmptyCart />
  }
  return (
    <div className="container py-8 mt-4 lg:mt-7">
      {/* مسیر راهنما */}
      <Breadcrumb isCheckout={true} />

      {/* Stepper */}
      <Stepper steps={steps} activeIndex={0} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-10 sm:mt-13 md:mt-16">
        {/*  لیست محصولات  */}
        <div className="lg:col-span-8">
          <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-6 shadow-lg">
            <h2 className="text-xl font-bold text-gray-800 mb-6 pb-4 border-b border-gray-200 flex items-center gap-2">
              <FaShoppingBag color="#be185d" size={23} className="mb-1" />
              سبد خرید
            </h2>
            <div className="space-y-4">
              {selectedItems.map((item) => {
                const finalPrice = getFinalPrice(item.price, item.discountPercent);
                const originalPrice = item.price;
                return (
                  <div
                    key={item.id}
                    className="flex flex-col sm:flex-row justify-between items-start sm:items-center border border-gray-200 rounded-2xl px-4 pt-4 pb-0 sm:pb-4 gap-0 md:gap-4 relative"
                  >
                    {/* بخش راست: تصویر و اطلاعات */}
                    <div className="flex items-start gap-4 w-full sm:w-auto">
                      <img
                        src={item.mainImage?.url || "/placeholder.png"}
                        alt={item.name}
                        className="w-32 h-32 sm:w-32 sm:h-32 object-contain rounded-xl shrink-0"
                      />
                      <div className="flex flex-col flex-1">
                        <p className="text-sm sm:text-base font-bold text-gray-800 line-clamp-2 leading-6">
                          {item.name}
                        </p>
                        <div className="mt-2 text-xs text-gray-600 space-y-1">
                          {item.manufacturer && (
                            <p>سازنده: {item.manufacturer} {item.manufacturerCity && `(${item.manufacturerCity})`}</p>
                          )}
                          <p className="line-clamp-1 text-gray-500 mt-1">
                            گارانتی اصالت و سلامت فیزیکی کالا
                          </p>
                        </div>
                      </div>
                    </div>
                    {/* بخش چپ: قیمت و کنترل تعداد */}
                    <div className=" w-full  sm:w-auto h-full min-h-[110px]">
                      <div className="flex flex-col items-end gap-3 mt-4 sm:mt-0 w-full sm:w-auto">
                        {/* قیمت‌ها و درصد تخفیف */}
                        <div className="flex flex-row items-end">
                          {/* قیمت اصلی (خط خورده) */}
                          {item.discountPercent > 0 && (
                            <span className="text-base  me-1 text-gray-500 line-through decoration-gray-300 ">
                              {originalPrice.toLocaleString("fa-IR")}
                            </span>
                          )}
                          {/* نشانگر درصد تخفیف */}
                          {item.discountPercent > 0 && (
                            <div className="mb-1">
                              <span className="bg-red-500 text-white text-[13px] font-bold px-1 py-1 rounded-full">
                                {item.discountPercent.toLocaleString("fa-IR")}٪
                              </span>
                            </div>
                          )}
                        </div>
                        <div className="flex flex-row-reverse sm:flex-col justify-between md:items-end w-full gap-2 mt-0">
                          {/* قیمت نهایی */}
                          <p className="text-[1.2rem] sm:text-lg font-bold text-black/90 whitespace-nowrap  ">
                            {finalPrice.toLocaleString("fa-IR")}{" "}
                            <span className="text-xs sm:text-sm font-normal text-black/90">تومان</span>
                          </p>
                          {/* کنترل تعداد */}
                          <div className="flex items-center  justify-between border border-gray-300 rounded-lg px-2 py-1.5 w-28">
                            <button
                              type="button"
                              onClick={() => increaseQuantity(item.id)}
                              className="text-pink-700 hover:text-pink-900  hover:backdrop-blur-3xl mb-1 hover:shadow-inner   transition duration-300 font-bold text-2xl   w-6 h-6"
                              title="افزایش تعداد"
                            >
                              +
                            </button>
                            <span className="text-base font-bold text-gray-800 text-center">
                              {item.quantity.toLocaleString("fa-IR")}
                            </span>
                            <button
                              type="button"
                              onClick={() => decreaseQuantity(item.id)}
                              className="text-pink-700 hover:text-pink-900 place-items-center   hover:shadow-inner  transition duration-300 font-bold text-2xl w-6 h-6"
                              title="کاهش تعداد"
                            >
                              {item.quantity === 1 ? <FaTrashAlt size={13} /> : '−'}
                            </button>
                          </div>
                        </div>

                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/*  خلاصه سفارش ( دسکتاپ) */}
        <div className="hidden lg:block lg:col-span-4">
          <div className="bg-white rounded-2xl border border-gray-100 p-4 sm:p-5 shadow-lg sticky top-24">
            <h2 className="text-xl font-bold text-gray-800 mb-4 border-b pb-3">
              جزئیات پرداخت
            </h2>

            <div className="space-y-3 bg-gray-50 rounded-xl p-4 mb-6">
              <div className="flex justify-between text-sm text-gray-600">
                <span>تعداد اقلام:</span>
                <span className="font-bold">{itemsCounter} عدد</span>
              </div>
              <div className="flex justify-between text-sm text-gray-600">
                <span>هزینه ارسال:</span>
                <span className="text-pink-700 font-bold">پس از هماهنگی</span>
              </div>
              <div className="flex justify-between text-base font-bold text-gray-800 pt-3 border-t border-gray-200">
                <span>مبلغ قابل پرداخت:</span>
                <span className="text-pink-700">
                  {total.toLocaleString("fa-IR")} تومان
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCheckout}
              disabled={isSubmitting}
              className="w-full py-3.5 bg-linear-to-tr from-pink-700 to-pink-950 hover:from-pink-700 hover:to-pink-900 text-white font-bold rounded-xl transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-pink-500/40"
            >
              {isSubmitting ? (
                <>
                  <span className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                  <span>در حال پردازش...</span>
                </>
              ) : (
                <>
                  <span>پرداخت و ثبت سفارش</span>
                  <FaChevronLeft size={14} className="mt-1" />
                </>
              )}
            </button>

            <div className="mt-4 flex items-center justify-center gap-2 text-xs text-gray-500">
              <FaShieldAlt className="text-green-600" />
              <span>پرداخت امن و ضمانت بازگشت کالا</span>
            </div>
          </div>
        </div>
        {/* خلاصه سفارش (موبایل)*/}
        <div className="lg:hidden fixed bottom-0 left-0 w-full bg-white border-t border-gray-200 shadow-[0_-5px_15px_rgba(0,0,0,0.08)] z-50 rounded-t-3xl">
          <div className="px-4 py-4 flex items-center justify-between gap-3">
            <div className="flex flex-col items-start min-w-0">
              <span className="text-lg sm:text-xl font-extrabold text-pink-700 whitespace-nowrap">
                {total.toLocaleString("fa-IR")}{" "}
                <span className="text-xs sm:text-sm font-normal text-pink-600">تومان</span>
              </span>
              <span className="text-[11px] text-gray-700 font-medium mt-0.5">
                مجموع {itemsCounter} کالا
              </span>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              {/* دکمه ثبت سفارش */}
              <button
                type="button"
                onClick={handleCheckout}
                disabled={isSubmitting}
                className="flex items-center justify-center gap-1.5 sm:gap-2 bg-box hover:bg-pink-800 text-white font-bold py-3 sm:py-3.5 px-8 sm:px-8 rounded-xl transition shadow-lg shadow-pink-700/30 text-sm sm:text-sm disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                ) : (
                  <>
                    <MdOutlineShoppingCart size={20} />
                    <span className="text-[0.95rem] font-bold">ثبت سفارش</span>
                  </>
                )}
              </button>
            </div>

          </div>
        </div>
      </div>

      {/* مودال لاگین */}
      <LoginRequiredModal
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
      />
    </div>
  );
}

export default Checkout;