import {
    conteinerProducts,
    cartContainer,
    cartProductTemplate,
    containerCartProducts,
    cartFullprice,
    cleanCartBtn,
    openCartBtnOrder,
} from "./constants";
import { openCartOrder } from "./form";

// DATA
export const cartData = {
    // объект данных корзины
    products: [],
    fullPrice: 0,
};

export function initCart() {
    const isOpenCart = JSON.parse(localStorage.getItem("isOpenCart"));
    if (isOpenCart) toggleCart();
    cartData.products = JSON.parse(localStorage.getItem("cartProducts")) || [];
    // console.log(cartData.products);

    cartData.fullPrice = JSON.parse(localStorage.getItem("cartFullPrice")) || 0;
    cartData.products.forEach((product) => disableBtn(product.btnElement));
    renderCart();
}

export function setCartDataFullprice() {
    cartData.fullPrice = cartData.products
        .reduce(
            (accumulator, current) =>
                accumulator + current.price * current.count,
            0
        )
        .toFixed(2);
    // console.log(cartData.fullPrice);
}

export function addProductToCart(product) {
    //1. добавление товара в массив продуктов корзины (в cartData.products)
    // console.log(product);

    const findedProduct = cartData.products.find(
        (item) => item.id === product.id
    );
    if (findedProduct) return;

    cartData.products.push({ ...product, count: 1 });
    setCartDataFullprice();
    renderCart();
}

export function delProductToCart(product) {
    cartData.products = cartData.products.filter((item) => {
        return item.id !== product.id;
    }); // убрать product из cartData.products с помощью метода filter
    setCartDataFullprice();
    renderCart(); // вызвать функцию renderCart
    enabledBtnProduct(product);
}
export function removeProductsToCart() {
    cartData.products.forEach(enabledBtnProduct);
    cartData.products = [];
    setCartDataFullprice();
    renderCart();
}

// INTERFACE

export function disableBtn(addToCartBtn) {
    // console.log(addToCartBtn);

    addToCartBtn.disabled = true;
    addToCartBtn.textContent = "Добавлен в корзину";
}

function enabledBtnProduct(product) {
    product.btnElement.disabled = false;
    product.btnElement.textContent = "Добавить в корзину";
}

export function toggleCart() {
    //Показать/скрыть корзину
    cartContainer.classList.toggle("cart-visible");
    conteinerProducts.classList.toggle("container-responsive");
    localStorage.setItem(
        "isOpenCart",
        JSON.stringify(cartContainer.classList.contains("cart-visible"))
    );
    console.log("toggle", cartContainer.classList.contains("cart-visible"));
}

export function renderCartProduct(product) {
    //3. рендер продукта в корзину
    const cloneProduct = cartProductTemplate.content
        .cloneNode(true)
        .querySelector(".cart-product");
    const btnDelete = cloneProduct.querySelector(".cart-product__btn-del");
    const btnDecrement = cloneProduct.querySelector(".decrement");
    const btnIncrement = cloneProduct.querySelector(".increment");
    const count = cloneProduct.querySelector(
        ".cart-products__count-container span"
    );
    count.textContent = product.count;
    containerCartProducts.append(cloneProduct);
    cloneProduct.querySelector(".cart-product__title").textContent =
        product.title;
    cloneProduct.querySelector(".cart-product__price span").textContent =
        product.price * product.count;

    btnDelete.addEventListener("click", () => {
        delProductToCart(product);
    });

    btnDecrement.addEventListener("click", () => {
        cartData.products = cartData.products.map((item) => {
            if (item.id === product.id) {
                return { ...item, count: item.count > 1 ? item.count - 1 : 1 };
            } else return item;
        });
        setCartDataFullprice();
        renderCart();
    });

    btnIncrement.addEventListener("click", () => {
        cartData.products = cartData.products.map((item) => {
            if (item.id === product.id) {
                return { ...item, count: item.count + 1 };
            } else return item;
        });
        setCartDataFullprice();
        renderCart();
    });
}

export function renderCart() {
    //2. рендер всей корзины(товары + цена всей корзины) на основе cartData
    containerCartProducts.innerHTML = ""; // очищаем интерфейс корзины
    cartData.products.forEach((item) => renderCartProduct(item)); // вызываем функцию renderCartProduct для каждого элемента массива cartData.products
    cartFullprice.textContent = cartData.fullPrice; // рендерим сумму всей корзины на основе данных cartData.fullPrice
    localStorage.setItem("cartProducts", JSON.stringify(cartData.products));
    localStorage.setItem("cartFullPrice", JSON.stringify(cartData.fullPrice));
}

cleanCartBtn.addEventListener("click", () => {
    //Очистка корзины
    removeProductsToCart();
});

openCartBtnOrder.addEventListener("click", openCartOrder); //слушатель открыть окно формы при клике на кнопку
