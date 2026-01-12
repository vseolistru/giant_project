import { useState } from "react";
import { BikeIcon, ComputerIcon, Settings, ToolCase } from "lucide-react";
import { Link } from 'react-router-dom';

  const features = [
    {
      title: "Рама",
      icon: <BikeIcon className="w-5 h-5 text-foreground"/>,
      description: "Легкая и прочная рама из алюминия или карбона — идеальна для гравия и бездорожья.",
    },
    {
      title: "Бортовой компьютер",
		icon: <ComputerIcon className="w-5 h-5 text-foreground" />,
      description: "Точный отслеживание скорости, дистанции и GPS-маршрутов даже вне зоны покрытия.",
    },
    {
      title: "Трансмиссия",
      icon: <Settings className="w-5 h-5 text-foreground" />,
      description: "Надёжная и плавная передача — от 1x до 2x систем, адаптированных под разные типы грунта.",
    },
    {
      title: "Оборудование",
      icon: <ToolCase className="w-5 h-5 text-foreground"/>,
      description: "Широкие шины, дисковые тормоза, усиленные обода — всё для комфорта и контроля на любой поверхности.",
    },
  ];

const GravelBikesSection = () => {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 flex flex-col lg:flex-row items-center gap-12">
        {/* Левая часть — заголовок и характеристики */}
        <div className="flex-1">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-12">ГРАВИЙНЫЕ ВЕЛОСИПЕДЫ</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {features.map((feat, idx) => (
              <div
                key={idx}
                className="bg-gray-800 text-white p-6 rounded-lg flex flex-col gap-4 
                          transition-all duration-300 
                          hover:bg-gray-700 hover:shadow-lg hover:-translate-y-1
                          group cursor-pointer"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-semibold group-hover:text-orange-400 transition-colors">
                    {feat.title}
                  </h3>
                  <div className="transition-transform duration-300 group-hover:scale-110">
                    {feat.icon}
                  </div>
                </div>
                <p className="text-sm text-gray-300 leading-relaxed group-hover:text-gray-200 transition-colors">
                  {feat.description}
                </p>
              </div>
            ))}
          </div>
        </div>
        {/* Правая часть — изображение, текст, кнопка */}
        <div className="flex-1 max-w-lg">
          <img
            src="/static/images/gravel_section.avif"
            alt="Гравийный велосипед на дороге"
            className="w-full h-64 rounded-lg shadow-lg mb-4"
          />

          <p className="text-base text-gray-700 mb-4">
            Гравийный велосипед — это идеальный спутник для тех, кто не хочет ограничиваться асфальтом. 
            С ним вы сможете проехать по просёлкам, лесным тропам и даже легкому бездорожью, сохраняя комфорт и управляемость.
          </p>

          <Link
            to="/catalog"
            className="px-6 py-3 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-lg transition-colors block w-fit"
          >
            Каталог
          </Link>
        </div>
      </div>
    </section>
  );
};

export default GravelBikesSection;