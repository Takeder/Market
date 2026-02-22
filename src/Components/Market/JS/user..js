import { username } from "./constants";

export function profileOut() {
    localStorage.clear();
    window.location.reload();
}

export function setUserProfileCard(user) {
    username.textContent = user.firstName;
}
