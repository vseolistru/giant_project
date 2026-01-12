// src/components/FilterPanel.tsx
import { useState } from 'react';
import { useFiltersStore } from '@/src/store/filterStore';

interface FilterPanelProps {
  isOpen?: boolean;      // для мобильной версии
  onClose?: () => void;  // закрыть мобильную панель
  isMobile?: boolean;    // флаг: мобильная версия или нет
}


// Пример данных — замени на реальные из API
const availableCategories = [
    'Горные',
    'Гравийные',
    'Шоссейные',
    'Городские',
	'Электрические',
	'Двухподвесные',
	'Акссесуары'
];

const availableBrands = [
{ name: 'XTC', count: 2 },
{ name: 'Revolt', count: 1 },
{ name: 'Reign', count: 2 },
{ name: 'Talon', count: 3 },
{ name: 'Propel', count: 9 },
];

const availableMaterials = ['Алюминий', 'Карбон', 'Сталь'];
const availableColors = [
'#FFFFFF', '#00CED1', '#8FBC8F', '#D2691E', '#800000', '#0000FF',
'#FFFF00', '#008000', '#FFD700', '#FF7F50', '#CD853F', '#FF0000',
'#00FF00', '#FFA500', '#DCDCDC', '#D8BFD8', '#FFC0CB',
'#C0C0C0', '#808080', '#00008B', '#2F4F4F', '#000080', '#800080',
'#000000', // чёрный
];

