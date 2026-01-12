// src/components/account/GuestSidebar.tsx
import { useNavigate } from 'react-router-dom';

const GuestSidebar = () => {
  const navigate = useNavigate();

  return (
    <div className="lg:w-64 bg-white rounded-lg shadow-md p-6">
      <h3 className="relative text-lg font-bold text-gray-900 mb-6 after:absolute after:left-0 after:right-0 after:bottom-0 after:h-[1px] after:bg-gray-200">
        Мой аккаунт
      </h3>
      <nav className="space-y-2">
        <button
          onClick={() => navigate('/login')}
          className="block w-full text-left py-2 text-sm font-medium text-gray-700 hover:text-gray-900"
        >
          Войти
        </button>
      </nav>
    </div>
  );
};

export default GuestSidebar;