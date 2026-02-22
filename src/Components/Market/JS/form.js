import { closeCartBtnOrder, orderForm, overLay } from "./constants";
import { removeProductsToCart, cartData } from "./cart";
import { api } from "../../../api";
//форма открыть и закрыть

export function openCartOrder() {
    overLay.classList.add("overLay_visible");
}

export function closeCartOrder() {
    overLay.classList.remove("overLay_visible");
}

export async function handleSubmit(e) {
    e.preventDefault();

    // 1. Собираем данные из инпутов (имя, телефон и т.д.)
    const formData = {};

    const inputs = orderForm.querySelectorAll(".overLay__order__input");
    inputs.forEach((input) => {
        formData[input.name] = input.value;
    });

    // 2. Формируем структуру для DummyJSON
    // Важно: DummyJSON требует userId и массив products {id, quantity}
    const orderBody = {
        userId: 1, // В реальном приложении тут был бы ID авторизованного юзера
        products: cartData.products.map((product) => ({
            id: product.id,
            quantity: product.count,
        })),
        // DummyJSON проигнорирует поля формы, но в реальном API они нужны:
        ...formData,
    };

    try {
        const response = await api.createOrder(orderBody);

        if (!response.ok) throw new Error("Ошибка при оформлении заказа");

        const result = await response.json();
        console.log('Заказ успешно "создан":', result);
        //Отправка данных с помощщью fetch или axsios
        // 3. Если всё ок, чистим интерфейс
        alert(`Спасибо, ${formData.name || "покупатель"}! Заказ оформлен.`);
        orderForm.reset(); // Очистка полей формы
        closeCartOrder();
        removeProductsToCart();
    } catch (error) {
        console.log(error);
    }
}

closeCartBtnOrder.addEventListener("click", closeCartOrder); //слушатель закрыть окно формы при клике на кнопку

orderForm.addEventListener("submit", handleSubmit); //слушатель получения данных из формы
