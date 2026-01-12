import { BikeSpecs } from "./bikeSpecs";

export interface Product {
  // Основные поля для каталога
  id: string;
  name: string;
  slug?: string;
  price: string;                     // "₽ 125 000"
  image?: string;                     // URL изображения
  specs?: string;                     // Краткое описание для каталога: "Carbon Frame, 25km/h"
  
  // Гео и рейтинг
  country?: string;                   // 🇮🇹
  countryName?: string;              // "Италия"
  rating?: number;                   // 4.5
  
  // Статус
  inStock?: boolean;                 // true = "В наличии"
  isDiscount?: boolean;              // Есть ли скидка?
  discountAmount?: number;
  discountPrice?: string;// Размер скидки в процентах (например, 15)
  
  // Мета-поля для фильтрации и SEO
  model: string;                    // "Sentio Hybrid Pro"
  material?: 'Алюминий' | 'Карбон' | 'Сталь';
  color?: string;                    // "#0000FF" или "Синий"
  category?: string;                 // "Горные велосипеды"
  sizes?: string[];
  colors?: string[]

  // (Опционально) Полные характеристики — только если нужны в каталоге
  fullSpecs?: BikeSpecs;
  shortDescription?: string 
  fullDescription?: string
  images?: string[]
};

export interface CartItem extends Product {
  quantity: number;
  selectedSize: string;
  selectedColor: string;
  price: string;
  priceNum: number;
  originalPrice: number | null;
};

// Позже сюда же:
export type UserRole = 'admin' | 'customer';
export interface User {
  id: string;
  role: UserRole;
};

export interface FilterState {
  onlyInStock: boolean;
  isDiscount: boolean;
  categories: string[];
  priceRange: [number, number]; // min, max
  models: string[];
  materials: string[];
  colors: string[];
  sortBy: 'priceAsc' | 'priceDesc' | 'rating';
};

export interface FiltersStore extends FilterState {
  setOnlyInStock: (value: boolean) => void;
  setIsDiscount: (value: boolean) => void;
  setCategories: (categories: string[]) => void;
  setPriceRange: (range: [number, number]) => void;
  setModels: (models: string[]) => void;
  setMaterials: (materials: string[]) => void;
  setColors: (colors: string[]) => void;
  setSortBy: (sortBy: FilterState['sortBy']) => void;
  resetFilters: () => void;
};

export interface DeliveryMethodName {
  courier: string;
  pickup: string;
  otherCity: string;
};
export interface DeliveryPrice {
  courierPrice: number;
  othercityPrice: number;
}