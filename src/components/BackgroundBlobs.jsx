import React from 'react'

function BackgroundBlobs() {
    return (
        <div className=" absolute inset-0 overflow-hidden pointer-events-none z-0">
            {/* بلاب سمت راست بالا */}
            <div className="absolute top-0 right-0 w-64 h-64 sm:w-[500px] sm:h-[500px] bg-pink-100 rounded-full mix-blend-multiply filter blur-3xl opacity-50 translate-x-1/3 -translate-y-1/3"></div>

            {/* بلاب سمت چپ پایین */}
            <div className="absolute bottom-0 left-0 w-64 h-64 sm:w-[500px] sm:h-[500px] bg-purple-100 rounded-full mix-blend-multiply filter blur-3xl opacity-50 -translate-x-1/3 translate-y-1/3"></div>
        </div>

    )
}

export default BackgroundBlobs