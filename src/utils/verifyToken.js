const verifyToken = (token) => {
  try {
    // Разделяем токен на части
    const [, base64Payload] = token.split('.');

    // Декодируем payload
    const payload = JSON.parse(atob(base64Payload));

    // Получаем текущее время в секундах
    const now = Math.floor(Date.now() / 1000);

    // Проверяем, не истек ли срок действия токена
    return payload.exp >= now;
  } catch {
    return false;
  }
};

export default verifyToken;
