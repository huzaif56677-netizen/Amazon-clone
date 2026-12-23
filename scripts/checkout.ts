import { currProductArray, getCartCount, saveCart } from "../data/cart.js";
import type { currProduct, product } from "../types/cart";
import { products } from "../data/products.js";
import type { DateToFee } from "../types/order.js";


const checkoutQuan = document.querySelector(".checkoutQuan") as HTMLSpanElement;
const checkoutGrid = document.querySelector<HTMLElement>(".checkout-grid")!;
const checkoutListEle = document.querySelector(".order-summary")! as HTMLDivElement;


const currentCartCount = getCartCount();
checkoutQuan.innerHTML = `${currentCartCount}`;


const getFullDtailsOfEach = (id: string) => {
    const product = products.find((product) => {
        return product.id === id;
    })
    if (product) {
        return product;
    }
}

const getAmountAfterquan = (quantity: number, price: number) => {

    return quantity * price;
}



const getDatesAndFees = () => {
    const options: Intl.DateTimeFormatOptions = {
        weekday: "long",
        month: "long",
        day: "numeric",
    };
    const date = new Date();
    const dateToday = date.toLocaleDateString("en-GB", options);
    const tmr = new Date()

    const date1 = new Date();
    const date2 = new Date();
    const date3 = new Date();

    date1.setDate(date1.getDate() + 1);
    date2.setDate(date1.getDate() + 3);
    date3.setDate(date1.getDate() + 7);






    const DatesANDFeeArr: DateToFee[] = [
        {
            date: date1.toLocaleDateString("en-GB", options).replace(' ', ','),
            fee: "FREE"
        },
        {
            date: date2.toLocaleDateString("en-GB", options).replace(' ', ','),
            fee: 4.99
        },
        {
            date: date3.toLocaleDateString("en-GB", options).replace(' ', ','),
            fee: 9.99
        }
    ]

    // console.log(DatesANDFeeArr);
    return DatesANDFeeArr;

}





const DatesANDFeeArr = getDatesAndFees()

const displaycheckoutList = () => {
    ;
    checkoutListEle.innerHTML = '';
    let finalHtml = ``;
    currProductArray.forEach(product => {
        const currproduct: product = getFullDtailsOfEach(product.id)!;

        finalHtml += `
    <div class="cart-item-container" data-product-id="${product.id}">
          <div class="delivery-date">
            Delivery date: ${DatesANDFeeArr[product.deliveryoption ?? 0]?.date}                                                                         
          </div>

          <div class="cart-item-details-grid">
            <img class="product-image" src="${currproduct.image}">

            <div class="cart-item-details">
              <div class="product-name">
                ${currproduct.name}
              </div>
              <div class="product-price">
                $${Number((getAmountAfterquan(product.quantity, currproduct.priceCents) / 100).toFixed(2))}
              </div>
              <div class="product-quantity">
                <span>
                  Quantity: <span class="quantity-label">${product.quantity}</span>
                </span>
                <span class="update-quantity-link link-primary">
                  Update
                </span>
                <span class="delete-quantity-link link-primary">
                  Delete
                </span>
              </div>
            </div>

            <div class="delivery-options">
              <div class="delivery-options-title">
                Choose a delivery option:
              </div>
              <div class="delivery-option">
                <input type="radio" ${(product.deliveryoption ?? 0) === 0 ? "checked" : ""} class="delivery-option-input" value="0" name="delivery-option-${product.id}">
                <div>
                  <div class="delivery-option-date">
                    ${DatesANDFeeArr[0]?.date}                                                                                
                  </div>
                  <div class="delivery-option-price">
                    ${DatesANDFeeArr[0]?.fee} Shipping
                  </div>
                </div>
              </div>
              <div class="delivery-option">
                <input type="radio" ${product.deliveryoption === 1 ? "checked" : ""} class="delivery-option-input" value="1" name="delivery-option-${product.id}">
                <div>
                  <div class="delivery-option-date">
                    ${DatesANDFeeArr[1]?.date}
                  </div>
                  <div class="delivery-option-price">
                    $${DatesANDFeeArr[1]?.fee} - Shipping
                  </div>
                </div>
              </div>
              <div class="delivery-option">
                <input type="radio" ${product.deliveryoption === 2 ? "checked" : ""} class="delivery-option-input" value="2" name="delivery-option-${product.id}">
                <div>
                  <div class="delivery-option-date">
                    ${DatesANDFeeArr[2]?.date}
                  </div>
                  <div class="delivery-option-price">
                    $${DatesANDFeeArr[2]?.fee} - Shipping
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
    `
    });

    checkoutListEle.innerHTML = finalHtml;
}

const get_Total = () => {
    let total = 0;
    currProductArray.forEach((incartproduct) => {
        const productInfo = getFullDtailsOfEach(incartproduct.id)!;
        total += (getAmountAfterquan(incartproduct.quantity, productInfo?.priceCents));
    });
    return total;

}


const getShippingCost = () => {
    let cost = 0;
    currProductArray.forEach((product) => {
        if (product.deliveryoption === 1) {
            cost += 499;
        }
        else if (product.deliveryoption === 2) {
            cost += 999;
        }
    })
    return cost;
}

const updateOrderSummary = () => {
    const paymentSummary = document.querySelector(".payment-summary")!;
    const count = getCartCount();
    const total = get_Total();
    const shippingCost = getShippingCost();
    const TotalAfter_shipping = total + shippingCost;

    const tax = TotalAfter_shipping * 0.1;

    let content = ``;
    content = `
        <div class="payment-summary-title">
          Order Summary
        </div>

        <div class="payment-summary-row">
          <div class="count">Items (${count}):</div>
          <div class="payment-summary-money">$${(total / 100).toFixed(2)}</div>
        </div>

        <div class="payment-summary-row">
          <div>Shipping &amp; handling:</div>
          <div class="payment-summary-money">${shippingCost === 0 ? "FREE" : `$${((shippingCost) / 100).toFixed(2)}`}</div>
        </div>

        <div class="payment-summary-row subtotal-row">
          <div>Total before tax:</div>
          <div class="payment-summary-money">$${((TotalAfter_shipping) / 100).toFixed(2)}</div>
        </div>

        <div class="payment-summary-row">
          <div>Estimated tax (10%):</div>
          <div class="payment-summary-money">$${((tax) / 100).toFixed(2)}</div>
        </div>

        <div class="payment-summary-row total-row">
          <div>Order total:</div>
          <div class="payment-summary-money">$${(((TotalAfter_shipping + tax) / 100).toFixed(2))}</div>
        </div>

        <button class="place-order-button button-primary">
          Place your order
        </button>
      `
    paymentSummary.innerHTML = content;
}

displaycheckoutList();
updateOrderSummary();

const radioBtns = document.querySelectorAll<HTMLInputElement>(".delivery-option-input")!;
radioBtns.forEach((btn) => {
    btn.addEventListener("change", (event) => {
        const target = event.target as HTMLElement;
        const itemContainer = target.closest('.cart-item-container') as HTMLElement | null;
        const dateEle = itemContainer?.querySelector(".delivery-date")!;
        const selectedOption = Number(btn.value);
        dateEle.textContent = `Delivery date: ${DatesANDFeeArr[selectedOption]?.date}`;

        const productId = itemContainer?.dataset.productId;
        const cartItem = currProductArray.find((item) => item.id === productId);
        if (cartItem) {
            cartItem.deliveryoption = selectedOption;
            saveCart();
        }
        updateOrderSummary();
    })
})




