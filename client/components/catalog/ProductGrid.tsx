// src/components/ProductGrid.tsx
import { useFiltersStore } from "@/src/store/filterStore";
import { Product } from "@/src/types";
import { useNavigate } from "react-router-dom";
import { Star } from 'lucide-react';

interface ProductGridProps {
  products: Product[];
}

const ProductGrid = ({ products }: ProductGridProps) => {
  const { onlyInStock, isDiscount, categories, priceRange, models, materials, colors, sortBy, } =
    useFiltersStore();

  // Фильтруем товары
  let filteredProducts = products;

  if (onlyInStock) {
    filteredProducts = filteredProducts.filter((p) => p.inStock);
  }
	
	if (isDiscount) {
    filteredProducts = filteredProducts.filter((p) => p.isDiscount);
  }

  if (categories.length > 0) {
    filteredProducts = filteredProducts.filter((p) => categories.includes(p.category));
  }

  if (models.length > 0) {
    filteredProducts = filteredProducts.filter((p) => models.includes(p.model));
  }

  if (materials.length > 0) {
    filteredProducts = filteredProducts.filter((p) => materials.includes(p.material));
  }

  if (colors.length > 0) {
    filteredProducts = filteredProducts.filter((p) => colors.includes(p.color));
  }

  // Фильтр по цене
  filteredProducts = filteredProducts.filter((p) => {
    const priceNum = parseFloat(p.price.replace(/[^\d]/g, ''));
    return priceNum >= priceRange[0] && priceNum <= priceRange[1];
  });

  // Сортировка
  filteredProducts.sort((a, b) => {
    switch (sortBy) {
      case 'priceAsc':
        return (
          parseFloat(a.price.replace(/[^\d]/g, '')) -
          parseFloat(b.price.replace(/[^\d]/g, ''))
        );
      case 'priceDesc':
        return (
          parseFloat(b.price.replace(/[^\d]/g, '')) -
          parseFloat(a.price.replace(/[^\d]/g, ''))
        );
      case 'rating':
        return b.rating - a.rating;
      default:
        return 0;
    }
  });

  const navigate = useNavigate();

	return (
	<>
      <div className="flex-1 p-4">
        {/* Сортировка и переключатели вида */}
        <div className="flex justify-between items-center mb-4">
          <select
            value={sortBy}
            onChange={(e) =>
              useFiltersStore.getState().setSortBy(e.target.value as any)
            }
            className="px-3 py-2 border border-gray-300 rounded-md text-sm text-gray-700 bg-white"
          >
            <option value="newest">Сортировка от последнего</option>
            <option value="priceAsc">Цена: по возрастанию</option>
            <option value="priceDesc">Цена: по убыванию</option>
            <option value="rating">По рейтингу</option>
          </select>
        </div>
        
        {/* Сетка товаров */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              onClick={() => navigate(`/product/${product.slug}`)}
              className="group border border-gray-200 rounded-lg p-4 flex flex-col 
                hover:shadow-xl hover:-translate-y-1 
                transition-all duration-300 ease-out
                min-h-[400px] bg-white"
            >
              <div className="flex items-start justify-between mb-2">
                <span className="text-xs">{product.country}</span>
                <span
                  className={`text-xs font-medium ${
                    product.inStock ? 'text-green-500' : 'text-red-500'
                  }`}
                >
                  {product.inStock ? 'В наличии' : 'Распродано'}
                </span>
              </div>

              {/* Изображение */}
              <div className="overflow-hidden rounded mb-4 flex-shrink-0">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-40 object-contain 
                    transition-transform duration-500 ease-out
                    hover:scale-105"
                />
              </div>

              {/* Название */}
              <h3 className="text-sm font-medium text-gray-900 mb-1 line-clamp-2">
                {product.name}
              </h3>

              {/* Характеристики */}
              <p className="text-sm text-gray-600 mt-1 mb-2 max-h-10 overflow-hidden">
                {product.specs}
              </p>

              {/* Рейтинг */}
              <div className="flex items-center mt-2 mb-2">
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

              {/* Цена */}
              <div className="mt-auto">
                {product.isDiscount ? (
                  <div className="group relative">
                    <p className="text-lg font-bold text-gray-900 group-hover:line-through group-hover:text-gray-500 transition-all duration-200">
                      {product.price}
                    </p>
                    <p className="text-lg font-bold text-red-600 absolute top-0 right-0 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                      {
                        parseFloat(product.price.replace(/[^\d]/g, '')) -
                        parseFloat(product.price.replace(/[^\d]/g, '')) * product.discountAmount
                      } ₽
                    </p>
                  </div>
                ) : (
                  <p className="text-lg font-bold text-gray-900">{product.price}</p>
                )}
              </div>

              {/* Кнопка */}
              <button
                className={`mt-3 w-full py-2 rounded-md text-sm font-medium transition-colors ${
                  product.inStock
                    ? 'bg-orange-500 hover:bg-orange-600 text-white'
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
                disabled={!product.inStock}
              >
                В 1 клик
              </button>
            </div>
          ))}
        </div>

        {/* Пагинация */}
        <div className="flex justify-center mt-8">
          <div className="flex space-x-1 text-gray-700">
            <button className="px-3 py-1 border border-gray-300 rounded">««</button>
            <button className="px-3 py-1 border border-gray-300 rounded">‹</button>
            <button className="px-3 py-1 bg-orange-500 text-white rounded">1</button>
            <button className="px-3 py-1 border border-gray-300 rounded">2</button>
            <button className="px-3 py-1 border border-gray-300 rounded">3</button>
            <button className="px-3 py-1 border border-gray-300 rounded">4</button>
            <button className="px-3 py-1 border border-gray-300 rounded">...</button>
            <button className="px-3 py-1 border border-gray-300 rounded">›</button>
            <button className="px-3 py-1 border border-gray-300 rounded">»»</button>
          </div>
        </div>
      </div>
	</>
  );
};

export default ProductGrid;