import { products } from "../../../MOC/products.js";
import { productTemplate, conteinerProducts } from "./constants.js";
import { addProductToCart, initCart, disableBtn } from "./cart.js";
import { api } from "../../../api.js";

// Рендеринг изображений

function renderImgProduct(pathImg) {
    const imgContainer = document.createElement("div");
    imgContainer.classList.add("image-switch__item");
    imgContainer.innerHTML = `<div class="image-switch__img"><img src="${pathImg}" alt="Макбук" /></div>`;
    return imgContainer;
}

// Функция для вставки данных в нужные места
function setPropertyProduct(parent, selector, prop) {
    parent.querySelector(selector).textContent = prop;
}

// Функция отрисовки каждого продукта
export function renderProduct(product) {
    // console.log(product.images);
    // const arrArray = product.image.split(' ');
    // console.log(arrArray);

    const cloneProduct = productTemplate.content
        .cloneNode(true)
        .querySelector(".product"); //Клонирование текмплейта продукта
    const addToCartBtn = cloneProduct.querySelector(".product__btn");
    conteinerProducts.append(cloneProduct); //Добавление клонированного продукта на страницу
    const sliderContainer = cloneProduct.querySelector(".product__switch"); //Место для вставки изображений
    setPropertyProduct(cloneProduct, ".product__title a", product.title);
    setPropertyProduct(cloneProduct, ".product__rating span", product.rating);
    setPropertyProduct(
        cloneProduct,
        ".product__testimonials span",
        product.reviews.length
    );
    setPropertyProduct(
        cloneProduct,
        ".product__term span",
        product.meta.barcode
    );
    setPropertyProduct(cloneProduct, ".product__available span", product.stock);
    setPropertyProduct(cloneProduct, ".product-price__old span", product.price);
    setPropertyProduct(
        cloneProduct,
        ".product-price__current span",
        product.price
    );

    // const imgContainer = renderImgProduct(product);
    // sliderContainer.append(imgContainer); //Вставка изображений

    product.images.forEach((pathImg) => {
        // console.log(pathImg);

        const imgContainer = renderImgProduct(pathImg);
        sliderContainer.append(imgContainer); //Вставка изображений
    });

    addToCartBtn.addEventListener("click", () => {
        addProductToCart({ ...product, btnElement: addToCartBtn });
        disableBtn(addToCartBtn);
    });
}

// Получение продуктов с сервера и запуск функцции отрисовки каждого продукта на странице
export async function getProducts() {
    const product = await api.getProducts();
    initCart();
    // console.log(product.products);

    product.products.forEach((item) => {
        // console.log(item);

        renderProduct(item);
    });
}

// Контролллер для управления продуктами
