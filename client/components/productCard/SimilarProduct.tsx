import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import upButton from "../main/upButton";

  const products = [
    {
		id: 1,
		name: "Giant Propel Advanced SL 0",
		price: "399999 ₽",
		soldOut: true,
		slug: 'giant-propel-advanced-sl-0',
		image: "/static/products/mock_imgs/propel.jpeg",
    },
    {
		id: 2,
		name: "Giant TCR Advanced Pro 1",
		price: "289990 ₽",
		soldOut: true,
		slug: 'giant-tcr-advanced-pro-1',
		image: "/static/products/mock_imgs/tcr.webp",
    },
    {
		id: 3,
		name: "Giant Langma Advanced SL 1",
		price: "349990 ₽",
		soldOut: true,
		slug: 'giant-langma-advanced-sl-1',
		image: "/static/products/mock_imgs/langma.webp",
    },
    {
		id: 4,
		name: "Giant XTC Advanced 29 2",
		price: "179990 ₽",
		soldOut: false,
		slug: 'giant-xtc-advanced-29-2',
		image: "/static/products/mock_imgs/xtc.webp",
    },
    {
		id: 5,
		name: "Giant Talon 2 29",
		price: "89 999 ₽",
		soldOut: false,
		slug: 'giant-talon-2-29',
		image: "/static/products/mock_imgs/talon.webp",
    },
    {
		id: 6,
		name: "Giant Reign Advanced 29 1",
		price: "329990 ₽",
		soldOut: true,
		slug: 'giant-reign-advanced-29-1',
		image: "/static/products/mock_imgs/reign.png",
    },
  ];

const SimilarProducts = () => {
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const scrollContainerRef = useRef(null);



  const scroll = (direction) => {
    if (!scrollContainerRef.current) return;
    const container = scrollContainerRef.current;
    const scrollAmount = direction === 'right' ? 300 : -300;
    container.scrollBy({ left: scrollAmount, behavior: 'smooth' });
  };

  const checkScroll = () => {
    if (!scrollContainerRef.current) return;
    const container = scrollContainerRef.current;
    setCanScrollLeft(container.scrollLeft > 0);
    setCanScrollRight(
      container.scrollLeft < container.scrollWidth - container.clientWidth
    );
  };

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (container) {
      container.addEventListener('scroll', checkScroll);
      // Инициализация состояния
      checkScroll();
      return () => container.removeEventListener('scroll', checkScroll);
    }
  }, []);
	const navigate = useNavigate();

  return (
    <section className="py-12 px-6 max-w-7xl mx-auto ">
      {/* Заголовок */}
      <h2 className="text-2xl md:text-3xl font-bold text-orange-500 mb-8">ПОХОЖИЕ ТОВАРЫ</h2>

      {/* Карусель с навигацией */}
      <div className="relative">
        {/* Кнопка "влево" */}
        {canScrollLeft && (
          <button
            onClick={() => scroll('left')}
            className="absolute left-2 top-1/2 transform -translate-y-1/2 z-10 p-2 bg-black rounded-full shadow-md hover:bg-gray-800 transition-colors"
            aria-label="Предыдущий товар"
          >
            <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
              <path d="M15 19l-7-7 7-7" />
            </svg>
          </button>
        )}

        {/* Контейнер карусели */}
        <div
          ref={scrollContainerRef}
          className="flex space-x-6 overflow-x-auto scrollbar-hide pb-2"
          style={{ scrollSnapType: 'x mandatory' }}
        >
          {products.map((product) => (
            <div
              key={product.id}
              className="flex-shrink-0 w-[280px] bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow group relative"
              style={{ scrollSnapAlign: 'start' }}
            >
              {/* Изображение — на весь фон */}
              <div className="relative h-48 bg-gray-100">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />

                {/* Эффект при наведении */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
						  <button
							  onClick={() => { navigate(`/product/${product.slug}`)}}
							  className="px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-lg transition-colors transform scale-95 group-hover:scale-100">
                    Подробнее
                  </button>
                </div>

                {/* Статус "Распродано" */}
                {product.soldOut && (
                  <div className="absolute top-2 right-2 bg-red-500 text-white text-xs font-semibold px-2 py-1 rounded">
                    Распродано
                  </div>
                )}
              </div>

              {/* Описание */}
              <div className="p-4">
                <h3 className="text-sm md:text-base font-medium text-gray-900 mb-2 line-clamp-2">
                  {product.name}
                </h3>
                <div className="flex items-center gap-2">
                  <span className="text-lg font-bold text-gray-900">{product.price}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Кнопка "вправо" */}
        {canScrollRight && (
          <button
            onClick={() => scroll('right')}
            className="absolute right-2 top-1/2 transform -translate-y-1/2 z-10 p-2 bg-black rounded-full shadow-md hover:bg-gray-800 transition-colors"
            aria-label="Следующий товар"
          >
            <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
              <path d="M9 5l7 7-7 7" />
            </svg>
          </button>
        )}
      </div>

      {/* Кнопка "Вверх" */}
      <div className="mt-12 flex justify-end">
        <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-6 right-6 w-12 h-12 bg-black text-white rounded-full flex items-center justify-center hover:bg-gray-800 transition-colors z-10"
        aria-label="Вернуться к началу страницы"
      >
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
          <polyline points="18 15 12 9 6 15" />
        </svg>
      </button>
      </div>
    </section>
  );
};

export default SimilarProducts;