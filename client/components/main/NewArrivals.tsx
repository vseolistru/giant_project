import { Star } from "lucide-react";

  const products = [
    {
      id: 1,
      name: "Sentio Hybrid Pro",
      country: "🇮🇹",
      countryName: "Italy",
      rating: 5,
      price: "₽ 125,000",
      image: "🚴",
      specs: "Carbon Frame, 25km/h",
    },
    {
      id: 2,
      name: "Velocity Elite",
      country: "🇺🇸",
      countryName: "USA",
      rating: 5,
      price: "₽ 145,000",
      image: "🚴",
      specs: "Aluminum, 32km/h",
    },
    {
      id: 3,
      name: "Bolshoi Sport",
      country: "🇷🇺",
      countryName: "Russia",
      rating: 5,
      price: "₽ 95,000",
      image: "🚴",
      specs: "Steel, 28km/h",
    },
  ];

const NewArrivals = () => {

  return (
    <section className="bg-zinc-300 py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-black mb-12">НОВИНКИ</h2>
        <div className="flex flex-col lg:flex-row items-stretch justify-between gap-6">
{products.map((product) => (
  <div
    key={product.id}
    className="flex-1 bg-gray-50 rounded-lg overflow-hidden hover:shadow-lg transition-shadow group relative"
  >
    {/* Изображение */}
    <div className="bg-gray-200 flex items-center justify-center p-8 min-h-80">
      <div className="text-8xl">{product.image}</div>
    </div>

    {/* Основной контент */}
    <div className="p-6 flex flex-col gap-4">
      <h3 className="text-lg font-semibold text-gray-900">{product.name}</h3>
      <p className="text-sm text-gray-600">{product.specs}</p>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-2xl">{product.country}</span>
          <span className="text-xs text-gray-600">{product.countryName}</span>
        </div>
        <div className="flex gap-1">
          {Array.from({ length: product.rating }).map((_, i) => (
            <Star
              key={i}
              className="w-4 h-4 fill-yellow-400 text-yellow-400"
            />
          ))}
        </div>
      </div>
      <p className="text-xl font-bold text-gray-900">{product.price}</p>
    </div>

    {/* Затемнение при наведении */}
    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none rounded-lg" />

    {/* Кнопка "Подробнее" — снизу, на всю ширину */}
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
      </div>
    </section>
  );
};

export default NewArrivals;