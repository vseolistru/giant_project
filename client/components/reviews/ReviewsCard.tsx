import { useState } from 'react';
import { Product } from '@/src/types';
import { toast } from '@/hooks/use-toast';
import { useAuthStore } from '@/src/store/authStore';
import { useNavigate } from 'react-router-dom';
import { Heart, Star } from 'lucide-react';
import { useWishlistStore, WishlistItem } from '@/src/store/wishlistStore';

// Моковые обзоры (заменить на реальные данные позже)
const mockReviews = [
	{ author: "Иван", date: "2 дня назад", rating: 4, text: "Отличный велосипед!..." },
  
];
interface ProductCardProps {
  product: Product;
}

export const ReviewsCard = ({ product }: ProductCardProps) => {
	const [reviewText, setReviewText] = useState('');
  	const [reviewRating, setReviewRating] = useState(5);

	const navigate = useNavigate();
	const { addWish, isInWishlist, removeWish } = useWishlistStore();
	const { isAuthenticated } = useAuthStore();
	  // Логика отправки обзора
	const handleSubmitReview = (e: React.FormEvent) => {
		e.preventDefault();
		if (!isAuthenticated) {
		navigate('/login');
		return;
		}

		// Здесь можно отправить обзор на бэкенд
		console.log('Новый обзор:', { text: reviewText, rating: reviewRating, productId: product.id });
		toast({ title: "Спасибо за обзор!", duration: 2000 });
		setReviewText('');
		setReviewRating(5);
	};

	
	// Логика "Добавить в избранное"
  	const toggleWishlist = () => {
		const isLiked = isInWishlist(product.id);
		const wishlistItem: WishlistItem = {
		id: product.id,
		name: product.name,
		price: product.price,
		image: product.image,
		inStock: product.inStock,
		country: product.countryName || product.country,
		slug: product.slug,
		rating: product.rating,
    };

    if (isLiked) {
      removeWish(product.id);
      toast({ title: "Удалено из избранного", duration: 2000 });
    } else {
      addWish(wishlistItem);
      toast({ title: "Добавлено в избранное", duration: 2000 });
    }
  };

	

	return (
		<>
		<div className="w-full bg-white min-h-screen">
		<div className="max-w-4xl mx-auto px-4 py-12">
      {/* Хлебные крошки */}
      <div className="text-sm text-gray-500 mb-6">
        <button onClick={() => navigate('/')} className="hover:underline">Главная</button> /{' '}
        <button onClick={() => navigate('/catalog')} className="hover:underline">Каталог</button> /{' '}
        <span>{product.name}</span>
      </div>

      {/* Заголовок */}
      <h1 className="text-3xl font-bold mb-2 text-gray-700">{product.name}</h1>
      <p className="text-gray-600 mb-6">Обзор товара</p>

      {/* Основной контент */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Изображение */}
        <div className="bg-white p-4 rounded-lg">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-96 object-contain"
          />
        </div>

        {/* Информация */}
        <div className="bg-white p-6 rounded-lg space-y-4">
          {/* Рейтинг товара */}
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={20}
                className={
                  i < (product.rating || 0)
                    ? 'text-yellow-500 fill-yellow-500'
                    : 'text-yellow-500'
                }
              />
            ))}
            <span className="ml-2 text-gray-600">{product.rating?.toFixed(1)}</span>
          </div>

          {/* Цена и наличие */}
          <p className="text-2xl font-bold text-gray-900">{product.price}</p>
          <p className={`font-medium ${product.inStock ? 'text-green-600' : 'text-red-600'}`}>
            {product.inStock ? 'В наличии' : 'Нет в наличии'}
          </p>

          {/* Характеристики */}
          <div className="text-sm text-gray-700 space-y-1">
            <p>Модель: <span className="font-medium">{product.model}</span></p>
            <p>Категория: <span className="font-medium">{product.category}</span></p>
            <p>Материал рамы: <span className="font-medium">{product.material}</span></p>
            <p>Цвет: <span className="font-medium">{product.color}</span></p>
          </div>

          {/* Кнопки */}
          <div className="flex gap-3">
            <button
              onClick={toggleWishlist}
              className="p-2 border border-gray-300 rounded-full hover:bg-gray-100"
            >
              <Heart
                className={`w-5 h-5 ${
                  isInWishlist(product.id) ? 'text-red-500 fill-current' : 'text-gray-500'
                }`}
              />
            </button>

            {isAuthenticated ? (
              <button
                onClick={() => navigate(`/product/${product.slug}`)}
                className="flex-1 py-2 bg-orange-500 hover:bg-orange-600 text-white rounded-md"
              >
                Перейти к товару
              </button>
            ) : (
              <button
                onClick={() => navigate('/login')}
                className="flex-1 py-2 bg-black hover:bg-gray-800 text-white rounded-md"
              >
                Войти
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Форма "Добавить обзор" */}
      {isAuthenticated && (
        <div className="mt-12 bg-white p-6 rounded-lg -mt-28">
          <h2 className="text-xl font-bold mb-4">Добавить обзор</h2>
          <form onSubmit={handleSubmitReview}>
            <div className="mb-4">
              <label className="block text-sm font-medium mb-2">Ваша оценка</label>
              <div className="flex">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setReviewRating(star)}
                    className="text-2xl focus:outline-none"
                  >
                    <Star
                      className={
                        star <= reviewRating
                          ? 'text-yellow-500 fill-yellow-500'
                          : 'text-yellow-500'
                      }
                    />
                  </button>
                ))}
              </div>
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium mb-2">Текст обзора</label>
              <textarea
                value={reviewText}
                onChange={(e) => setReviewText(e.target.value)}
                required
                rows={4}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
                placeholder="Расскажите, что вам понравилось или не понравилось..."
              />
            </div>

            <button
              type="submit"
              className="px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white rounded-md"
            >
              Отправить обзор
            </button>
          </form>
        </div>
      )}

      {/* Список обзоров */}
      <div className="mt-12">
        <h2 className="text-2xl font-bold mb-6">Обзоры покупателей ({mockReviews.length})</h2>

        {/* Здесь будут реальные обзоры */}
        {mockReviews.length > 0 ? (
          <div className="space-y-6 -mt-24">
            {mockReviews.map((review, index) => (
              <div key={index} className="bg-white p-6 rounded-lg border border-gray-200">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="font-bold">Покупатель {index + 1}</h3>
                    <p className="text-sm text-gray-500">2 дня назад</p>
                  </div>
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={16}
                        className={
                          i < 4 ? 'text-yellow-500 fill-yellow-500' : 'text-yellow-500'
                        }
                      />
                    ))}
                  </div>
                </div>
                <p className="text-gray-700">
                  Отличный велосипед! Комфортная посадка, надёжная трансмиссия. Рекомендую для ежедневных поездок.
                </p>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500">Пока нет обзоров. Будьте первым!</p>
        )}
      </div>
			
			</div>
			
		</div>
			</>
	);

};