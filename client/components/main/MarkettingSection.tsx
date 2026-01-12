import { useState, useRef } from "react";


  const features = [
    {
      icon: "💎",
      title: "Европейское производство",
      description: "Сотни европейских велосипедовв",
    },
    {
      icon: "🔒",
      title: "Длительная гарантия",
      description: "На некоторые рамы предоставляем пожизненную гарантию",
    },
    {
      icon: "⚙️",
      title: "Предпродажная настройка",
      description: "Специалисты настроят ваш велосипед наилучшим образом",
    },
    {
      icon: "🚚",
      title: "Доставка до двери",
      description: "Доставляем товар всеми популярными транспортными компаниями",
    },
  ];

const WinterBikesSection = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef(null);

  const togglePlay = () => {
    const video = videoRef.current;
    if (video) {
      if (isPlaying) {
        video.pause();
      } else {
        video.play().catch(err => {
          console.warn("Воспроизведение видео заблокировано браузером:", err);
        });
      }
      setIsPlaying(!isPlaying);
    }
  };



  const products = [
    {
      id: 1,
      name: "Bianchi ARCADEX GRX600 40 Синий 2022",
      price: "351 890 ₽",
      flag: "🇮🇹",
      status: "Распродано",
      image: "🚴",
    },
    {
      id: 2,
      name: "Trek Verve 1 Disc Low Step Era White HYBD 2022",
      price: "77 300 ₽",
      flag: "🇷🇺",
      status: "Распродано",
      image: "🚴",
    },
    {
      id: 3,
      name: "Trek Dual Sport 1 Quicksilver Hybrid 2022",
      price: "78 000 ₽",
      flag: "🇺🇸",
      status: "Распродано",
      image: "🚴",
    },
  ];

  return (
    <section className="bg-black text-white">
      {/* Баннер с видео */}
      <div className="relative w-full h-[500px] md:h-[600px] overflow-hidden">
        <video
          ref={videoRef}
          className="absolute inset-0 w-full h-full object-cover"
          muted
          loop
          playsInline
          poster="/static/images/media_giant.png" // <-- ДОЛЖНО быть изображение!
        >
          <source src="/static/videos/media_giant.mp4" type="video/mp4" />
          {/* Можно добавить WebM, если есть */}
          <img
            src="/static/images/media_giant.png"
            alt="Зимний велосипедист"
            className="w-full h-full object-cover"
          />
        </video>

        {/* Оверлей */}
        <div className="absolute inset-0 bg-black/50" />

        {/* Кнопка воспроизведения / паузы */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <button
            onClick={togglePlay}
            className="w-20 h-20 bg-orange-500 rounded-full flex items-center justify-center hover:bg-orange-600 transition-colors focus:outline-none"
            aria-label={isPlaying ? "Пауза" : "Воспроизвести"}
          >
            {isPlaying ? (
              // Иконка паузы
              <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z" />
              </svg>
            ) : (
              // Иконка воспроизведения
              <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Преимущества */}
      <div className="bg-gray-800 py-12">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feat, idx) => (
            <div key={idx} className="flex items-start gap-4">
              <span className="text-3xl">{feat.icon}</span>
              <div>
                <h3 className="font-bold text-lg mb-2">{feat.title}</h3>
                <p className="text-sm text-gray-300">{feat.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Лучшие модели для зимней езды */}
      {/* Лучшие модели для зимней езды */}
      <div className="py-16 bg-black">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-12">
            <h2 className="text-3xl md:text-5xl font-bold leading-tight">
              ЛУЧШИЕ МОДЕЛИ<br />ДЛЯ ЗИМНЕЙ ЕЗДЫ
            </h2>
          </div>

          <div className="flex flex-col md:flex-row md:justify-end gap-6">
            {products.map((product) => (
              <div
                key={product.id}
                className="bg-white text-black rounded-lg overflow-hidden shadow-lg relative w-full md:w-[300px] max-w-xs group"
              >
                <div className="relative">
                  <div className="absolute top-4 left-4 text-xl z-10">{product.flag}</div>
                  <div className="absolute top-4 right-4 text-xs text-red-500 font-semibold z-10">
                    {product.status}
                  </div>
                  <div className="bg-gray-200 flex items-center justify-center p-8 min-h-80">
                    <div className="text-8xl">{product.image}</div>
                  </div>
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none rounded-t-lg" />
                </div>

                <div className="p-4">
                  <h3 className="text-base font-medium mb-1">{product.name}</h3>
                  <p className="text-xl font-bold text-gray-900">{product.price}</p>
                </div>

                {/* <button className="absolute bottom-0 left-0 right-0 bg-orange-500 text-white font-semibold py-3 px-6 rounded-b-lg
                  opacity-0 group-hover:opacity-100
                  translate-y-full group-hover:translate-y-0
                  transition-all duration-300
                  z-10">
                  Подробнее
                </button> */}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WinterBikesSection;