import { useState, useEffect } from "react";
import { ChevronDown } from "lucide-react";

  const slides = [
    {
      title: "ВЕЛОСИПЕДЫ GIANT",
      description:
        "Giant XTC  — карбоновая эволюция кросс-кантри! гоночная машина из карбона, разработанная с учётом технологий, проверенных на чемпионатах мира UCI",
      image: "/static/images/preview.jpg",
    },
    {
      title: "ВЕЛОСИПЕДЫ GIANT",
      description:
        "Giant Propel — Аэродинамический шоссейник для скорости и эффективности! Сочетает карбоновые технологии, интегрированную аэродинамику и топовую электронную трансмиссию",
      image: "/static/images/jayco.jpg",
    },
    {
      title: "ВЕЛОСИПЕДЫ GIANT",
      description:
        "Giant Reign — Подвесной байк для агрессивного катания и точного контроля на спусках! Сочетает карбоновую раму, прогрессивную геометрию, 160 мм подвески и топовую электронную трансмиссию.",
      image: "/static/images/rider.jpg",
    },
  ];

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const categories = [
    { label: "Нассосы", subcategory: "Нассосы" },
    { label: "Покрышки", subcategory: "Покрышки" },
    { label: "Камеры", subcategory: "Камеры" },
    { label: "Колеса", subcategory: "Диски" },
    { label: "Шлемы", subcategory: "Шлемы" },
    { label: "Велообувь", subcategory: "Велообувь" },
    { label: "Велокомпьтер", subcategory: "Велокомпьтер" },
    { label: "Педали", subcategory: "Педали" },
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  // Автоматическая смена слайдов
  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 15000); // каждые 5 секунд
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative w-full bg-gradient-to-r from-black via-black to-amber-900 overflow-hidden pt-20">
      {/* Background Image per Slide */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `url(${slides[currentSlide].image})`,
          backgroundSize: "cover",
          backgroundPosition: "right center",
          backgroundRepeat: "no-repeat",
        }}
      />

      {/* Optional: Dark overlay for better text contrast */}
      <div className="absolute inset-0 bg-black/40" />

      <div className="relative z-10 flex flex-col lg:flex-row min-h-screen">
        {/* Left Content */}
        <div className="flex-1 flex flex-col ml-16 justify-center px-6 lg:px-12 py-12">
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
            {slides[currentSlide].title}
          </h1>

          <p className="text-base md:text-lg text-gray-300 mb-12 max-w-md leading-relaxed">
            {slides[currentSlide].description}
          </p>

          <button className="w-fit px-6 py-3 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-lg transition-colors">
            Подробнее
          </button>

          {/* Carousel Dots */}
          <div className="flex gap-3 mt-12">
            {slides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentSlide(idx)}
                className={`w-3 h-3 rounded-full transition-all ${
                  idx === currentSlide
                    ? "bg-orange-500 w-8"
                    : "bg-gray-500 hover:bg-gray-400"
                }`}
                aria-label={`Перейти к слайду ${idx + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Right Content - Dropdown and Images */}
        <div className="flex-1 relative flex flex-col justify-center items-center lg:items-end pr-0 lg:pr-12">
          {/* Dropdown Menu */}
          <div className="absolute top-20 left-6 lg:left-auto lg:right-20 bg-gray-900 rounded-lg shadow-lg overflow-hidden z-20">
            <button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="w-full px-6 py-3 flex items-center justify-between text-white hover:bg-gray-800 transition-colors min-w-60"
            >
              <span className="font-semibold">Аксессуары</span>
              <ChevronDown
                className={`w-5 h-5 transition-transform ${
                  isDropdownOpen ? "rotate-720" : ""
                }`}
              />
            </button>

            {isDropdownOpen && (
              <div className="grid grid-cols-2 gap-4 px-6 py-4 bg-gray-950 border-t border-gray-800">
                {categories.map((cat, idx) => (
                  <div key={idx} className="text-sm">
                    <p className="text-white font-semibold mb-1">{cat.label}</p>
                    <p className="text-gray-400 text-xs">{cat.subcategory}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Product Image (Optional: you can also show a larger version of slide image here) */}
          <div className="mt-12 lg:mt-0 w-full h-80 flex items-start justify-center relative">
            <div className="mt-32 ml-52"> {/* или mt-0, -mt-4, -mt-8 — пробуйте */}
              {/* ваш блок с изображением */}
              <div className="relative w-80 h-80 lg:w-96 lg:h-96">
                <div className="absolute inset-0 bg-gradient-to-br from-orange-500/20 via-transparent to-transparent rounded-full blur-3xl" />
                <img
                  src={slides[currentSlide].image}
                  alt={slides[currentSlide].title}
                  className="w-full h-full object-contain opacity-90"
                />
                </div>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 lg:left-8 top-1/2 transform -translate-y-1/2 z-20 p-3 bg-white/10 hover:bg-white/20 rounded-full transition-colors"
        aria-label="Предыдущий слайд"
      >
        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-4 lg:right-8 top-1/2 transform -translate-y-1/2 z-20 p-3 bg-white/10 hover:bg-white/20 rounded-full transition-colors"
        aria-label="Следующий слайд"
      >
        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>
    </section>
  );
};

export default Hero;