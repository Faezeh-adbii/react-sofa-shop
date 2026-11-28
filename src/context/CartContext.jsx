import React, { createContext, useCallback, useEffect, useMemo, useReducer, useState } from 'react'
import { recalculate } from '../utils/cartUtils';

export const CartContext = createContext()
const ACTIONS = {
    ADD_TO_CART: "ADD_TO_CART",
    REMOVE_FROM_CART: "REMOVE_FROM_CART",
    INCREASE_QUANTITY: "INCREASE_QUANTITY",
    DECREASE_QUANTITY: "DECREASE_QUANTITY",
    CLEAR_CART: "CLEAR_CART",
    SET_CHECKOUT: "SET_CHECKOUT",
    HYDRATE: "HYDRATE",
};

const initialState = {
    selectedItems: [],
    itemsCounter: 0,
    total: 0,
    checkout: false,
}
const cartReducer = (state, action) => {
    switch (action.type) {
        case ACTIONS.ADD_TO_CART: {
            const product = action.payload;
            const existing = state.selectedItems.find(
                (i) => i.id === product.id
            );

            const newItems = existing
                ? state.selectedItems.map((i) =>
                    i.id === product.id ? { ...i, quantity: i.quantity + 1 } : i
                )
                : [...state.selectedItems, { ...product, quantity: 1 }];

            return recalculate(state, newItems);
        }
        case ACTIONS.REMOVE_FROM_CART: {
            const newItems = state.selectedItems.filter(i => i.id !== action.payload)
            return recalculate(state, newItems)
        }
        case ACTIONS.INCREASE_QUANTITY: {
            const newItems = state.selectedItems.map(i =>
                i.id === action.payload && i.quantity < (i.stock ?? Infinity)
                    ? { ...i, quantity: i.quantity + 1 }
                    : i
            )
            return recalculate(state, newItems);
        }
        case ACTIONS.DECREASE_QUANTITY: {
            const newItems = state.selectedItems.map(i => i.id === action.payload ? { ...i, quantity: i.quantity - 1 } : i)
                .filter(i => i.quantity > 0)
            return recalculate(state, newItems)
        }
        //خالی کردن سبد
        case ACTIONS.CLEAR_CART:
            return { ...state, selectedItems: [], itemsCounter: 0, total: 0 }
        // ست کردن وضعیت تسویه (true/false)
        case ACTIONS.SET_CHECKOUT:
            return { ...state, checkout: action.payload }
        // بارگذاری سبد از localStorage هنگام شروع
        case ACTIONS.HYDRATE: {
            const items = Array.isArray(action.payload) ? action.payload : [];
            return recalculate(state, items);
        }
        default:
            return state
    }
}

function CartProvider({ children }) {

    const [state, dispatch] = useReducer(cartReducer, initialState)

    useEffect(() => {
        try {
            const saved = JSON.parse(localStorage.getItem("cart") || "[]");
            if (Array.isArray(saved) && saved.length > 0) {
                dispatch({ type: ACTIONS.HYDRATE, payload: saved });
            }
        } catch {
        }
    }, []);

    useEffect(() => {
        localStorage.setItem("cart", JSON.stringify(state.selectedItems));
    }, [state.selectedItems]);

    const addToCart = useCallback(
        (product) => dispatch({ type: ACTIONS.ADD_TO_CART, payload: product }),
        []
    );

    const removeFromCart = useCallback(
        (productId) =>
            dispatch({ type: ACTIONS.REMOVE_FROM_CART, payload: productId }),
        []
    );

    const increaseQuantity = useCallback(
        (productId) =>
            dispatch({ type: ACTIONS.INCREASE_QUANTITY, payload: productId }),
        []
    );

    const decreaseQuantity = useCallback(
        (productId) =>
            dispatch({ type: ACTIONS.DECREASE_QUANTITY, payload: productId }),
        []
    );
    const clearCart = useCallback(() => dispatch({ dispatch: ACTIONS.CLEAR_CART }),
        []
    );
    const setCheckout = useCallback(value => dispatch({ dispatch: ACTIONS.SET_CHECKOUT, payload: value }),
        []
    );


    const value = useMemo(
        () => ({
            // state اصلی
            selectedItems: state.selectedItems,
            itemsCounter: state.itemsCounter,
            total: state.total,
            checkout: state.checkout,

            // aliasهای سازگاری با کد قبلی
            cartItems: state.selectedItems,
            cartCount: state.itemsCounter,

            // actions
            addToCart,
            removeFromCart,
            increaseQuantity,
            decreaseQuantity,
            clearCart,
            setCheckout,
        }),
        [
            state.selectedItems,
            state.itemsCounter,
            state.total,
            state.checkout,
            addToCart,
            removeFromCart,
            increaseQuantity,
            decreaseQuantity,
            clearCart,
            setCheckout,
        ]
    );

    return (
        <CartContext.Provider value={value}>
            {children}
        </CartContext.Provider>
    )
}
export default CartProvider