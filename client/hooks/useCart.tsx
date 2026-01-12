// src/hooks/useCart.js
export const saveCart = (items) => {
  const cart = {
    items,
    timestamp: Date.now(),
  };
  localStorage.setItem('cart', JSON.stringify(cart));
};

export const loadCart = () => {
  const data = localStorage.getItem('cart');
  if (!data) return [];

  try {
    const { items, timestamp } = JSON.parse(data);

    // Опционально: очистка старой корзины (>30 дней)
    const now = Date.now();
    if (now - timestamp > 30 * 24 * 60 * 60 * 1000) {
      localStorage.removeItem('cart');
      return [];
    }

    return items;
  } catch (e) {
    console.error('Ошибка чтения корзины:', e);
    localStorage.removeItem('cart');
    return [];
  }
};