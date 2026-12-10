import React from "react";
import { FaBuilding, FaHandshake, FaCheckCircle, FaArrowLeft } from "react-icons/fa";
import { Link } from "react-router-dom";

import { organizations } from "../constants/organization";
import Breadcrumb from "../components/Breadcrumb";
import { benefits } from "../constants/benefits"
import  BackgroundBlobs from "../components/BackgroundBlobs"

function Organization() {

  return (
    <div className="container relative bg-gray-50 overflow-hidden pb-8 pt-15">
      <BackgroundBlobs/>
      {/* مسیر راهنما */}
      <Breadcrumb categoryName="سازمان‌های طرف قرارداد" />

      {/* بخش هدر صفحه */}
      <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16 mt-6 sm:mt-10 px-4 sm:px-0">
        {/* 👇 رسپانسیو کردن دایره آیکون */}
        <div className="bg-pink-50 w-16 h-16 sm:w-20 sm:h-20 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6">
          <FaHandshake className="text-pink-700 text-3xl sm:text-4xl" />
        </div>

        {/* 👇 رسپانسیو کردن تیتر */}
        <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-extrabold text-gray-800 mb-3 sm:mb-4 leading-tight sm:leading-normal">
          همکاری با سازمان‌ها و مجموعه‌های بزرگ
        </h1>

        {/* 👇 رسپانسیو کردن متن توضیحات */}
        <p className="text-gray-500 text-xs sm:text-sm md:text-base leading-6 sm:leading-7">
          فروشگاه مبل آرا افتخار همکاری با بزرگترین سازمان‌ها، هتل‌ها، شرکت‌ها و مجتمع‌های مسکونی را دارد.
          ما با ارائه مشاوره تخصصی و محصولات باکیفیت، در تجهیز فضاهای شما همراهی می‌کنیم.
        </p>
      </div>

      {/* بخش لیست سازمان‌ها */}
      <div className="mb-16">
        {/* 👇 رسپانسیو کردن تیتر */}
        <h2 className="text-lg sm:text-xl font-bold text-gray-800 mb-6 flex items-center gap-2 border-b pb-3">
          <FaBuilding className="text-pink-700" />
          سازمان‌های همکار ما
        </h2>

        {/* 👇 اصلاح فاصله و اضافه کردن gap رسپانسیو */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {organizations.map((org) => (
            <div
              key={org.id}
              className="bg-white rounded-2xl border border-gray-100 mx-4 md:mx-0 flex flex-col shadow-sm hover:shadow-lg transition-shadow duration-300 overflow-hidden"
            >
              {/* 👇 تنظیم ارتفاع عکس‌ها برای سایزهای مختلف صفحه */}
              <div className="w-full h-48 sm:h-52 md:h-56 relative">
                <img
                  src={org.logo}
                  alt={org.name}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* عنوان سازمان */}
              <div className="p-3 sm:p-4 flex-1 flex items-center justify-center">
                <h3 className="text-sm sm:text-base font-bold text-gray-800 text-center">
                  {org.name}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* بخش مزایای همکاری */}
      <div className="bg-gray-50 rounded-2xl sm:rounded-3xl p-5 sm:p-6 md:p-10 mb-10 sm:mb-16">
        {/* 👇 رسپانسیو کردن تیتر */}
        <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-800 mb-6 sm:mb-8 text-center">
          مزایای خرید سازمانی از مبل آرا
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          {/* 👇 مپ زدن روی آرایه مزایا */}
          {benefits.map((benefit) => (
            <div
              key={benefit.id}
              className="flex items-start gap-3 sm:gap-4 bg-white p-4 sm:p-5 rounded-xl sm:rounded-2xl shadow-sm"
            >
              <FaCheckCircle className="text-green-500 text-lg sm:text-xl shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-gray-800 mb-1.5 sm:mb-2 text-sm sm:text-base">
                  {benefit.title}
                </h4>
                <p className="text-xs sm:text-sm text-gray-500 leading-6">
                  {benefit.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* دعوت به همکاری  */}
      <div className="bg-linear-to-br from-pink-950 via-pink-900 to-pink-950 wavy rounded-2xl sm:rounded-3xl py-10 px-4 sm:px-6 md:p-14 text-center relative overflow-hidden mb-3 sm:mb-6">
        <div className="relative z-10">
          <h2 className="text-lg sm:text-2xl md:text-3xl font-bold text-white mb-3 sm:mb-4 leading-tight sm:leading-normal">
            می‌خواهید با ما همکاری کنید؟
          </h2>
          <p className="text-pink-100 text-xs sm:text-sm md:text-base mb-6 sm:mb-8 max-w-2xl mx-auto leading-6 sm:leading-7">
            اگر شما هم به دنبال تجهیز فضای اداری یا تجاری خود با مبلمان باکیفیت هستید، همین حالا با کارشناسان ما در ارتباط باشید.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center mb-4 justify-center gap-2 bg-white text-pink-900 text-sm sm:text-base font-bold py-2.5 sm:py-3 px-6 sm:px-8 rounded-xl hover:bg-gray-100 transition shadow-lg w-full sm:w-auto"
          >
            تماس با واحد فروش سازمانی
            <FaArrowLeft size={14} />
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Organization;