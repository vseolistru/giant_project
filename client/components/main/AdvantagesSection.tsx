import { useState } from "react";

  const advantages = [
    {
      id: "delivery",
      title: "КУРЬЕРСКАЯ ДОСТАВКА",
      description: "Собственная доставка, по Москве и Московской области",
      link: "Подробнее",
    },
    {
      id: "exchange",
      title: "ОБМЕН И ВОЗВРАТ",
      description: "Все товары обеспечены фирменной гарантией фирм-производителей",
      link: "Подробнее",
    },
    {
      id: "service",
      title: "ДОП. ОБСЛУЖИВАНИЕ",
      description: "Мы выполняем ремонт велосипеда любой сложности",
      link: "Подробнее",
    },
    {
      id: "payment",
      title: "ОНЛАЙН ОПЛАТА",
      description: "Для удобства вы можете оплатить товар банковской картой через сайт",
      link: "Подробнее",
    },
  ];

const AdvantagesSection = () => {

  return (
    <section className="py-16 bg-black">
      <div className="max-w-7xl mx-auto px-6">
        {/* Заголовок */}
        <h2 className="text-3xl md:text-5xl font-bold leading-tight mb-8 text-left">
          ПРЕИМУЩЕСТВА
        </h2>

        {/* Черный фон на всю ширину страницы */}
        <div className="relative w-full">
          {/* Фон — на всю ширину, но с отступами по бокам для контента */}
          <div className="absolute inset-y-0 left-0 right-0 bg-black z-0"></div>

          {/* Контент — позиционируем поверх фона */}
          <div className="flex flex-col lg:flex-row gap-8 items-start relative z-10">
            {/* Блок 1: Изображение */}
            <div className="lg:w-1/2 mt-12">
              <img
                src="/static/images/advantages_hero.jpg"
                alt="Alula bike"
                className="w-full h-auto rounded-lg shadow-lg"
              />
            </div>

            {/* Блок 2: Оранжевые карточки — на белом фоне */}
            <div className="lg:w-1/2 bg-white p-6 rounded-lg">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {advantages.map((adv) => (
                  <div
                    key={adv.id}
                    className="bg-orange-500 text-white p-6 rounded-lg flex flex-col justify-between hover:bg-orange-600 transition-colors duration-300"
                  >
                    <div>
                      <h3 className="text-xl font-bold mb-4">{adv.title}</h3>
                      <p className="text-sm mb-6 leading-relaxed">{adv.description}</p>
                    </div>
                    <button className="text-sm font-medium underline hover:no-underline">
                      {adv.link}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AdvantagesSection;