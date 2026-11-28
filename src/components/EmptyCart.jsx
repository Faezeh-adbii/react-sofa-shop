import React from 'react'
import { FaShoppingCart } from 'react-icons/fa';
import { Link } from 'react-router-dom';

function EmptyCart() {
    return (
        <div className="container py-12 md:py-20 flex flex-col items-center justify-center text-center px-4">
            <div className="bg-pink-50 p-6 md:p-8 rounded-full mb-5 md:mb-6">
                <FaShoppingCart className="text-pink-700 text-5xl md:text-6xl" />
            </div>
            <h2 className="text-xl md:text-3xl font-bold text-gray-800 mb-2 md:mb-3">
                سبد خرید شما خالی است!
            </h2>
            <p className="text-gray-500 text-sm md:text-base max-w-md mb-6 md:mb-8 leading-6 md:leading-7 px-2">
                به نظر می‌رسد هنوز محصولی به سبد خرید خود اضافه نکرده‌اید.
                می‌توانید از میان محصولات متنوع ما، مبل دلخواه خود را انتخاب کنید.
            </p>
            <div className="flex flex-row flex-wrap gap-3 w-full justify-center mt-4">
                <Link
                    to="/products"
                    className="text-center bg-pink-700 hover:bg-pink-800 text-white font-bold py-2.5 px-6 rounded-xl transition duration-300 shadow-lg shadow-pink-700/20 text-sm sm:text-base"
                >
                    مشاهده محصولات
                </Link>
                <Link
                    to="/"
                    className="text-center bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 font-bold py-2.5 px-6 rounded-xl transition duration-300 text-sm sm:text-base"
                >
                    بازگشت به صفحه اصلی
                </Link>
            </div>
        </div>
    );
}

export default EmptyCart