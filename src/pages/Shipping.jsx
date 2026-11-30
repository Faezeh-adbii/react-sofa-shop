import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  FaChevronLeft,
  FaMapMarkerAlt,
} from "react-icons/fa";
import toast from "react-hot-toast";

import Breadcrumb from "../components/Breadcrumb";
import Stepper from "../components/Stepper";
import FormButton from "../components/auth/shared/FormButton";
import { useCart } from "../hooks/useCart";
import { shippingSchema } from "../utils/validations/shippingSchema";
import { fields } from "../constants/shipppingFields";


function Shipping() {
  //گرفتن اطلاعات از context
  const { itemsCounter, total, selectedItems } = useCart();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(shippingSchema),
    defaultValues: {
      province: "",
      city: "",
      email: "",
      postalCode: "",
      address: "",
    },
  });
  //  ثبت فرم و رفتن به مرحله پرداخت 
  const onSubmit = async (data) => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      console.log("Shipping Data:", data);
      toast.success("اطلاعات ارسال با موفقیت ثبت شد.");
      navigate("/payment");
    } catch (error) {
      toast.error("مشکلی در ثبت اطلاعات پیش آمد.");
    }
  };

  return (
    <div className="container py-8 mt-4 lg:mt-7 pb-12 lg:pb-8">
      {/* مسیر راهنما */}
      <Breadcrumb isCheckout={true} />

      {/* Stepper */}
      <Stepper activeIndex={1} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-10 sm:mt-13 md:mt-14">
        {/* فرم اطلاعات ارسال */}
        <div className="lg:col-span-8">
          <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-6 shadow-lg">
            <h2 className="text-lg sm:text-xl font-bold text-gray-800 mb-6 pb-4 border-b border-gray-200 flex items-center gap-2">
              <FaMapMarkerAlt color="#be185d" size={23} className="mb-1" />
              اطلاعات ارسال
            </h2>
            <form id="shipping-form" onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                  {fields.map((field) => {
                    const Icon = field.icon;
                    const isTextarea = field.type === "textarea";
                    return (
                      <div key={field.name} className={field.colSpan || ""}>
                        <label className="block text-sm sm:text-[0.9rem] font-bold text-gray-700 mb-2 sm:mb-3">
                          {field.label}
                        </label>

                        <div className="relative">
                          {isTextarea ? (
                            <textarea
                              {...register(field.name)} // 👈 فقط name پاس داده می‌شود
                              rows="3"
                              placeholder={field.placeholder}
                              className={`
                                w-full px-4 py-3.5 pr-12
                                border-2 rounded-xl text-right
                                focus:outline-none focus:ring-4
                                transition-all duration-300
                                text-gray-800 font-medium
                                ${errors[field.name]
                                  ? "border-red-300 focus:border-red-500 focus:ring-red-100"
                                  : "border-pink-200 focus:border-pink-500 focus:ring-pink-100"
                                }
                                pt-4 resize-none text-sm sm:text-base
                              `}
                            ></textarea>
                          ) : (
                            <input
                              type={field.type}
                              {...register(field.name)} // 👈 فقط name پاس داده می‌شود
                              placeholder={field.placeholder}
                              className={`
                                w-full px-4 py-3.5 pr-12
                                border-2 rounded-xl text-right
                                focus:outline-none focus:ring-4
                                transition-all duration-300
                                text-gray-800 font-medium
                                ${errors[field.name]
                                  ? "border-red-300 focus:border-red-500 focus:ring-red-100"
                                  : "border-pink-200 focus:border-pink-500 focus:ring-pink-100"
                                }
                                text-sm sm:text-base
                              `}
                            />
                          )}
                          <Icon
                            className={`absolute right-4 top-1/2 -translate-y-1/2 text-pink-400 text-lg sm:text-xl ${isTextarea ? "top-6" : ""
                              }`}
                          />
                        </div>

                        {errors[field.name] && (
                          <p className="mt-2 text-xs text-red-500 font-medium">
                            {errors[field.name].message}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
              {/* لینک بازگشت در موبایل */}
              <div className="pt-4 border-t border-gray-200 lg:hidden flex justify-start">
                <Link
                  to="/checkout"
                  className="text-sm text-gray-500 hover:text-pink-700 flex items-center gap-1 transition-colors"
                >
                  بازگشت به سبد خرید
                  <FaChevronLeft size={12} />
                </Link>
              </div>
            </form>
          </div>
        </div>

        {/* خلاصه سفارش  (دسکتاپ) */}
        <div className="hidden lg:block lg:col-span-4">
          <div className="bg-white rounded-2xl border border-gray-100 p-4 sm:p-5 shadow-lg sticky top-24">
            <h2 className="text-lg sm:text-xl font-bold text-gray-800 mb-4 border-b pb-3">
              خلاصه سفارش
            </h2>

            <div className="max-h-60 overflow-y-auto mb-4 space-y-3 pr-1 custom-scrollbar">
              {selectedItems.map((item) => (
                <div
                  key={item.id}
                  className="flex justify-between items-center text-sm"
                >
                  <span className="text-gray-600 line-clamp-1 flex-1 ml-2">
                    {item.name}
                  </span>
                  <span className="text-gray-400 text-xs whitespace-nowrap">
                    {item.quantity} عدد
                  </span>
                </div>
              ))}
            </div>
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
            <div className="flex flex-col gap-4">
              <FormButton
                type="submit"
                form="shipping-form"
                isLoading={isSubmitting}
              >
                رفتن به مرحله پرداخت
              </FormButton>
              <Link
                to="/checkout"
                className="text-center text-xs sm:text-sm text-gray-500 hover:text-pink-700 flex justify-center items-center gap-1 transition-colors"
              >
                بازگشت به سبد خرید
                <FaChevronLeft size={12} />
              </Link>
            </div>
          </div>
        </div>

        {/* نوار موبایل */}
        <div className="lg:hidden fixed bottom-0 left-0 w-full bg-white border-t border-gray-200 shadow-[0_-5px_15px_rgba(0,0,0,0.08)] z-50 rounded-t-3xl">
          <div className="px-4 py-4 sm:py-4 flex items-center justify-between gap-3">
            {/* قیمت و تعداد کالا */}
            <div className="flex flex-col items-start min-w-0">
              <span className="text-lg sm:text-xl font-extrabold text-pink-700 whitespace-nowrap">
                {total.toLocaleString("fa-IR")}{" "}
                <span className="text-xs sm:text-sm font-normal text-pink-600">تومان</span>
              </span>
              <span className="text-[11px] text-gray-700 font-medium mt-0.5">
                مجموع {itemsCounter} کالا
              </span>
            </div>
            {/* دکمه ثبت و رفتن به مرحله پرداخت */}
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="submit"
                form="shipping-form"
                disabled={isSubmitting}
                className="flex items-center justify-center gap-1.5 sm:gap-2 bg-box hover:bg-pink-800 text-white font-bold py-3 sm:py-3.5 px-8 sm:px-8 rounded-xl transition shadow-lg shadow-pink-700/30 text-sm sm:text-sm disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                ) : (
                  <>
                    <span className="text-[0.95rem] font-bold">مرحله پرداخت</span>
                  </>
                )}
              </button>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

export default Shipping;