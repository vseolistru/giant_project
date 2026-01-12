import { useState } from "react";
import { useNavigate } from 'react-router-dom';

  const reviews = [
    {
      id: 1,
      date: "25.01.2023",
      tag: "#обзор",
      title: "BMC Kaius 01 идеальный гоночный гравийный велосипед",
      image: "/static/images/revolt_review.jpg",
    },
    {
      id: 2,
      date: "24.01.2023",
      tag: "#обзор",
      title: "Первые поездки на новой гоночной ракете Wilier Urta SLR 100mm XC MTB, всего 9,8 кг!",
      image: "/static/images/reign_review.jpg",
    },
    {
      id: 3,
      date: "24.01.2023",
      tag: "#обзор",
      title: "Все новые гоночные велосипеды BMC Fourstroke XC оснащены волшебным подседельным...",
      image: "/static/images/xtc_review.jpg",
    },
    {
      id: 4,
      date: "24.01.2023",
      tag: "#обзор",
      title: "Велосипед Wilier Grantismo S для шоссейных гонок",
      image: "/static/images/eliv_review.jpg",
    },
  ];


const LatestReviewsSection = () => {
    const navigate = useNavigate();

  return (
    <>
      <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Заголовок */}
        <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-12 text-center">
          ПОСЛЕДНИЕ ОБЗОРЫ
        </h2>

        {/* Карточки обзоров */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {reviews.map((review) => (
            <div
              key={review.id}
              className="bg-black text-white rounded-lg overflow-hidden shadow-lg relative group cursor-pointer"
            >
              {/* Изображение */}
              <div className="relative h-48">
                <img
                  src={review.image}
                  alt={review.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                {/* Оверлей при наведении */}
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none rounded-t-lg" />
              </div>

              {/* Текстовая часть */}
              <div className="p-4">
                <div className="text-xs text-gray-400 mb-2">{review.date}</div>
                <div className="text-xs text-orange-500 font-medium mb-4">{review.tag}</div>
                <h3 className="text-sm font-medium mb-4 line-clamp-3">
                  {review.title}
                </h3>
              </div>

              {/* Кнопка "Подробнее" — появляется снизу */}
              <button className="absolute bottom-0 left-0 right-0 bg-orange-500 text-white font-semibold py-3 px-6 rounded-b-lg
                opacity-0 group-hover:opacity-100
                translate-y-full group-hover:translate-y-0
                transition-all duration-300
                z-10">
                Подробнее
              </button>
            </div>
          ))}
        </div>

        {/* Кнопка "Показать все" */}
        <div className="mt-12 text-center">
          <button onClick={()=>navigate('/reviews')} className="text-sm text-gray-500 hover:text-gray-700 font-medium">
            ПОКАЗАТЬ ВСЕ
          </button>
        </div>
      </div>
    </section>
    </>

  );
};

export default LatestReviewsSection;