import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { IoMdClose } from "react-icons/io";
import { FaUserLock } from "react-icons/fa";

function LoginRequiredModal({ isOpen, onClose }) {
  const navigate = useNavigate();
  const location = useLocation(); 

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="bg-white rounded-2xl w-full max-w-md p-6 shadow-2xl relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 bg-gray-100 p-1.5 rounded-full transition-colors"
        >
          <IoMdClose size={20} />
        </button>

        <div className="text-center mt-4">
          <div className="bg-pink-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <FaUserLock className="text-pink-700 text-2xl" />
          </div>
          <h3 className="text-lg font-bold text-gray-800 mb-2">ثبت سفارش</h3>
          <p className="text-sm text-gray-500 mb-6 leading-6">
            برای ثبت سفارش، لطفاً ابتدا وارد حساب کاربری خود شوید.
          </p>
          <button
            onClick={() => navigate("/login", { state: { from: location.pathname } })}
            className="w-full bg-pink-700 hover:bg-pink-800 text-white font-bold py-3 rounded-xl transition shadow-md"
          >
            ورود به حساب کاربری
          </button>
        </div>
      </div>
    </div>
  );
}

export default LoginRequiredModal;