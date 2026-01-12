import { useState } from "react";

const Delivery = () => {
  return (
    <section className="py-12 w-full">
      {/* Заголовок */}
      <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8">ДОСТАВКА</h1>

      {/* Изображение */}
      <div className="mb-8 rounded-lg overflow-hidden shadow-md">
        <img
          src="/static/images/delivery.jpg" 
          alt="Доставка"
          className="w-full h-48 object-cover"
        />
      </div>

      {/* Основной текст */}
      <p className="text-gray-800 mb-6">
        Для удобства покупателей действует несколько способов доставки товаров
      </p>

      {/* Список способов доставки */}
      <ul className="list-disc list-inside space-y-2 mb-8 text-gray-700">
        <li>Доставка по Москве, в пределах МКАД</li>
        <li>Доставка в другие регионы России Доловыми Линиями</li>
      </ul>

      {/* Информационный блок */}
      <div className="bg-gray-100 p-4 rounded-lg mb-6 text-sm text-gray-600">
        Любой из способов доступен при оформление заказа через сайт или у операторов
      </div>

      {/* Дополнительная информация */}
      <p className="text-gray-700 mb-4">
        Велосипеды доставляются в коробке.
      </p>

      <p className="text-gray-700 mb-6">
        На любые вопросы по правилам и стоимости доставки ответят оператор:{" "}
        <span className="text-orange-500 font-semibold">
          +7 (495) 000-55-89
        </span>
      </p>

      {/* Самовывоз */}
      <p className="text-gray-700 font-medium">
        Для любого заказа возможен самовывоз из магазина
      </p>
    </section>
  );
};

export default Delivery;