import { products } from "../data/products.js";
import { currProductArray, saveCart } from "../data/cart.js";
import type { product } from "../types/cart.js";
import type { currProduct } from "../types/cart.js";
const productsGrid: HTMLDivElement = document.querySelector(".products-grid")!;


productsGrid.innerHTML = '';
products.forEach((eachproduct: product) => {
    const productId: string = eachproduct.id;
    productsGrid.innerHTML += `<div class="product-container" data-product-id = ${productId}>
          <div class="product-image-container">
            <img class="product-image"
              src="${eachproduct.image}">
          </div>

          <div class="product-name limit-text-to-2-lines">
           ${eachproduct.name}
          </div>

          <div class="product-rating-container">
            <img class="product-rating-stars"
              src="./images/ratings/rating-${eachproduct.rating.stars * 10}.png">
            <div class="product-rating-count link-primary">
              ${eachproduct.rating.count}
            </div>
          </div>

          <div class="product-price">
            $${Math.round(eachproduct.priceCents / 100)}
          </div>

          <div class="product-quantity-container">
            <select>
              <option selected value="1">1</option>
              <option value="2">2</option>
              <option value="3">3</option>
              <option value="4">4</option>
              <option value="5">5</option>
              <option value="6">6</option>
              <option value="7">7</option>
              <option value="8">8</option>
              <option value="9">9</option>
              <option value="10">10</option>
            </select>
          </div>

          <div class="product-spacer"></div>

          <div class="added-to-cart">
            <img src="images/icons/checkmark.png">
            Added
          </div>

          <button class="add-to-cart-button button-primary">
            Add to Cart
          </button>
        </div>
    `
});

// const addToCartBtns: NodeListOf<HTMLButtonElement> = document.querySelectorAll(".add-to-cart-button")!;




// addToCartBtns.forEach(btn => {
//     btn.addEventListener("click", () => {
//         addToCart(btn);
//     })
// });



productsGrid.addEventListener("click", (event) => {
    const target = event.target as HTMLElement;
    addToCart(target);



})

function addToCart(target: HTMLElement) {
    const addToCartBtn = target.closest(".add-to-cart-button");
    let cartquantity: number = Number(document.querySelector(".cart-quantity")!.textContent);
    const productDiv: HTMLElement = addToCartBtn?.closest(".product-container")!;


    if (productDiv) {
        const addedToCartDiv: HTMLDivElement = productDiv.querySelector(".added-to-cart")!;
        displayAddedToCart(addedToCartDiv);
        const productId = productDiv.dataset.productId!;
        const product: currProduct = {
            id: productId,
            quantity: 1
        }
        const pid = currProductArray.find((p) => {
            return p.id === productId
        })
        if (pid) {
            pid.quantity++;
        }
        else {
            currProductArray.push(product);
        }
        saveCart();

        cartquantity++;


        document.querySelector(".cart-quantity")!.textContent = String(cartquantity);


    }

}

function displayAddedToCart(addedToCartDiv: HTMLDivElement) {
    let timeoutId;
    addedToCartDiv.style.opacity = "1";
    if (timeoutId) {
        clearTimeout(timeoutId);
    }
    timeoutId = setTimeout(() => {
        addedToCartDiv.style.opacity = "0";
    }, 2000);
}
