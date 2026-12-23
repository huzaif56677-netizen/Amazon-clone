import type { currProduct } from "../types/cart.js";

const savedCart = localStorage.getItem("cart");
export const currProductArray: currProduct[] = savedCart ? JSON.parse(savedCart) : [];

export function saveCart() {
    localStorage.setItem("cart", JSON.stringify(currProductArray));
}


export function getCartCount() {
    return currProductArray.reduce((acc, curr) => acc + curr.quantity, 0);
}
