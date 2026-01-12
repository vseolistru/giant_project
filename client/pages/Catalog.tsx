// src/pages/Catalog.tsx
import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { useMediaQuery } from 'react-responsive'; 
import FilterPanel from '@/components/catalog/FilterPanel';
import ProductGrid from '@/components/catalog/ProductGrid';
import { Product } from '@/src/types/index';
import MountainBikesPage from '@/components/catalog/CatalogHero';
import Header from '@/components/main/Header';
import Footer from '@/components/main/Footer';
import { myProducts as mockProducts } from '@/data/products';

// Пример данных — замени на загрузку через TanStack Query
// src/pages/Catalog.tsx или отдельный файл моков

const Catalog = () => {
  const [products, setProducts] = useState<Product[]>(mockProducts);
  const isMobile = useMediaQuery({ maxWidth: 768 });
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  // Здесь позже будешь использовать TanStack Query
  // const { data: products, isLoading } = useProducts();

	return (
    <>
      <Helmet>
        {/* ... мета-теги без изменений ... */}
      </Helmet>

      <Header />
      <MountainBikesPage path={''} />

      <div className="flex flex-col min-h-screen bg-white">
        <div className="flex flex-1">
          <div className="max-w-7xl w-full mx-auto px-4 py-6 flex"> {/* 👈 основной контейнер */}

            {/* Фильтры */}
            {(!isMobile || isFilterOpen) && (
              <FilterPanel
                isMobile={isMobile}
                isOpen={isFilterOpen}
                onClose={() => setIsFilterOpen(false)}
              />
            )}

            {isMobile && (
            <div className="mb-4">
              <button
                onClick={() => setIsFilterOpen(true)}
                className="px-4 py-2 bg-orange-500 text-white rounded-md font-medium"
              >
                Фильтры
              </button>
            </div>
          )}

            {/* Продукты */}
            <div className={`${isMobile ? 'w-full' : 'flex-1'}`}>
              <ProductGrid products={products} />
            </div>

            {/* Подложка для мобильных */}
            {isMobile && isFilterOpen && (
              <div
                className="fixed inset-0 bg-black bg-opacity-40 z-30"
                onClick={() => setIsFilterOpen(false)}
              />
            )}

          </div>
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
      </div>

      <Footer />
    </>
  );
};

export default Catalog;