const FilterPanel = ({ isOpen = true, onClose, isMobile = false }: FilterPanelProps) => {
	// Добавим классы в зависимости от режима
	const {
	onlyInStock,
	isDiscount,
    categories,
    priceRange,
    models,
    materials,
    colors,
	setOnlyInStock,
	setIsDiscount,
    setCategories,
    setPriceRange,
    setModels,
    setMaterials,
    setColors,
    resetFilters,
	} = useFiltersStore();
	
	const panelClasses = isMobile
		? `fixed inset-y-0 left-0 z-40 w-full max-w-xs bg-white shadow-lg transform transition-transform duration-300 ease-in-out ${
			isOpen ? 'translate-x-0' : '-translate-x-full'
		}`
		: 'w-80 p-4 bg-white border-r border-gray-200 overflow-y-auto sticky top-0 h-[calc(100vh-128px)]';

	
	return (
		<>
    <aside className={panelClasses}>
      {/* Кнопка закрытия для мобильных */}
      {isMobile && (
        <div className="flex justify-between items-center p-4 border-b">
          <h2 className="font-bold">Фильтры</h2>
          <button
            onClick={onClose}
            className="p-1 rounded-full hover:bg-gray-200"
            aria-label="Закрыть фильтры"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      )}

      <div className={isMobile ? 'p-4 overflow-y-auto h-[calc(100vh-120px)]' : ''}>
        {/* Только в наличии */}
        <div className="mb-6">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-slate-800">Только в наличии</span>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                className="sr-only"
                checked={onlyInStock}
                onChange={() => setOnlyInStock(!onlyInStock)}
              />
              <div
                className={`w-11 h-6 rounded-full transition-colors ${
                  onlyInStock ? 'bg-orange-500' : 'bg-gray-300'
                }`}
              >
                <div
                  className={`w-5 h-5 bg-white rounded-full transition-transform ${
                    onlyInStock ? 'translate-x-5' : 'translate-x-0.5'
                  }`}
                ></div>
              </div>
            </label>
          </div>
        </div>

        {/* Только со скидками */}
        <div className="mb-6">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-slate-800">Только со скидками</span>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                className="sr-only"
                checked={isDiscount}
                onChange={() => setIsDiscount(!isDiscount)}
              />
              <div
                className={`w-11 h-6 rounded-full transition-colors ${
                  isDiscount ? 'bg-orange-500' : 'bg-gray-300'
                }`}
              >
                <div
                  className={`w-5 h-5 bg-white rounded-full transition-transform ${
                    isDiscount ? 'translate-x-5' : 'translate-x-0.5'
                  }`}
                ></div>
              </div>
            </label>
          </div>
        </div>

        {/* Категории */}
        <div className="mb-6">
          <h3 className="font-semibold mb-3 flex justify-between items-center text-slate-800">
            Категории товара
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </h3>
          {availableCategories.map((cat) => (
            <div key={cat} className="flex items-center mb-2">
              <input
                type="checkbox"
                id={`cat-${cat}`}
                className="mr-2"
                checked={categories.includes(cat)}
                onChange={(e) =>
                  e.target.checked
                    ? setCategories([...categories, cat])
                    : setCategories(categories.filter((c) => c !== cat))
                }
              />
              <label htmlFor={`cat-${cat}`} className="text-sm text-gray-500">
                {cat}
              </label>
            </div>
          ))}
          <button className="text-xs text-gray-500 mt-2">ПОКАЗАТЬ ЕЩЁ</button>
        </div>

        {/* Цена */}
        <div className="mb-6">
          <h3 className="font-semibold mb-3 flex justify-between items-center text-gray-700">
            Цена
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </h3>
          <input
            type="range"
            min="0"
            max="1437900"
            value={priceRange[1]}
            onChange={(e) =>
              setPriceRange([priceRange[0], parseInt(e.target.value)])
            }
            className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer"
          />
          <div className="flex justify-between mt-2 text-xs text-gray-700">
            <span>0 ₽</span>
            <span>-</span>
            <span>{priceRange[1].toLocaleString()} ₽</span>
          </div>
        </div>

        {/* Модель */}
        <div className="mb-6">
          <h3 className="font-semibold mb-3 flex justify-between items-center text-gray-700">
            Модель
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </h3>
          {availableBrands.map((model) => (
            <div key={model.name} className="flex items-center mb-2">
              <input
                type="checkbox"
                id={`brand-${model.name}`}
                className="mr-2"
                checked={models.includes(model.name)}
                onChange={(e) =>
                  e.target.checked
                    ? setModels([...models, model.name])
                    : setModels(models.filter((b) => b !== model.name))
                }
              />
              <label htmlFor={`brand-${model.name}`} className="text-sm text-gray-700">
                {model.name} <span className="text-gray-700">({model.count})</span>
              </label>
            </div>
          ))}
          <button className="text-xs text-gray-500 mt-2">ПОКАЗАТЬ ЕЩЁ</button>
        </div>

        {/* Материал рамы */}
        <div className="mb-6">
          <h3 className="font-semibold mb-3 flex justify-between items-center text-gray-700">
            Материал рамы
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </h3>
          {availableMaterials.map((mat) => (
            <div key={mat} className="flex items-center mb-2">
              <input
                type="checkbox"
                id={`mat-${mat}`}
                className="mr-2"
                checked={materials.includes(mat)}
                onChange={(e) =>
                  e.target.checked
                    ? setMaterials([...materials, mat])
                    : setMaterials(materials.filter((m) => m !== mat))
                }
              />
              <label htmlFor={`mat-${mat}`} className="text-sm text-gray-700">
                {mat} <span className="text-gray-400">(74)</span>
              </label>
            </div>
          ))}
        </div>

        {/* Цвет */}
        <div className="mb-6">
          <h3 className="font-semibold mb-3 flex justify-between items-center text-gray-700">
            Цвет
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </h3>
          <div className="grid grid-cols-6 sm:grid-cols-8 gap-2">
            {availableColors.map((color) => (
              <div
                key={color}
                className={`w-6 h-6 rounded-full cursor-pointer border-2 ${
                  colors.includes(color)
                    ? 'border-black'
                    : 'border-gray-200'
                }`}
                style={{ backgroundColor: color }}
                onClick={() =>
                  colors.includes(color)
                    ? setColors(colors.filter((c) => c !== color))
                    : setColors([...colors, color])
                }
              />
            ))}
          </div>
        </div>

        {/* Сбросить фильтры */}
        <button
          onClick={resetFilters}
          className="w-full py-2 px-4 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50"
        >
          Сбросить фильтры
        </button>
      </div>
    </aside>
		</>
  );
};

export default FilterPanel;