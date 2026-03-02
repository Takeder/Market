import { username, userAvatar } from "./constants";

export function profileOut() {
    localStorage.clear();
    username.textContent = "";
    if (userAvatar) {
        userAvatar.src = "";
        userAvatar.style.display = "none"; // Прячем при выходе
    }
    window.location.reload();
}

export function setUserProfileCard(user) {
    if (user) {
        // Устанавливаем имя
        username.textContent = `${user.firstName} ${user.lastName}`;

        // Устанавливаем аватарку
        if (user.image && userAvatar) {
            userAvatar.src = user.image;
            userAvatar.style.display = "block"; // Показываем картинку
        }
    }
}
