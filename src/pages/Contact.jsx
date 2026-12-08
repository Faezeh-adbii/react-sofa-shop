import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";
import {
  FaPaperPlane,
} from "react-icons/fa";

import Breadcrumb from "../components/Breadcrumb";
import { contactSchema } from "../utils/validations/contactSchema";
import { contactFields } from "../constants/contactFields";
import { contactItems } from "../constants/contactItem.jsx";
import { Link } from "react-router-dom";
import { socialLinks } from "../constants/socialLinks.jsx";
import Loader from "../components/loader/Loader.jsx";
import BackgroundBlobs from "../components/BackgroundBlobs.jsx";

function Contact() {
  const {
    handleSubmit,
    reset,
    register,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data) => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      toast.success("پیام شما با موفقیت ارسال شد. به زودی با شما تماس می‌گیریم.");
      reset();
    } catch (error) {
      toast.error("خطا در ارسال پیام. لطفاً دوباره تلاش کنید.");
    }
  };

  return (
    <div className="relative min-h-screen bg-gray-50 overflow-hidden pb-8 sm:pb-14">
      {/* افکت‌های پس‌زمینه */}
      <BackgroundBlobs/>

      <div className="container relative z-10 py-8 mt-4 lg:mt-7 px-4 sm:px-6">
        {/* راهنما*/}
        <Breadcrumb categoryName="تماس با ما" />

        {/* هدر صفحه */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-16 mt-6 sm:mt-10">
          <span className="inline-block py-1 px-3 sm:px-4 rounded-full bg-pink-100 text-pink-700 text-xs sm:text-sm font-bold mb-3 sm:mb-4">
            پشتیبانی ۲۴ ساعته
          </span>
          <h1 className="text-[1.7rem] sm:text-3xl md:text-4xl font-black text-gray-800 mb-4 sm:mb-6 leading-tight">
            بیایید با هم <span className="text-transparent bg-clip-text bg-linear-to-l from-pink-600 to-pink-900">صحبت کنیم</span>
          </h1>
          <p className="text-gray-500 text-[0.87rem] sm:text-sm md:text-base leading-6 sm:leading-8">
            ما همیشه مشتاق شنیدن صدای شما هستیم. چه سوالی درباره محصولات داشته باشید، چه پیشنهادی برای بهتر شدن، تیم ما آماده پاسخگویی است.
          </p>
        </div>

        {/*  باکس اصلی (فرم و اطلاعات)  */}
        <div className="bg-white/80 backdrop-blur-xl rounded-3xl sm:rounded-[2.5rem] shadow-[0_20px_50px_-15px_rgba(0,0,0,0.1)] border border-white/50 overflow-hidden flex flex-col lg:flex-row max-w-6xl mx-auto">

          {/*  اطلاعات تماس  */}
          <div className="lg:w-2/5 p-6 sm:p-10 lg:p-12 relative overflow-hidden bg-linear-to-br from-pink-800 to-pink-950 text-white rounded-t-3xl lg:rounded-tr-none lg:rounded-l-3xl">
            <div className="absolute top-0 right-0 w-48 h-48 sm:w-64 sm:h-64 bg-white/5 rounded-full mix-blend-overlay filter blur-2xl"></div>
            <div className="absolute bottom-0 left-0 w-32 h-32 sm:w-48 sm:h-48 bg-black/20 rounded-full mix-blend-overlay filter blur-xl"></div>

            <div className="relative z-10 h-full flex flex-col justify-between">
              <div className="flex flex-col items-center lg:items-start text-center lg:text-right w-full">
                <h3 className="text-xl sm:text-2xl font-bold mb-6 sm:mb-8 text-white " >اطلاعات تماس</h3>

                <div className="space-y-6 sm:space-y-8 w-full flex flex-col items-center lg:items-start">
                  {contactItems.map(item => (
                    <div
                      key={item.id}
                      className="flex flex-col items-center lg:items-start w-full gap-2"
                    >
                      <div className="flex flex-row items-center justify-center lg:justify-start gap-3 sm:gap-4 w-full lg:w-auto">
                        <div className="bg-white/10 p-2.5 sm:p-3 rounded-xl sm:rounded-2xl group-hover:bg-white/20 transition-all duration-300 shrink-0">
                          {item.icon}
                        </div>
                        <h4 className="font-semibold text-[0.89rem] sm:text-sm text-pink-200">
                          {item.title}
                        </h4>
                      </div>

                      <div className="text-center lg:text-right w-full lg:pr-14">
                        <div className=" text-gray-300 leading-5 sm:leading-6">
                          {item.content}
                        </div>
                      </div>

                    </div>
                  ))}
                </div>
              </div>

              {/* 👇 بخش دوم: شبکه‌های اجتماعی */}
              <div className="mt-8 sm:mt-5 pt-6 sm:pt-8 border-t border-white/10 flex flex-col items-center lg:items-start w-full">
                <p className="text-[0.87rem] sm:text-sm md:text-sm text-pink-200 mb-3 sm:mb-4 text-center lg:text-right">
                  ما را در شبکه‌های اجتماعی دنبال کنید:
                </p>
                <div className="flex justify-center lg:justify-start gap-2 sm:gap-3 w-full">
                  {socialLinks.map((social) => (
                    <Link
                      key={social.id}
                      to={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-white/10 p-2.5 sm:p-3 rounded-lg sm:rounded-xl hover:bg-pink-600 hover:-translate-y-1 transition-all duration-300 flex items-center justify-center"
                    >
                      {social.icon}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* ستون راست: فرم (سفید) */}
          <div className="lg:w-3/5 p-6 sm:p-10 lg:p-12 bg-white">
            <h3 className="text-lg sm:text-2xl font-bold text-gray-800 mb-1 sm:mb-2">پیام خود را ارسال کنید</h3>
            <p className="text-xs sm:text-sm text-gray-500 mb-6 sm:mb-8">معمولاً در کمتر از ۲ ساعت پاسخ می‌دهیم.</p>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 sm:space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                {contactFields.map((field) => (
                  <div key={field.name} className={field.colSpan}>
                    <label className="text-sm font-bold text-gray-600 mb-1.5 sm:mb-2 block">
                      {field.label}
                    </label>
                    <input
                      type={field.type}
                      dir={field.dir}
                      placeholder={field.placeholder}
                      {...register(field.name)}
                      className={`
                          w-full px-4 py-3.5
                          bg-gray-50
                          border-2 rounded-xl
                          focus:outline-none focus:ring-4 transition-all duration-300
                          text-gray-800 font-medium
                          placeholder:text-sm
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

              <div>
                <label className="text-sm font-bold text-gray-600 mb-1.5 sm:mb-2 block">متن پیام</label>
                <textarea
                  rows="4"
                  placeholder="چطور می‌توانیم کمک کنیم؟"
                  {...register("message")}
                  className={`
                        w-full px-4 py-3.5
                        bg-gray-50
                        border-2 rounded-xl
                        focus:outline-none focus:ring-4 transition-all duration-300
                        text-gray-800 font-medium
                        resize-none placeholder:text-sm
                        ${errors.message
                      ? "border-red-300 focus:border-red-500 focus:ring-red-100"
                      : "border-pink-200 focus:border-pink-500 focus:ring-pink-100"
                    }
  `}
                ></textarea>
                {errors.message && (
                  <p className="text-[10px] sm:text-xs text-red-500 mt-1">
                    {errors.message.message}
                  </p>
                )}
              </div>

              {/* دکمه */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-linear-to-l from-pink-700 to-pink-900 hover:from-pink-800 hover:to-pink-950 text-white font-bold py-3.5 sm:py-4 rounded-xl text-sm sm:text-base transition-all duration-300 shadow-lg shadow-pink-700/30 flex items-center justify-center gap-2 disabled:opacity-70 group"
              >
                {isSubmitting ? (
                  <Loader size={24} color="#ffff" />
                ) : (
                  <>
                    <span>ارسال پیام</span>
                    <FaPaperPlane className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </>
                )}
              </button>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Contact;