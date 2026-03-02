export const productTemplate = document.querySelector("#product"); //шаблон товара
export const conteinerProducts = document.querySelector(".conteinerProducts"); //товары
export const cartContainer = document.querySelector(".cart"); //корзина
export const openCartBtn = document.querySelector("#toggleButton"); //кнопка показа и скрытия корзины
export const cartProductTemplate = document.querySelector("#cart-product"); //шабллон товара добавленный в корзину
export const containerCartProducts = document.querySelector(".cart__products"); //место куда вносятся выбранные продукты в корзине
export const cartFullprice = document.querySelector(
    ".cart__actions__price span"
); //Цена всей корзины
export const cleanCartBtn = document.querySelector(".clean-cart"); //Кнопка очистки корзины
export const openCartBtnOrder = document.querySelector(".cart-order"); //кнопка оформления заказа
export const overLay = document.querySelector("#orderForm"); //модальное окно формы заказа
export const closeCartBtnOrder = overLay.querySelector(".overLay__btnClose"); //кнопка закрытия окна формы заказа
export const orderForm = document.querySelector(".overLay__order"); //форма заказа товаров
export const loginOpenBTN = document.querySelector("#loginBtn"); //кнопка открытия логина
export const loginOverlay = document.querySelector("#loginForm"); //Модальное окно логина
export const closeLoginBtn = loginOverlay.querySelector(".overLay__btnClose"); //кнопка закрытия модального окна логина
export const loginForm = loginOverlay.querySelector(".loginForm"); //форма авторизации (логин)
export const profileBtnOut = document.querySelector("#profileBtnOut"); //Кнопка профиля
export const username = document.querySelector(".username"); //Имя пользователя в заголовке профиля
export const userAvatar = document.querySelector(".user-avatar"); //Аватар пользователя

//сохранение html эллементов в константы для последующей передачи в компоненты страницы
