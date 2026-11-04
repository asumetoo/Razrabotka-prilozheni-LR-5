export const airlineText = (value) => String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");

export const airlineError = (airlineData, status) => {
    if (status === 0) {
        return "Нет связи с сервером авиакомпаний. Проверь запуск ЛР4 и настройку CORS.";
    }
    return airlineData && airlineData.error
        ? airlineData.error
        : `Не удалось получить данные авиакомпаний. Код ответа: ${status}.`;
};
