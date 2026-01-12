// src/components/CartDetails.jsx
import { useState, useEffect } from "react";
import { useCartStore } from "@/src/store/cartStore"; // ← убедитесь, что путь правильный
import { useNavigate, Link } from "react-router-dom";
import { useAuthStore } from '@/src/store/authStore'; 
import CartNotLogin from "./CartNotLogin";


const CartDetails = () => {
  const setTotalAmount = useCartStore((state) => state.setTotalAmount);
  const { isAuthenticated } = useAuthStore();
  const navigate = useNavigate();
  const { items, removeItem, updateQuantity, clearCart } = useCartStore();

  // Расчёт сумм
  const subtotal = items.reduce((sum, item) => sum + item.priceNum * item.quantity, 0);
  const originalSubtotal = items.reduce(
    (sum, item) => sum + (item.originalPrice || item.priceNum) * item.quantity,
    0
  );
  const discount = originalSubtotal - subtotal;
  const orderNumber = "789563678";

  useEffect(() => {
    setTotalAmount(subtotal);
  }, [subtotal, setTotalAmount]);

  if (!isAuthenticated) { 
    return (
      <>
        <CartNotLogin/>
      </>
    );
  }
  console.log(setTotalAmount)
  return (
    <section className="py-12 px-6 max-w-7xl mx-auto">
      {/* Заголовок */}
      <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">КОРЗИНА</h2>

      {/* Вернуться / Очистить */}
      <div className="flex justify-between items-center mb-8">
        <Link to="/catalog" className="text-orange-500 hover:text-orange-600 font-medium">
          Вернуться к покупкам
        </Link>
        <button
          onClick={clearCart} // ← используем метод из стора
          className="text-gray-500 hover:text-gray-700 text-sm"
        >
          Очистить корзину
        </button>
      </div>

      {/* Основной контент: товары + виджет */}
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Список товаров */}
        <div className="flex-1">
          {items.length === 0 ? (
            <p className="text-gray-500">Ваша корзина пуста</p>
          ) : (
              
            <div className="grid grid-cols-1 gap-6">
              {items.map((item) => (
                <div
                  key={`${item.id}-${item.selectedSize}-${item.selectedColor}`}
                  className="flex items-center py-4 border-b border-gray-200 cursor-pointer"
                >
                  {/* Изображение */}                  
                  <img     
                    onClick={() => navigate(`/product/${item.slug}`)}  
                    src={item.image}
                    alt={item.name}
                    className="w-20 h-20 object-contain mr-4 cursor-pointer"
                  />

                  {/* Название + размер + цвет */}
                  <div
                    onClick={() => navigate(`/product/${item.slug}`)}
                    className="flex-1 min-w-0">
                    <h3 className="text-sm md:text-base font-medium text-gray-900 line-clamp-2">
                      {item.name}
                    </h3>
                    <div className="text-xs text-gray-500 mt-1">
                      {item.selectedSize && <span>Размер: {item.selectedSize}</span>}
                      {item.selectedColor && (
                        <>
                          <span className="mx-2">•</span>
                          <span>
                            Цвет:&nbsp;
                            <span
                              className="inline-block w-3 h-3 rounded-full ml-1 border border-gray-300"
                              style={{ backgroundColor: item.selectedColor }}
                            />
                          </span>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Количество */}
                  <div className="flex items-center space-x-2 ml-4">
                    <button
                      onClick={() =>
                        updateQuantity(
                          item.id,
                          item.selectedSize,
                          item.selectedColor,
                          item.quantity - 1
                        )
                      }
                      disabled={item.quantity <= 1}
                      className="w-8 h-8 flex items-center justify-center 
                        bg-gray-100 text-gray-900 rounded transition-colors
                        disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-gray-100
                        hover:bg-gray-200"                      
                    >
                      -
                    </button>
                    <span className="w-8 text-center text-gray-900">{item.quantity}</span>
                    <button
                      onClick={() =>
                        updateQuantity(
                          item.id,
                          item.selectedSize,
                          item.selectedColor,
                          item.quantity + 1
                        )
                      }
                      className="w-8 h-8 flex items-center justify-center bg-gray-100 hover:bg-gray-200 rounded transition-colors text-gray-900"
                    >
                      +
                    </button>
                  </div>

                  {/* Цена */}
                  <div className="ml-6 text-right">
                    {item.originalPrice !== null && item.originalPrice > item.priceNum && (
                      <div className="text-gray-500 line-through text-sm">
                        {item.originalPrice.toLocaleString()} ₽
                      </div>
                    )}
                    <div className="font-bold text-lg text-gray-900">
                      {item.priceNum.toLocaleString()} ₽
                    </div>
                  </div>

                  {/* Удалить */}
                  <button
                    onClick={() =>
                      removeItem(item.id, item.selectedSize, item.selectedColor)
                    }
                    className="ml-4 text-gray-400 hover:text-red-500 transition-colors"
                    aria-label={`Удалить ${item.name}`}
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Виджет оформления заказа */}
        {items.length > 0 && (
          <div className="lg:w-80 bg-white p-6 rounded-lg shadow-md">
            <div className="space-y-4">
              <div className="flex justify-between text-sm text-gray-700">
                <span>Номер заказа</span>
                <span>{orderNumber}</span>
              </div>
              <div className="flex justify-between text-sm text-gray-700">
                <span>Сумма заказа (без скидки)</span>
                <span>{originalSubtotal.toLocaleString()} ₽</span>
              </div>
              <div className="flex justify-between text-sm text-gray-700">
                <span>Скидка</span>
                <span className="text-green-600">-{discount.toLocaleString()} ₽</span>
              </div>
              <div className="border-t pt-4 mt-4">
                <div className="flex justify-between text-xl font-bold text-gray-900">
                  <span>Итого</span>
                  <span>{subtotal.toLocaleString()} ₽</span>
                </div>
              </div>
              <button
                onClick={() => { navigate('/checkout')}}
                className="w-full py-3 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-lg transition-colors">
                Оформить заказ
              </button>
            </div>
          </div>
        )}
      </div>


    </section>
  );
};

export default CartDetails;