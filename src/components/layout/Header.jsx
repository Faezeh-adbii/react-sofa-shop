import React from "react";
import { Link } from "react-router-dom";
import { FaRegUser } from "react-icons/fa";
import { MdOutlineShoppingCart } from "react-icons/md";

import Logo from "../Logo";
import SearchHeader from "../search/SearchHeader";
import NavBar from "../navBar/NavBar";
import { headerClasses } from "../../constants/HeaderStyle";
import User from "./User";
import { useCart } from "../../hooks/useCart";

function Header() {
  const { cartCount } = useCart()
  return (
    <>
      <header className="bg-gray-300/30">
        <div className={headerClasses}>
          <h4 className="text-xl font-bold text-white "> فروشگاه مبل آرا </h4>
        </div>
        <div className="container pt-15 lg:pt-20 lg:block flex justify-between items-center">
          <div className="flex order-2 w-full">
            <div className="w-full lg:flex hidden ">
              <Logo />
            </div>
            <div className="w-full flex justify-center lg:mt-2 ">
              <SearchHeader />
            </div>
            <div className="w-full flex justify-end mt-0 lg:mt-3">
              <User />
              <Link
                className="relative flex justify-center items-center bg-linear-to-l h-0 py-5 px-4 from-pink-900 to-pink-700 rounded-xl hover:bg-linear-to-l hover:from-pink-700 hover:to-pink-900 shrink-0"
                to="/checkout"
              >
                <MdOutlineShoppingCart className="text-white font-bold " />
                <span className="text-white font-bold text-[15px] ms-2">
                  سبد خرید
                </span>
                {/* نشانگر تعداد */}
                {cartCount > 0 && (
                  <span className="absolute -top-1.5 sm:-top-2 -right-1.5 sm:-right-2 flex items-center justify-center min-w-[25px] sm:min-w-[22px] h-[25px] sm:h-[22px] px-1 pt-1 bg-white text-pink-700 text-[14px] sm:text-[15px] font-extrabold rounded-full shadow-[0_0_10px_rgba(255,255,255,0.5)] border-2 border-pink-700 animate-bounce">
                    {cartCount}
                  </span>
                )}
              </Link>
            </div>
          </div>
          <div className="w-72 lg:w-full order-1">
            <NavBar />
          </div>
        </div>
      </header>
    </>
  );
}

export default Header;
