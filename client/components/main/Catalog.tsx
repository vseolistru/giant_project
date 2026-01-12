import { useState } from "react";
import { useNavigate } from "react-router-dom";

  const categories = [
    {
      id: "bikes",
      title: "ВЕЛОСИПЕДЫ",
      image: "/static/images/team.jpg",
      bgColor: "bg-orange-500",
      textColor: "text-white",
    },
    {
      id: "mountain",
      title: "Горные",
      image: "/static/images/mountain.jpg",
      bgColor: "bg-black",
      textColor: "text-white",
    },
    {
      id: "gravel",
      title: "Гравийные",
      image: "/static/images/gravel.jpg",
      bgColor: "bg-black",
      textColor: "text-white",
    },
    {
      id: "road",
      title: "Шоссейные",
      image: "/static/images/road.jpg",
      bgColor: "bg-black",
      textColor: "text-white",
    },
    {
      id: "city",
      title: "Городские",
      image: "/static/images/city_bike.jpg",
      bgColor: "bg-black",
      textColor: "text-white",
    },
    {
      id: "electric",
      title: "Электрические",
      image: "/static/images/e_bike.jpg",
      bgColor: "bg-black",
      textColor: "text-white",
    },
    {
      id: "accessories",
      title: "Аксессуары",
      image: "/static/images/frameset.jpg",
      bgColor: "bg-black",
      textColor: "text-white",
    },
  ];

const Catalog = () => {
  const navigate = useNavigate();  

  const handleGoToCatalog = () => {
    navigate('/catalog');
  };
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Заголовок */}
        <h2 className="text-3xl font-bold text-gray-900 mb-8">КАТАЛОГ</h2>

        {/* Основная карточка "ВЕЛОСИПЕДЫ" */}
        <div
          className="mb-4 rounded-xl overflow-hidden relative group cursor-pointer">
          <div
            onClick={handleGoToCatalog}
            className="relative h-64 md:h-80 bg-cover bg-center"
            style={{
              backgroundImage: `url('/static/images/team.jpg')`,
            }}
          >
            <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition-colors" />
            <div className="absolute bottom-6 left-6 right-6 text-white">
              <h3 className="text-2xl md:text-4xl font-bold">ВЕЛОСИПЕДЫ</h3>
            </div>
          </div>
        </div>

        {/* Сетка категорий */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
          {categories.slice(1).map((cat) => (
            <div
              key={cat.id}
              className={`rounded-lg overflow-hidden relative group cursor-pointer ${cat.bgColor} ${cat.textColor}`}
            >
              <div
                className="relative h-48 bg-cover bg-center"
                style={{ backgroundImage: `url(${cat.image})` }}
              >
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition-colors" />
                <div className="absolute bottom-4 left-4 right-4 text-center">
                  <h4 className="text-xl font-bold">{cat.title}</h4>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Блок "Ничего не сможет вас остановить" — как на картинке */}
        <div className="mt-20 flex flex-col lg:flex-row items-start gap-12">
          {/* Левый блок — заголовок */}
          <div className="flex-1">
            <h1 className="text-3xl md:text-5xl font-bold text-gray-900 leading-tight">
              НИЧЕГО НЕ СМОЖЕТ<br />ОСТАНОВИТЬ ВАС
            </h1>
          </div>

          {/* Правый блок — описание */}
          <div className="flex-1 max-w-lg">
            <p className="text-base text-gray-700 leading-relaxed mb-6">
              Наша компания специализируется на продаже товаров для велосипедного спорта — велосипедов, запасных частей, аксессуаров и различного спортивного инвентаря для активного спорта и отдыха.
            </p>
            <button className="text-sm text-orange-500 hover:text-orange-600 font-medium">
              Подробнее
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Catalog;