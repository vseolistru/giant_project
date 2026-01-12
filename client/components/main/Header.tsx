import { useState, useEffect } from "react";
import { Link, useNavigate } from 'react-router-dom';
import {
  Menu, X,
  Search, User, Heart, ShoppingCart
} from "lucide-react";
import { loadCart } from "@/hooks/useCart"; // ← ваш путь к useCart
import { useCartStore } from "@/src/store";
import { useAuthStore } from '@/src/store/authStore';
import { useWishlistStore } from '@/src/store/wishlistStore';
import { useFiltersStore } from '@/src/store/filterStore';


  const menuItems = [
  { label: "Каталог", href: "/catalog", category: null },
  { label: "Горные", category: "Горные" },
  { label: "Гравийные", category: "Гравийные" },
  { label: "Шоссейные", category: "Шоссейные" },
  { label: "Городские", category: "Городские" },
  { label: "Электрические", category: "Электрические" },
  { label: "Двухподвесные", category: "Двухподвесные" },
];

const Header = () => {
  const { setCategories, resetFilters } = useFiltersStore();
  const { items } = useWishlistStore();
  const hasWishes = items.length > 0;
  const { isAuthenticated } = useAuthStore(); // ← читаем состояние напрямую
  const { totalItems } = useCartStore();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [cartItemCount, setCartItemCount] = useState(0); // ← состояние количества
  const navigate = useNavigate();

  // Загружаем корзину при монтировании и обновляем при изменении localStorage
  useEffect(() => {
    const updateCartCount = () => {
      const cart = loadCart();
      const total = cart.reduce((sum, item) => sum + (item.quantity || 0), 0);
      setCartItemCount(total);
    };

    updateCartCount();

    // Подписка на изменения localStorage (если пользователь добавляет товар из другой вкладки)
    window.addEventListener('storage', updateCartCount);
    return () => window.removeEventListener('storage', updateCartCount);
  }, []);

  const handleCategoryClick = (category: string | null) => {
  if (category === null) {
    // Просто переходим в каталог без фильтра
    navigate('/catalog');
    return;
  }

  // Устанавливаем фильтр по одной категории
  setCategories([category]);

  // Опционально: сбросить остальные фильтры (раскомментируй, если нужно)
  // resetFilters();
  // setCategories([category]); // resetFilters() перезапишет категории, поэтому ставим после

  // Переходим в каталог
  navigate('/catalog');
};

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-background border-b border-border">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link to="/" className="text-2xl font-bold text-foreground mr-6 cursor-pointer">
              GBR
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8">
              {menuItems.map((item) => (
                <button
                  key={item.label}
                  onClick={() => handleCategoryClick(item.category)}
                  className="text-nowrap font-medium text-muted-foreground hover:text-foreground transition-colors"
                >
                  {item.label}
                </button>
              ))}
            </nav>

            {/* Right Icons */}
            <div className="flex items-center gap-6">
              <button className="p-2 hover:bg-card rounded-lg transition-colors">
                <Search className="w-5 h-5 text-foreground" />
              </button>

              <button
                onClick={() => {
                  if (isAuthenticated) {
                    navigate('/profile');
                  } else {
                    navigate('/login');
                  }
                }}
                className="p-2 hover:bg-card rounded-lg transition-colors"
              >
                <User
                  className="w-5 h-5"
                  style={{ color: isAuthenticated ? '#f97316' : 'currentColor' }} // оранжевый (#f97316) — цвет Tailwind orange-500
                />
              </button>
              {/* СПИСОК ЖЕЛАНИЙ */}
              <button
                onClick={() => {
                  if (isAuthenticated) {
                      navigate('/wishlist')
                     }
                 } }
                className="p-2 hover:bg-card rounded-lg transition-colors relative">
                <Heart
                  className={`w-5 h-5 ${isAuthenticated && hasWishes ? 'text-red-500 fill-red-500' : 'text-foreground'}`}
                />
                {isAuthenticated && hasWishes && (
                  <span className="absolute -top-1 -right-1 bg-orange-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                    {items.length}
                  </span>
                )}
              </button>

              {/* КОРЗИНА С БЕЙДЖЕМ */}
              <button
                onClick={() => navigate('/cart')}
                className="relative p-2 hover:bg-card rounded-lg transition-colors"
              >
                <ShoppingCart className="w-5 h-5 text-foreground" />
                {isAuthenticated && totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 bg-orange-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                    {totalItems}
                  </span>
                )}
              </button>

              {/* Mobile Menu Button */}
              <button
                className="md:hidden p-2 hover:bg-card rounded-lg transition-colors"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                {isMenuOpen ? (
                  <X className="w-5 h-5 text-foreground" />
                ) : (
                  <Menu className="w-5 h-5 text-foreground" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <nav className="md:hidden mt-4 pt-4 border-t border-border space-y-2">
              {menuItems.map((item) => (
                <button
                  key={item.label}
                  onClick={() => handleCategoryClick(item.category)}
                  className="block w-full text-left py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                >
                  {item.label}
                </button>
              ))}
            </nav>
          )}
        </div>
      </header>
    </>
  );
};

export default Header;