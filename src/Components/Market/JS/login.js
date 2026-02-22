import { loginOverlay } from "./constants";
import { api } from "../../../api";
import { getProducts } from "./product";
import { setUserProfileCard } from "./user.";
export function openLoginWindow() {
    loginOverlay.classList.add("overLay_visible");
}
export function closeLoginWindow() {
    loginOverlay.classList.remove("overLay_visible");
}

export async function handleLoginSubmit(e) {
    e.preventDefault();
    const body = {};
    const form = e.target;
    const inputs = form.querySelectorAll(".formInput");
    inputs.forEach((input) => {
        body[input.name] = input.value;
    });

    const response = await api.login(body);

    if (response.ok) {
        const data = await response.json();
        localStorage.setItem("token", data.accessToken);
        localStorage.setItem("refreshToken", data.refreshToken);
        closeLoginWindow();
        form.reset();
        getProducts();
        setUserProfileCard(data);
    } else {
        alert("Ошибка: неверный логин или пароль");
    }
}

export async function refreshAuthSession() {
    const refreshToken = localStorage.getItem("refreshToken"); // Берем рефреш
    if (!refreshToken) return false;

    try {
        const response = await api.refresh(refreshToken);

        if (response.ok) {
            const data = await response.json();
            localStorage.setItem("token", data.token); // Обновили основной токен
            localStorage.setItem("refreshToken", data.refreshToken); // Обновили рефреш
            return true;
        } else {
            localStorage.removeItem("token");
            localStorage.removeItem("refreshToken");
            return false;
        }
    } catch (error) {
        return false;
    }
}
