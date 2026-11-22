import React, { createContext, useState } from 'react'

export const CartContext = createContext()

function CartProvider({ children }) {

    const [cartItems, setCartItems] = useState([])
    //تابع افزودن به سبد خرید
    const addToCart = (product) => {
        setCartItems(prevItems => {
            // محصول وجود دارد یا خیر
            const existingItem = prevItems.find(i => i.id === product.id)
            //در صورت وجود
            if (existingItem) {
                return prevItems.map(i => i.id === product.id ? { ...i, quantity: i.quantity + 1 } : i)
            } else {
                return [...prevItems, { ...product, quantity: 1 }]
            }
        })
    }

    //  تابع حذف محصول از سبد خرید 
    const removeFromCart = (productId) => {
        setCartItems((prevItems) => prevItems.filter(i => i.id !== productId))
    }

    //تابع  تعداد کل آیتم سبد خرید
    const cartCount = cartItems.reduce(
        (total, item) => total + item.quantity,
        0
    )
    return (
        <CartContext.Provider value={{ cartItems, addToCart, cartCount , removeFromCart }}>
            {children}
        </CartContext.Provider>
    )
}
export default CartProvider