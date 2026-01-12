// src/components/modals/OrderConfirmedModal.tsx
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCartStore } from "@/src/store";

interface OrderConfirmedModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const OrderConfirmedModal = ({ isOpen, onClose }: OrderConfirmedModalProps) => {
  const { items } = useCartStore();
  const navigate = useNavigate();

  // Автоматически закрывать через 5 секунд (опционально)
  useEffect(() => {
    if (!isOpen) return;

    const timer = setTimeout(() => {
      onClose();
    //   navigate('/order-success'); // или оставить на текущей странице
    }, 5000);

    return () => clearTimeout(timer);
  }, [isOpen, onClose, navigate]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6 relative">
        {/* Кнопка закрытия */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-400 hover:text-gray-600 transition-colors"
          aria-label="Закрыть"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Заголовок */}
        <h2 className="text-3xl font-bold mb-4">ВАШ ЗАКАЗ ПОДТВЕРЖДЁН</h2>

              {items.map((item) => (
                <div
                  key={`${item.id}-${item.selectedSize}-${item.selectedColor}`}
                  className="flex items-center py-4 border-b border-gray-200 cursor-pointer"
                >
                  {/* Изображение */}                  
                  <img     
                    onClick={() => useNavigate()(`/product/${item.slug}`)}  
                    src={item.image}
                    alt={item.name}
                    className="w-20 h-20 object-contain mr-4 cursor-pointer"
                  />
                  {/* Название + размер + цвет */}
                  <div
                    onClick={() => useNavigate()(`/product/${item.slug}`)}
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
                    <span className="w-8 text-center text-gray-900">{item.quantity}</span>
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
                </div>
              ))}

        {/* Кнопка */}
        <button
          onClick={() => {
            onClose();
            navigate('/order-tracking'); // или /orders
          }}
          className="w-full py-3 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-md transition-colors"
        >
          Отследить заказ
        </button>
      </div>
    </div>
  );
};

export default OrderConfirmedModal;