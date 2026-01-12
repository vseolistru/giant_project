import { useState } from "react";
import { useFiltersStore } from '@/src/store/filterStore';
import { Link, useNavigate } from 'react-router-dom';

  const catalogCategories = [
    'Горные',
    'Гравийные',
    'Шоссейные',
    'Городские',
    'Электрические',
    'Ремонт',
  ];


const Footer = () => {
  const [email, setEmail] = useState("");
  const [isAgreed, setIsAgreed] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { setCategories, resetFilters } = useFiltersStore();
  const navigate = useNavigate();

  const handleCategoryClick = (category: string) => {
    setCategories([category]);
    navigate('/catalog');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email && isAgreed) {
      // Здесь можно отправить email на сервер
      console.log("Подписка:", { email, agreed: isAgreed });
      setIsSubmitted(true);
      setEmail("");
      setIsAgreed(false);
      setTimeout(() => setIsSubmitted(false), 3000);
    }
  };

  return (
    <footer className="bg-black text-white pt-12 pb-8">
      {/* Подписка на новости */}
      <div className="bg-black border-b border-gray-800 pb-12">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-left">
            ПОДПИШИТЕСЬ НА НАШИ НОВОСТИ
          </h2>
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-md">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="E-mail"
              className="relative px-4 py-3 bg-white text-black rounded-lg flex-1 focus:outline-none focus:ring-2 focus:ring-orange-500 h-full"
              required
            />
            <button
              type="submit"
              className={`px-6 py-3 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-lg transition-colors h-[42px] ${
                !isAgreed ? "opacity-70 cursor-not-allowed" : ""
              }`}
              disabled={!isAgreed}
            >
              {isSubmitted ? "Успешно!" : "Подписаться"}
            </button>
          </form>
          <div className="mt-4 flex items-center gap-2 text-sm text-gray-400">
            <input
              type="checkbox"
              id="consent"
              checked={isAgreed}
              onChange={() => setIsAgreed(!isAgreed)}
              className="w-4 h-4 accent-orange-500"
            />
            <label htmlFor="consent">
              Согласен(на) на обработку персональных данных
            </label>
          </div>
        </div>
      </div>

      {/* Основной футер */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Логотип и описание */}
          <div>
            <img
              src="/static/images/giant_logo.jpg" // замените на путь к логотипу
              alt="World Bike"
              className="mb-6"
            />
            <p className="text-gray-400 text-sm leading-relaxed">
              Компания GBR специализируемся на велосипедах Giant в России.
            </p>
          </div>

          {/* Каталог */}
          <div>
            <h3 className="font-bold text-lg mb-6">Каталог</h3>
            <ul className="space-y-3 text-gray-400 text-sm">
                {catalogCategories.map((category) => (
                <li key={category}>
                  <button
                    onClick={() => handleCategoryClick(category)}
                    className="text-left hover:text-white transition-colors w-full text-gray-400"
                  >
                    {category}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Для клиента */}
          <div>
            <h3 className="font-bold text-lg mb-6">Для клиента</h3>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">О нас</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Доставка и оплата</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Блог</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Контакты</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Хранение</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Гарантии</a></li>
            </ul>
          </div>

          {/* Контакты */}
          <div>
            <h3 className="font-bold text-lg mb-6">Контакты</h3>
            <div className="space-y-4 text-gray-400 text-sm">
              <div className="flex items-start gap-3">
                <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.501.95l-1.724.574a2 2 0 01-1.595-.957L3 5z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 7a2 2 0 012 2m0 0a2 2 0 012 2V17a2 2 0 01-2 2H4a2 2 0 01-2-2V9a2 2 0 012-2h8z" />
                </svg>
                <div>
                  <p>+7(965)100-00-99</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.995 1.995 0 01-2.828 0l-4.244-4.244a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <div>
                  <p>г. Москва, поселение Троицк</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14v2H5v-2z" />
                </svg>
                <div>
                  <p>mybike@my_bike.ru</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Нижняя полоса */}
        <div className="border-t border-gray-800 mt-12 pt-6 flex flex-col sm:flex-row justify-between items-center text-xs text-gray-500">
          <div className="text-xt">© 2026 <span className="underline">Giant Bicycle Russia.ru</span></div>
          <div className="mt-2 sm:mt-0">
            <a href="#" className="hover:text-white transition-colors ml-4 first:ml-0">
              Пользовательское соглашение
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;