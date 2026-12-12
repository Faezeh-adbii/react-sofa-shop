import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";
import {
  FaChevronLeft,
  FaCheckCircle,
  FaCalculator,
  FaUserTie,
  FaUserClock,
  FaShieldAlt,
  FaArrowLeft,
} from "react-icons/fa";

import Breadcrumb from "../components/Breadcrumb";
import BackgroundBlobs from "../components/BackgroundBlobs";
import MoblImage from "../assets/mobl-cropped.webp";
import offic from "../assets/offic.jpg";
import retire from "../assets/retire.jpg";
import { terms } from "../constants/terms";
import { calculatorSchema } from "../utils/validations/calculatorSchema";


function InstallmentSales() {
  // وضعیت تب فعال (پیش‌فرض: کارمندان)
  const [activeTab, setActiveTab] = useState("employees");
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(calculatorSchema),
    defaultValues: {
      amount: "۱۰۰,۰۰۰,۰۰۰",
      months: "12",
    },
  });

  // تماشای لحظه‌ای مقادیر برای محاسبه
  const amountValue = watch("amount");
  const monthsValue = watch("months");

  // تابع تبدیل رشته به عدد
  const parseAmount = (str) => {
    if (!str) return 0;
    const cleanStr = str.replace(/,/g, "").replace(/[۰-۹]/g, (d) => "۰۱۲۳۴۵۶۷۸۹".indexOf(d));
    return Number(cleanStr) || 0;
  };

  // محاسبه‌ی قسط
  const calculateInstallment = () => {
    const principal = parseAmount(amountValue);
    const months = Number(monthsValue);
    if (principal === 0 || months === 0) return 0;

    // سود ۱۵ درصد سالانه
    const interestRate = 0.15;
    const totalWithInterest = principal + (principal * interestRate * (months / 12));

    return Math.round(totalWithInterest / months);
  };

  const installmentValue = calculateInstallment();

  // تابع ثبت فرم
  const onSubmit = (data) => {
    toast.success(
      `پیش‌فاکتور برای مبلغ ${data.amount} تومان با ${data.months} قسط به مبلغ تقریبی ${installmentValue.toLocaleString("fa-IR")} تومان ثبت شد.`
    );
  };

  return (
    <div className="bg-gray-50 relative overflow-hidden min-h-screen pb-10">
      <BackgroundBlobs />
      <div className="container py-8 mt-4 lg:mt-7">
        <Breadcrumb categoryName="خرید اقساطی" />

        {/*  هدر تصویری  */}
        <div className="relative rounded-4xl overflow-hidden mb-16 shadow-2xl mt-8 group h-auto lg:h-[500px]">
          <img
            src={MoblImage}
            alt="مبلمان اقساطی"
            className="absolute inset-0 w-full h-full object-cover object-center lg:object-[center_30%] transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-linear-to-l from-black/90 via-black/60 to-transparent"></div>
          <div className="absolute inset-0 bg-linear-to-t from-black/70 via-transparent to-black/20"></div>

          <div className="relative z-10 flex flex-col justify-center p-8 sm:p-12 lg:p-20 h-full w-full lg:w-3/4">
            <span className="bg-pink-600/90 text-white text-xs font-bold px-4 py-1.5 rounded-full mb-6 inline-block w-fit shadow-lg shadow-pink-900/50">
              شرایط ویژه مبل آرا
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-[1.3] mb-6">
              خرید مبلمان، <br />
              <span className="text-transparent bg-clip-text bg-linear-to-l from-pink-300 to-pink-500">
                بدون دغدغه مالی
              </span>
            </h1>
            <p className="text-gray-200 text-sm sm:text-base lg:text-lg leading-8 mb-10 max-w-lg font-medium">
              با همکاری بانک‌های معتبر، امکان خرید اقساطی تمامی محصولات با بازپرداخت تا ۳۶ ماه برای کارمندان و بازنشستگان فراهم شده است.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <Link
                to="/products"
                className="inline-flex items-center justify-center gap-2 bg-white text-pink-900 font-bold py-3.5 px-8 rounded-xl hover:bg-gray-100 transition-all duration-300 shadow-xl group/btn text-sm sm:text-base"
              >
                شروع خرید اقساطی
                <FaChevronLeft className="group-hover/btn:-translate-x-1 mb-[2px] transition-transform" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 bg-pink-800 text-white border border-white/30 backdrop-blur-md font-bold py-3.5 px-8 rounded-xl hover:bg-white/20 transition-all duration-300 text-sm sm:text-base"
              >
                مشاوره با کارشناس
              </Link>
            </div>
          </div>
        </div>

        <div className="max-w-5xl mx-auto mb-16">
          {/* دکمه‌های تب */}
          <div className="flex justify-center mb-8">
            <div className="bg-white p-2 rounded-2xl shadow-sm border border-gray-100 inline-flex gap-2">
              <button
                onClick={() => setActiveTab("employees")}
                className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm transition-all duration-300 ${
                  activeTab === "employees"
                    ? "bg-pink-800 text-white shadow-md"
                    : "text-gray-500 hover:bg-gray-50"
                }`}
              >
                <FaUserTie size={18} />
                ویژه کارمندان
              </button>
              <button
                onClick={() => setActiveTab("retirees")}
                className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm transition-all duration-300 ${
                  activeTab === "retirees"
                    ? "bg-pink-800 text-white shadow-md"
                    : "text-gray-500 hover:bg-gray-50"
                }`}
              >
                <FaUserClock size={18} />
                ویژه بازنشستگان
              </button>
            </div>
          </div>

          {/* محتوای تب‌ها */}
          <div className="bg-white rounded-4xl p-8 md:p-8 shadow-xl border border-gray-300 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-64 h-64 bg-pink-50 rounded-full mix-blend-multiply filter blur-3xl opacity-50 -translate-x-1/2 -translate-y-1/2"></div>

            <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-6">
                  {activeTab === "employees" ? "شرایط خرید برای کارمندان" : "شرایط خرید برای بازنشستگان"}
                </h2>
                <ul className="space-y-4 mb-8">
                  {terms.map((term) => (
                    <li key={term.id} className="flex items-start gap-3 text-sm md:text-base text-gray-500 font-medium">
                      <FaCheckCircle className="text-pink-600 text-lg shrink-0" />
                      <span>
                        {activeTab === "employees" ? term.employeeText : term.retireeText}
                      </span>
                    </li>
                  ))}
                </ul>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 text-pink-700 font-bold hover:text-pink-900 transition-colors text-sm"
                >
                  مشاوره تلفنی با کارشناسان
                  <FaArrowLeft size={12} />
                </Link>
              </div>

              {/* تصویر گرافیکی متناسب با تب */}
              <div className="hidden md:flex justify-center items-center relative perspective-1000">
                <div className="relative w-full max-w-[340px] h-[400px] rounded-4xl overflow-hidden shadow-2xl transform transition-transform duration-500 hover:scale-105">
                  <img
                    src={activeTab === "employees" ? offic : retire}
                    alt={activeTab === "employees" ? "محیط اداری" : "محیط آرام"}
                    className="w-full h-full object-cover transition-opacity duration-500"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent"></div>
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                    <div className="bg-white/20 backdrop-blur-md border border-white/30 w-12 h-12 rounded-xl flex items-center justify-center mb-4 shadow-lg">
                      {activeTab === "employees" ? (
                        <FaUserTie className="text-white text-xl" />
                      ) : (
                        <FaUserClock className="text-white text-xl" />
                      )}
                    </div>
                    <h3 className="text-xl font-bold mb-1">
                      {activeTab === "employees" ? "ویژه کارمندان" : "ویژه بازنشستگان"}
                    </h3>
                    <p className="text-xs text-gray-200">
                      {activeTab === "employees"
                        ? "خرید آسان با کسر از حقوق"
                        : "آرامش در خرید با شرایط ویژه"}
                    </p>
                  </div>
                </div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] bg-pink-100 rounded-full mix-blend-multiply filter blur-3xl opacity-60 -z-10"></div>
              </div>
            </div>
          </div>
        </div>

        {/*  محاسبه‌گر اقساط */}
        <div className="bg-white/80 backdrop-blur-xl rounded-3xl sm:rounded-4xl shadow-xl border border-gray-300  overflow-hidden max-w-5xl mx-auto flex flex-col lg:flex-row">
          <div className="lg:w-2/5 p-6 sm:p-10 lg:p-12 relative overflow-hidden bg-linear-to-br from-pink-800 to-pink-950 text-white rounded-t-3xl lg:rounded-tr-none lg:rounded-l-3xl flex flex-col justify-center">
            <div className="absolute top-0 right-0 w-48 h-48 sm:w-64 sm:h-64 bg-white/5 rounded-full mix-blend-overlay filter blur-2xl"></div>
            <div className="absolute bottom-0 left-0 w-32 h-32 sm:w-48 sm:h-48 bg-black/20 rounded-full mix-blend-overlay filter blur-xl"></div>

            <div className="relative z-10 flex flex-col justify-center items-center lg:justify-start lg:items-start">
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold mb-4">محاسبه‌گر اقساط</h2>
              <p className="text-pink-100 text-sm leading-7 mb-8">
                با استفاده از این ابزار می‌توانید مبلغ تقریبی اقساط ماهانه خود را
                محاسبه کنید. (اعداد نمایش داده شده تخمینی هستند)
              </p>
              <ul className="space-y-4">
                <li className="flex items-center gap-3 text-sm font-medium">
                  <FaShieldAlt className="text-pink-300 text-lg" />
                  اعتبارسنجی آنی بدون نیاز به مراجعه حضوری
                </li>
                <li className="flex items-center gap-3 text-sm font-medium">
                  <FaCheckCircle className="text-pink-300 text-lg" />
                  پیش‌پرداخت از ۰ تا ۳۰ درصد
                </li>
              </ul>
            </div>
          </div>
          <div className="lg:w-3/5 p-6 sm:p-10 lg:p-12 bg-white">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 sm:space-y-5">
              <div>
                <label className="text-sm font-bold text-gray-600 mb-1.5 sm:mb-2 block">
                  مبلغ کل خرید (تومان)
                </label>
                <input
                  type="text"
                  {...register("amount")}
                  className={`
                    w-full px-4 py-3.5 bg-gray-50 border-2 rounded-xl
                    focus:outline-none focus:ring-4 transition-all duration-300
                    text-gray-800 font-medium placeholder:text-sm
                    ${
                      errors.amount
                        ? "border-red-300 focus:border-red-500 focus:ring-red-100"
                        : "border-pink-200 focus:border-pink-500 focus:ring-pink-100"
                    }
                  `}
                />
                {errors.amount && (
                  <p className="mt-2 text-xs text-red-500">{errors.amount.message}</p>
                )}
              </div>
              <div>
                <label className="text-sm font-bold text-gray-600 mb-1.5 sm:mb-2 block">
                  تعداد اقساط (ماه)
                </label>
                <select
                  {...register("months")}
                  className="
                    w-full px-4 py-3.5 bg-gray-50 border-2 rounded-xl
                    focus:outline-none focus:ring-4 transition-all duration-300
                    text-gray-800 font-medium border-pink-200 
                    focus:border-pink-500 focus:ring-pink-100
                    appearance-none cursor-pointer
                  "
                  style={{
                    backgroundImage: `url("data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22%23BE185D%22%20d%3D%22M287%2069.4a17.6%2017.6%200%200%200-13-5.4H18.4c-5%200-9.3%201.8-12.9%205.4A17.6%2017.6%200%200%200%200%2082.2c0%205%201.8%209.3%205.4%2012.9l128%20127.9c3.6%203.6%207.8%205.4%2012.8%205.4s9.2-1.8%2012.8-5.4L287%2095c3.5-3.5%205.4-7.8%205.4-12.8%200-5-1.9-9.2-5.5-12.8z%22%2F%3E%3C%2Fsvg%3E")`,
                    backgroundRepeat: "no-repeat",
                    backgroundPosition: "left 1rem center",
                    backgroundSize: "12px",
                    accentColor: "#BE185D",
                  }}
                >
                  <option value="6" className="py-2 text-gray-800 bg-white">۶ ماه</option>
                  <option value="12" className="py-2 text-gray-800 bg-white">۱۲ ماه</option>
                  <option value="24" className="py-2 text-gray-800 bg-white">۲۴ ماه</option>
                  <option value="36" className="py-2 text-gray-800 bg-white">۳۶ ماه</option>
                </select>
                {errors.months && (
                  <p className="mt-2 text-xs text-red-500">{errors.months.message}</p>
                )}
              </div>
              <div className="bg-pink-50 rounded-xl p-4 sm:p-5 border border-pink-100 flex items-center justify-between">
                <span className="text-sm font-bold text-gray-600">مبلغ تقریبی هر قسط:</span>
                <span className="text-lg sm:text-xl font-bold text-pink-700">
                  {installmentValue.toLocaleString("fa-IR")}{" "}
                  <span className="text-xs sm:text-sm font-normal">تومان</span>
                </span>
              </div>
              <button
                type="submit"
                className="w-full bg-linear-to-l from-pink-700 to-pink-900 hover:from-pink-800 hover:to-pink-950 text-white font-bold py-3.5 sm:py-4 rounded-xl text-sm sm:text-base transition-all duration-300 shadow-lg shadow-pink-700/30 flex items-center justify-center gap-2 group"
              >
                <FaCalculator className="group-hover:scale-110 transition-transform duration-300" />
                درخواست پیش‌فاکتور
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default InstallmentSales;