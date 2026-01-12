import { useState, useEffect } from 'react';
import { Product } from '@/src/types';
import { useNavigate } from 'react-router-dom';
import { useFiltersStore } from "@/src/store/filterStore";
import { Star } from 'lucide-react';
import { useMediaQuery } from 'react-responsive';
import { useWishlistStore, WishlistItem } from '@/src/store/wishlistStore';
import { useAuthStore } from '@/src/store/authStore';
import { Heart } from 'lucide-react';
import { toast } from '@/hooks/use-toast';


// Уникальные категории и модели из продуктов
const getUniqueCategories = (products: Product[]) => 
  [...new Set(products.map(p => p.category))];

const getUniqueModels = (products: Product[]) => 
  [...new Set(products.map(p => p.model))];

export const ReviewsDetails = ({ products }: { products: Product[] }) => {
  const { categories, models, setCategories, setModels, resetFilters } = useFiltersStore();
  const navigate = useNavigate();
  const isMobile = useMediaQuery({ maxWidth: 768 });
  const { isAuthenticated } = useAuthStore();
  const { items, addWish, removeWish, isInWishlist } = useWishlistStore();
	
  // Фильтрация
  let filteredProducts = products;
  if (categories.length > 0) {
    filteredProducts = filteredProducts.filter((p) => categories.includes(p.category));
  }
  if (models.length > 0) {
    filteredProducts = filteredProducts.filter((p) => models.includes(p.model));
  }

  // Уникальные опции для фильтров
  const uniqueCategories = getUniqueCategories(products);
	const uniqueModels = getUniqueModels(products);
	
  return (
    <>
      <div className="py-12 mt-24 bg-white">
        <h2 className="text-3xl font-bold text-center mb-8 text-gray-700">ПОСЛЕДНИЕ ОБЗОРЫ</h2>

		{/* Панель фильтров */}
		<div className="max-w-7xl mx-auto px-4 mb-8">
		{isMobile ? (
			// Мобильная версия — селекторы
			<div className="flex flex-col gap-4">
			{/* Категории */}
			<div>
				<label className="block text-sm font-medium text-gray-700 mb-2">Категория:</label>
				<select
				value={categories[0] || ''}
				onChange={(e) => {
					const val = e.target.value;
					setCategories(val ? [val] : []);
				}}
				className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm text-gray-700 bg-white"
				>
				<option value="">Все категории</option>
				{uniqueCategories.map((cat) => (
					<option key={cat} value={cat}>
					{cat}
					</option>
				))}
				</select>
			</div>

			{/* Модели */}
			<div>
				<label className="block text-sm font-medium text-gray-700 mb-2">Модель:</label>
				<select
				value={models[0] || ''}
				onChange={(e) => {
					const val = e.target.value;
					setModels(val ? [val] : []);
				}}
				className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm text-gray-700 bg-white"
				>
				<option value="">Все модели</option>
				{uniqueModels.map((model) => (
					<option key={model} value={model}>
					{model}
					</option>
				))}
				</select>
			</div>

			{/* Сброс */}
			{(categories.length > 0 || models.length > 0) && (
				<button
				onClick={resetFilters}
				className="mt-2 text-sm text-gray-600 hover:text-gray-800 underline"
				>
				Сбросить фильтры
				</button>
			)}
			</div>
		) : (
			// Десктопная версия — чипсы
		<div className="flex flex-col gap-4 items-center">
		{/* Категории */}
		<div className="flex flex-wrap gap-2 justify-center">
			<span className="text-sm font-medium text-gray-700">Категория:</span>
			{uniqueCategories.map((cat) => (
			<button
				key={cat}
				onClick={() => {
				if (categories.includes(cat)) {
					setCategories(categories.filter(c => c !== cat));
				} else {
					setCategories([...categories, cat]);
				}
				}}
				className={`px-3 py-1 rounded-full text-sm ${
				categories.includes(cat)
					? 'bg-orange-500 text-white'
					: 'bg-gray-200 text-gray-700 hover:bg-gray-300'
				}`}
			>
				{cat}
			</button>
			))}
		</div>

		{/* Модели */}
		<div className="flex flex-wrap gap-2 justify-center">
			<span className="text-sm font-medium text-gray-700">Модель:</span>
			{uniqueModels.map((model) => (
			<button
				key={model}
				onClick={() => {
				if (models.includes(model)) {
					setModels(models.filter(m => m !== model));
				} else {
					setModels([...models, model]);
				}
				}}
				className={`px-3 py-1 rounded-full text-sm ${
				models.includes(model)
					? 'bg-orange-500 text-white'
					: 'bg-gray-200 text-gray-700 hover:bg-gray-300'
				}`}
			>
				{model}
			</button>
			))}
		</div>

		{/* Сброс */}
		{(categories.length > 0 || models.length > 0) && (
			<button
			onClick={resetFilters}
			className="mt-2 text-sm text-gray-600 hover:text-gray-800 underline"
			>
			Сбросить фильтры
			</button>
		)}
		</div>
		)}
		</div>

        {/* Сетка обзоров */}
		<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 px-4">
		{filteredProducts.map((review) => (
		<div
			key={review.id}
			onClick={() => navigate(`/review/${review.slug}`)}
			className="cursor-pointer group overflow-hidden rounded-lg shadow-md 
			hover:shadow-xl hover:-translate-y-1 
			transition-all duration-300 ease-out
			min-h-[400px] bg-white"
		>
			{/* Изображение */}
			<div className="relative">
			<img
				src={review.image}
				alt={review.name}
				className="w-full h-56 object-cover transition-transform duration-500 group-hover:scale-105"
			/>
			{/* Флаг и статус */}
			<div className="absolute top-2 left-2 flex items-center gap-2 bg-white/80 backdrop-blur-sm px-2 py-1 rounded-full text-xs font-medium">
				<span className="text-gray-700">{review.country}</span>
				<span
				className={`px-2 py-0.5 rounded-full ${
					review.inStock ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
				}`}
				>
				{review.inStock ? 'В наличии' : 'Распродано'}
				</span>
			</div>
			{/* Сердце (избранное) */}
			<button
			onClick={(e) => {
				e.stopPropagation(); // чтобы не срабатывал onClick карточки

				if (!isAuthenticated) {
				navigate('/login');
				return;
				}

				const isLiked = isInWishlist(review.id);
				const wishlistItem: WishlistItem = {
				id: review.id,
				name: review.name,
				price: review.price,
				image: review.image,
				inStock: review.inStock,
				country: review.countryName || review.country,
				slug: review.slug,
				rating: review.rating,
				// Добавь остальные поля, если они нужны в WishlistItem
				};

				if (isLiked) {
				removeWish(review.id);
				toast({
					title: "Удалено из избранного",
					description: review.name,
					duration: 2000,
				});
				} else {
				addWish(wishlistItem);
				toast({
					title: "Добавлено в избранное",
					description: review.name,
					duration: 2000,
				});
				}
			}}
			className="absolute top-2 right-2 p-1 bg-white rounded-full shadow-md
				hover:bg-red-50 transition-colors"
			aria-label={isAuthenticated ? (isInWishlist(review.id) ? "Удалить из избранного" : "Добавить в избранное") : "Войти, чтобы добавить в избранное"}
			>
			<Heart
				className={`w-5 h-5 ${
				isAuthenticated && isInWishlist(review.id)
					? 'text-red-500 fill-red-500'
					: 'text-gray-700'
				}`}
			/>
			</button>
			</div>

			{/* Контент */}
			<div className="p-4">
			{/* Название и год */}
			<h3 className="text-base font-semibold mb-1 line-clamp-2">{review.name}</h3>
			<p className="text-sm text-gray-500 mb-2">2022</p> {/* Год выпуска */}

			{/* Рейтинг */}
			<div className="flex items-center mb-2">
				{[...Array(5)].map((_, i) => (
				<Star
					key={i}
					size={16}
					className={
					i < (review.rating || 0)
						? 'text-yellow-500 fill-yellow-500'
						: 'text-yellow-500'
					}
				/>
				))}
				{review.rating && (
				<span className="ml-1 text-sm text-gray-600">
					{review.rating.toFixed(1)}
				</span>
				)}
			</div>

			{/* Цена */}
			<div className="mt-auto">
				{review.isDiscount ? (
				<div className="group relative">
					<p className="text-lg font-bold text-gray-900 group-hover:line-through group-hover:text-gray-500 transition-all duration-200">
					{review.price}
					</p>
					<p className="text-lg font-bold text-red-600 absolute top-0 right-0 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
					{
						parseFloat(review.price.replace(/[^\d]/g, '')) -
						parseFloat(review.price.replace(/[^\d]/g, '')) * review.discountAmount
					} ₽
					</p>
				</div>
				) : (
				<p className="text-lg font-bold text-gray-900">{review.price}</p>
				)}
			</div>

			{/* Посмотреть обзоры" */}
			<button
				onClick={(e) => {
				e.stopPropagation();
				if (isAuthenticated) {
					// Открыть форму или показать тост
					toast({ title: "Обзор добавлен", duration: 2000 });
				} else {
					navigate(`/review/${review.slug}`); // ← переход на страницу обзора
				}
				}}
				className={`w-full py-2 rounded-md text-sm font-medium ${
				isAuthenticated
					? 'bg-orange-500 hover:bg-orange-600 text-white'
					: 'bg-black hover:bg-gray-800 text-white'
				}`}
			>
				{isAuthenticated ? 'Добавить обзор' : 'Посмотреть обзор'}
			</button>
			</div>
		</div>
		))}
		</div>

        {/* Кнопка вверх */}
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
      </div>
    </>
  );
};