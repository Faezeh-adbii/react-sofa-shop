import React from "react";
import { steps } from "../constants/steps";

function Stepper({ activeIndex }) {
  return (
    <div className="flex justify-center items-center mt-10 lg:mt-0 ">
      {steps.map((step, index) => (
        <div key={index} className="flex items-center">
          
          {/* دایره مرحله (آیکون یا شماره) */}
          <div
            className={`w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center  font-bold transition-all duration-300 ${
              index <= activeIndex
                ? "bg-pink-700 text-white shadow-lg shadow-pink-700/30"
                : "bg-page text-gray-500"
            }`}
          >
            {step.icon ? step.icon : (index + 1)}
          </div>
          {/* خط جداکننده */}
          {index < steps.length - 1 && (
            <div
              className={`w-28 h-[1.7px] sm:w-36 md:w-36 md:h-0.5  mx-2.5 transition-colors duration-300 ${
                index < activeIndex ? "bg-pink-700" : "bg-gray-300"
              }`}
            />
          )}
        </div>
      ))}
    </div>
  );
}

export default Stepper;