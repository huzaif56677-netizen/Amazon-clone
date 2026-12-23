import { currProductArray, getCartCount } from "../data/cart.js";
import type { currProduct } from "../types/cart";


const checkoutQuan = document.querySelector(".checkoutQuan") as HTMLSpanElement;

const currentCartCount = getCartCount();
checkoutQuan.innerHTML = `${currentCartCount}`;

