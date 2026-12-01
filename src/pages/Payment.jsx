import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";
import {
    FaCreditCard,
    FaChevronLeft,
    FaShieldAlt,
    FaWallet,
    FaCheckCircle,
} from "react-icons/fa";

import Breadcrumb from "../components/Breadcrumb";
import Stepper from "../components/Stepper";
import FormButton from "../components/auth/shared/FormButton";
import { useCart } from "../hooks/useCart";
import { paymentSchema } from "../utils/validations/paymentSchema";
import { cardFields } from "../constants/cardFields";

function Payment() {
    //دریافت از context
    const { itemsCounter, total, selectedItems, clearCart, setCheckout } = useCart();
    const navigate = useNavigate();

    const [paymentMethod, setPaymentMethod] = useState("card");

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm({
        resolver: zodResolver(paymentSchema),
        defaultValues: {
            cardNumber: "",
            cvv2: "",
            expiryDate: "",
        },
    });

    const onSubmit = async (data) => {
        try {
            await new Promise((resolve) => setTimeout(resolve, 1500));
            toast.success("پرداخت با موفقیت انجام شد. سفارش شما ثبت گردید!");
            clearCart();
            setCheckout(false);
            navigate("/");
        } catch (error) {
            toast.error("خطا در انجام پرداخت. لطفاً دوباره تلاش کنید.");
        }
    };
    return (
        <div className="container py-8 mt-4 lg:mt-7 pb-14 lg:pb-8">
            <Breadcrumb isCheckout={true} />
            <Stepper activeIndex={2} />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-10 sm:mt-13 md:mt-14">

                {/* فرم پرداخت */}
                <div className="lg:col-span-8">
                    <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-6 shadow-lg">
                        <h2 className="text-lg sm:text-xl font-bold text-gray-800 mb-6 pb-4 border-b border-gray-200 flex items-center gap-2">
                            <FaCreditCard color="#be185d" size={23} className="mb-1" />
                            روش پرداخت
                        </h2>

                        <form id="payment-form" onSubmit={handleSubmit(onSubmit)} className="space-y-6">

                            {/* دکمه‌های انتخاب روش پرداخت */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <button
                                    type="button"
                                    onClick={() => setPaymentMethod("card")}
                                    className={`flex flex-col items-center justify-center p-5 rounded-xl border-2 transition-all duration-300 ${paymentMethod === "card"
                                        ? "border-pink-500 bg-pink-50"
                                        : "border-gray-200 hover:border-pink-300 bg-white"
                                        }`}
                                >
                                    <FaCreditCard size={28} className={paymentMethod === "card" ? "text-pink-700" : "text-gray-400"} />
                                    <span className="mt-2 font-bold text-gray-700">کارت بانکی</span>
                                </button>

                                <button
                                    type="button"
                                    onClick={() => setPaymentMethod("wallet")}
                                    className={`flex flex-col items-center justify-center p-5 rounded-xl border-2 transition-all duration-300 ${paymentMethod === "wallet"
                                        ? "border-pink-500 bg-pink-50"
                                        : "border-gray-200 hover:border-pink-300 bg-white"
                                        }`}
                                >
                                    <FaWallet size={28} className={paymentMethod === "wallet" ? "text-pink-700" : "text-gray-400"} />
                                    <span className="mt-2 font-bold text-gray-700">کیف پول</span>
                                </button>
                            </div>

                            {/* فیلدهای کارت بانکی (فقط اگر کارت انتخاب شده باشد) */}
                            {paymentMethod === "card" && (
                                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-100">
                                    {cardFields.map((field) => (
                                        <div key={field.name} className={field.colSpan}>
                                            <label className="block text-sm font-bold text-gray-700 mb-3">
                                                {field.label}
                                            </label>
                                            <input
                                                type="text"
                                                dir={field.dir}
                                                placeholder={field.placeholder}
                                                {...register(field.name)}
                                                className={`
                          w-full px-4 py-3.5
                          border-2 rounded-xl
                          focus:outline-none focus:ring-4 transition-all duration-300
                          text-gray-800 font-medium
                          ${field.textAlign} ${field.fontClass}
                          ${errors[field.name]
                                                        ? "border-red-300 focus:border-red-500 focus:ring-red-100"
                                                        : "border-pink-200 focus:border-pink-500 focus:ring-pink-100"
                                                    }
                        `}
                                            />
                                            {errors[field.name] && (
                                                <p className="mt-2 text-xs text-red-500">
                                                    {errors[field.name].message}
                                                </p>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            )}

                            {/* پیام موفقیت کیف پول */}
                            {paymentMethod === "wallet" && (
                                <div className="pt-4 border-t border-gray-100 flex items-center gap-3 bg-green-50 border border-green-200 p-5 rounded-xl">
                                    <FaCheckCircle size={24} className="text-green-500" />
                                    <div>
                                        <p className="text-sm font-bold text-green-800">موجودی کیف پول کافی است.</p>
                                        <p className="text-xs text-green-600 mt-1">مبلغ {total.toLocaleString("fa-IR")} تومان از کیف پول شما کسر خواهد شد.</p>
                                    </div>
                                </div>
                            )}

                            {/* لینک بازگشت در موبایل */}
                            <div className="pt-4 border-t border-gray-200 lg:hidden flex justify-start">
                                <Link
                                    to="/shipping"
                                    className="text-sm text-gray-500 hover:text-pink-700 flex items-center gap-1 transition-colors"
                                >
                                    بازگشت به اطلاعات ارسال
                                    <FaChevronLeft size={12} />
                                </Link>
                            </div>
                        </form>
                    </div>
                </div>

                {/* خلاصه سفارش */}
                <div className="hidden lg:block lg:col-span-4">
                    <div className="bg-white rounded-2xl border border-gray-100 p-4 sm:p-5 shadow-lg sticky top-24">
                        <h2 className="text-lg sm:text-xl font-bold text-gray-800 mb-4 border-b pb-3">
                            خلاصه سفارش
                        </h2>

                        <div className="max-h-60 overflow-y-auto mb-4 space-y-3 pr-1 custom-scrollbar">
                            {selectedItems.map((item) => (
                                <div key={item.id} className="flex justify-between items-center text-sm">
                                    <span className="text-gray-600 line-clamp-1 flex-1 ml-2">{item.name}</span>
                                    <span className="text-gray-400 text-xs whitespace-nowrap">{item.quantity} عدد</span>
                                </div>
                            ))}
                        </div>

                        <div className="space-y-3 bg-gray-50 rounded-xl p-4 mb-6">
                            <div className="flex justify-between text-sm text-gray-600">
                                <span>تعداد اقلام:</span>
                                <span className="font-bold">{itemsCounter} عدد</span>
                            </div>
                            <div className="flex justify-between text-base font-bold text-gray-800 pt-3 border-t border-gray-200">
                                <span>مبلغ قابل پرداخت:</span>
                                <span className="text-pink-700">{total.toLocaleString("fa-IR")} تومان</span>
                            </div>
                        </div>

                        <div className="flex flex-col gap-4">
                            <FormButton type="submit" form="payment-form" isLoading={isSubmitting}>
                                پرداخت و اتمام خرید
                            </FormButton>

                            <div className="mt-2 flex items-center justify-center gap-2 text-xs text-gray-500">
                                <FaShieldAlt className="text-green-600" />
                                <span>پرداخت امن و ضمانت بازگشت کالا</span>
                            </div>

                            <Link
                                to="/shipping"
                                className="text-center text-xs sm:text-sm text-gray-500 hover:text-pink-700 flex justify-center items-center gap-1 transition-colors"
                            >
                                بازگشت به اطلاعات ارسال
                                <FaChevronLeft size={12} />
                            </Link>
                        </div>
                    </div>
                </div>

                {/* نوار موبایل */}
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
                            <button
                                type="submit"
                                form="payment-form"
                                disabled={isSubmitting}
                                className="flex items-center justify-center gap-1.5 sm:gap-2 bg-box hover:bg-pink-800 text-white font-bold py-3 sm:py-3.5 px-8 sm:px-8 rounded-xl transition shadow-lg shadow-pink-700/30 text-sm sm:text-sm disabled:opacity-60 disabled:cursor-not-allowed"
                            >
                                {isSubmitting ? (
                                    <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                                ) : (
                                    <span className="text-[0.95rem] font-bold">پرداخت نهایی</span>
                                )}
                            </button>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}

export default Payment;