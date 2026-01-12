// src/pages/Wishlist.tsx
import { useNavigate } from 'react-router-dom';
import { useWishlistStore } from '@/src/store/wishlistStore';
import { Heart, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';

const WishlistPage = () => {
  const { items, removeWish } = useWishlistStore();
  const navigate = useNavigate();

  const handleRemove = (id: string) => {
    removeWish(id);
  };

  const handleGoToProduct = (slug: string) => {
    navigate(`/product/${slug}`);
  };

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-6">Список желаний</h1>
        <div className="text-center py-12 bg-gray-50 rounded-lg">
          <Heart className="w-12 h-12 text-gray-300 mx-auto mb-4" />
          <p className="text-xl text-gray-600">Ваш список желаний пуст</p>
          <Button
            variant="outline"
            className="mt-4"
            onClick={() => navigate('/')}
          >
            Перейти в каталог
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Список желаний</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {items.map((item) => (
          <div
            key={item.id}
            className="border rounded-xl overflow-hidden bg-white
              cursor-pointer
              transition-all duration-300 ease-out
              hover:shadow-xl hover:-translate-y-1 hover:scale-[1.015]"
            onClick={() => handleGoToProduct(item.slug)}
          >
            <div className="relative">
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-60 object-cover transition-transform duration-500 hover:scale-105"
              />
              {/* Флаг и статус */}
              <div className="absolute top-3 left-3 flex items-center gap-2 bg-white/90 px-2 py-1 rounded-full text-xs font-medium">
                <span className="text-gray-700">{item.country}</span>
                <span
                  className={`px-2 py-0.5 rounded-full ${
                    item.inStock
                      ? 'bg-green-100 text-green-800'
                      : 'bg-red-100 text-red-800'
                  }`}
                >
                  {item.inStock ? 'В наличии' : 'Распродано'}
                </span>
              </div>
              {/* Кнопка удаления */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleRemove(item.id);
                }}
                className="absolute top-3 right-3 p-1.5 bg-white rounded-full shadow-sm
                  hover:bg-red-50 hover:text-red-600 transition-colors"
                aria-label="Удалить из списка желаний"
              >
                <Heart className="w-4 h-4 text-red-500" />
              </button>
            </div>

            <div className="p-4">
              <h3 className="font-semibold text-gray-900 line-clamp-2 text-sm md:text-base">
                {item.name}
              </h3>
              <p className="text-gray-500 text-xs mt-1">2022</p>

              <p className="text-lg font-bold text-gray-900 mt-2">{item.price} ₽</p>

              {/* 🔥 РЕЙТИНГ ЗВЁЗДАМИ — прямо в этом файле */}
              <div className="flex items-center mt-2">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className={
                      i < (item.rating || 0)
                        ? 'text-yellow-500 fill-yellow-500'
                        : 'text-yellow-500'
                    }
                  />
                ))}
                {item.rating && (
                  <span className="ml-1 text-sm text-gray-600">
                    {item.rating.toFixed(1)}
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WishlistPage;