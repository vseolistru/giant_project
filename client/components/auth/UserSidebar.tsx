// src/components/account/UserSidebar.tsx
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '@/src/store/authStore';
import { Link } from 'react-router-dom';

interface UserSidebarProps {
  activeItem?: 'orders' | 'profile' | 'wishlist';
}

const UserSidebar = ({ activeItem }: UserSidebarProps) => {
  const { logout } = useAuthStore();
  const navigate = useNavigate();

  // Стиль активного пункта
  const activeClass = 'text-orange-500 font-semibold bg-orange-50 border-l-4 border-orange-500';
  const defaultClass = 'text-gray-700 hover:bg-orange-500 hover:text-white hover:border-l-4 hover:border-orange-500 transition-colors';

  return (
    <div className="lg:w-64 bg-white rounded-lg shadow-md p-6">
      <h3 className="text-lg font-bold text-gray-900 mb-6 border-b border-gray-200 pb-2">
        Мой аккаунт
      </h3>
      <nav className="space-y-2">
        <Link
          to="/order_history"
          className={`block py-2 px-3 text-sm font-medium rounded-md ${activeItem === 'orders' ? activeClass : defaultClass}`}
        >
          История заказов
        </Link>
        <Link
          to="/profile"
          className={`block py-2 px-3 text-sm font-medium rounded-md ${activeItem === 'profile' ? activeClass : defaultClass}`}
        >
          Персональные данные
        </Link>
        <Link
          to="/wishlist"
          className={`block py-2 px-3 text-sm font-medium rounded-md ${activeItem === 'wishlist' ? activeClass : defaultClass}`}
        >
          Список желаний
        </Link>
        <button
          onClick={logout}
          className="block w-full text-left py-2 px-3 text-sm font-medium text-gray-700 hover:bg-orange-500 hover:text-white rounded-md transition-colors"
        >
          Выйти
        </button>
      </nav>
    </div>
  );
};

export default UserSidebar;