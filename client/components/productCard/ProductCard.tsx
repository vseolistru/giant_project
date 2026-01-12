// src/components/ProductCard.tsx
import { Heart } from 'lucide-react';
import { useState } from 'react';
import { Product } from '@/src/types';
import { toast } from '@/hooks/use-toast';
import { useCartStore } from '@/src/store';
import { useWishlistStore, WishlistItem } from '@/src/store/wishlistStore';
import { useAuthStore } from '@/src/store/authStore';
import { Star } from 'lucide-react';
import { useNavigate } from 'react-router-dom';


interface ProductCardProps {
  product: Product;
}

  
const ProductCard = ({ product }: ProductCardProps) => {
  const { addItem } = useCartStore();
  const addToCart = () => {
    const originalPrice = parseFloat(product.price.replace(/\D/g, ''));
    let priceNum = parseFloat(product.price.replace(/\D/g, ''));
    priceNum = product.isDiscount 
      ? priceNum - priceNum * product.discountAmount 
      : priceNum;

    const cartItem = {
      ...product,
      selectedSize,
      selectedColor,
      quantity,
      priceNum,
      originalPrice,
    };

    addItem(cartItem);
    
    toast({
    title: "Товар добавлен в корзину",
    description: `${product.name} (размер: ${selectedSize})`,
    duration: 3000, // 3 секунды
    });
  };
  const { isAuthenticated } = useAuthStore(); // ← читаем состояние напрямую
  const navigate = useNavigate();
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [quantity, setQuantity] = useState(1);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const { items, addWish, removeWish, isInWishlist } = useWishlistStore();
  const isLiked = isInWishlist(product.id);
  const [isExpanded, setIsExpanded] = useState(false);
  // Форматируем скидочную цену
  const getDiscountPrice = () => {
    const priceNum = parseFloat(product.price.replace(/[^\d]/g, ''));
    const discount = product.discountAmount || 0;
    const finalPrice = priceNum - priceNum * discount;
    return `${finalPrice.toLocaleString('ru-RU')} ₽`;
  };

  const toggleWishlist = () => {
    const data: WishlistItem = {
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      inStock: product.inStock,
      country: product.country,
      slug: product.slug,
      rating:product.rating
    }
    if (isLiked) {
    removeWish(product.id);
    } else {
    addWish(data);
    }
  };

  return (
    <div className="bg-white">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Галерея изображений */}
          <div className="space-y-4">
            {/* Основное изображение — фон уже белый из-за p-4 и bg-white */}
            <img
              src={product.images[selectedImageIndex]}
              alt={product.name}
              className="max-w-full max-h-full h-[500px] object-contain rounded-lg shadow-sm bg-white p-4" 
            />

            {/* Миниатюры */}
            <div className="flex space-x-2 overflow-x-auto pb-2">
              {product.images.map((img, idx) => (
                <img
                  key={idx}
                  src={img}
                  alt={`${product.name} ${idx + 1}`}
              onClick={() => setSelectedImageIndex(idx)} // 👈 обработчик клика
              className={`w-20 h-20 object-cover rounded cursor-pointer border-2 transition-colors ${
                selectedImageIndex === idx
                  ? 'border-orange-500' // выделить выбранную миниатюру
                  : 'border-transparent hover:border-orange-500'
              }`}
                />
              ))}
              <button className="w-20 h-20 flex items-center justify-center bg-gray-100 rounded cursor-pointer hover:bg-gray-200">
                <svg className="w-6 h-6 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>

          {/* Информация о товаре */}
          <div>
            <h1 className="text-2xl md:text-3xl font-bold mb-2 text-gray-700">{product.name}</h1>
            <p className="text-sm text-gray-600 mb-1">
              Модель: <span className="font-medium">{product.model}</span>
            </p>
            <p className={`text-sm font-medium mb-4 ${product.inStock ? 'text-green-500' : 'text-red-500'}`}>
              {product.inStock ? 'В наличии' : 'Нет в наличии'}
            </p>

            {/* Цена */}
            <div className="mb-4">
              {product.isDiscount ? (
                <div className="flex flex-col sm:flex-row sm:items-end gap-2">
                  <span className="text-3xl font-bold text-gray-900 line-through">
                    {product.price}
                  </span>
                  <span className="text-3xl font-bold text-red-600">
                    {getDiscountPrice()}
                  </span>
                </div>
              ) : (
                <span className="text-3xl font-bold text-gray-900">{product.price}</span>
              )}
            </div>

            {/* Рейтинг */}  
            <div className="flex items-center mb-4">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={16}
                  className={
                    i < (product.rating || 0)
                      ? 'text-yellow-500 fill-yellow-500'
                      : 'text-yellow-500'
                  }
                />
              ))}
              {product.rating && (
                <span className="ml-1 text-sm text-gray-600">
                  {product.rating.toFixed(1)}
                </span>
              )}
            </div> 
            {/* Описание */}
            <div className="text-gray-700 mb-6 leading-relaxed" dangerouslySetInnerHTML={{__html: product.shortDescription }}/>

            {/* Размер */}
            <div className="mb-4">
              <label className="block text-sm font-medium mb-2">Размер:</label>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`px-4 py-2 border rounded-md text-sm transition-colors ${
                      selectedSize === size
                        ? 'bg-black text-white border-black'
                        : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Цвет */}
            <div className="mb-4">
              <label className="block text-sm font-medium mb-2">Цвет:</label>
              <div className="flex flex-wrap gap-2">
                {product.colors.map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`w-6 h-6 rounded-full border-2 transition-transform ${
                      selectedColor === color
                        ? 'border-black scale-110'
                        : 'border-gray-300 hover:border-gray-500'
                    }`}
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
            </div>

            {/* Количество + кнопка */}
            <div className="flex flex-wrap items-center gap-4 mb-6">
              <div className="flex items-center border border-gray-300 rounded-md">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3 py-1 text-gray-600 hover:bg-gray-100"
                >
                  -
                </button>
                <span className="px-3 py-1 text-gray-900">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-3 py-1 text-gray-600 hover:bg-gray-100"
                >
                  +
                </button>
              </div>

              <button
                onClick={() => {
                  if (!isAuthenticated) {
                    navigate('/login');
                  } else {
                    addToCart();
                  }
                }}
                className={`px-6 py-2 font-semibold rounded-md transition-colors ${
                  !product.inStock
                    ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    : isAuthenticated
                      ? 'bg-orange-500 hover:bg-orange-600 text-white'
                      : 'bg-black hover:bg-gray-700 text-white'
                }`}
                disabled={!product.inStock}
              >
                {!product.inStock
                  ? 'Нет в наличии'
                  : isAuthenticated
                    ? 'В корзину'
                    : 'Войти'}
              </button>

              <button
                onClick={toggleWishlist}
                className="p-2 hover:bg-gray-100 rounded-full"
              >
              <Heart
                className={`w-5 h-5 ${isAuthenticated && isLiked ? 'text-red-500 fill-current' : 'text-gray-400'}`}
              />
              </button>

            </div>

            {/* Полное описание */}
            <div className="mt-8">
              <div className="flex items-center">
                <h2
                  className="text-xl font-bold cursor-pointer text-gray-700 hover:text-orange-600 transition-colors mr-16"
                  onClick={() => setIsExpanded(!isExpanded)}
                >
                  Описание
                </h2>                

                <button
                  onClick={() => setIsExpanded(!isExpanded)}
                  className="text-sm text-orange-500 hover:text-orange-700 font-medium transition-colors"
                >
                  {isExpanded ? '...Свернуть' : 'Развернуть...'}
                </button>
              </div> 
                <div
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${
                    isExpanded ? 'mt-4 opacity-100 max-h-[1000px]' : 'max-h-0 opacity-0 mt-0'
                  }`}
                >
                  <div className="text-gray-700 leading-relaxed"
                  dangerouslySetInnerHTML={{__html: product.fullDescription }}/>              
                  </div>
                </div>  
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;