import { getProducts } from "./product";
import { toggleCart } from "./cart";
import {
    openCartBtn,
    loginOpenBTN,
    closeLoginBtn,
    loginForm,
    profileBtnOut,
} from "./constants";
import { api } from "../../../api";
import {
    openLoginWindow,
    closeLoginWindow,
    handleLoginSubmit,
    refreshAuthSession,
} from "./login";
import { profileOut, setUserProfileCard } from "./user.";

function setLoginUserBtn() {}

async function init() {
    try {
        const response = await api.checkToken();
        if (response.ok) {
            const user = await response.json();
            getProducts(); // Сессия ок, грузим товары
            setUserProfileCard(user);
        } else {
            openLoginWindow(); // Сессия мертва, на логин
        }
    } catch (error) {
        console.log(error);
    }
}

openCartBtn.addEventListener("click", toggleCart); //слушатель открыть/закрыть корзину при клике на кнопку
loginForm.addEventListener("submit", handleLoginSubmit); //слушатель на оптправку данных логина
profileBtnOut.addEventListener("click", profileOut); //слушатель на кнопку выйти из прифилля
init();
