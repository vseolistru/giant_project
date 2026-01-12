import { useState } from "react";

const ContactsSection = () => {
  return (
    <section className="py-16 bg-white">
      {/* Заголовок — внутри max-w-7xl */}
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-12 text-center">
          КОНТАКТЫ
        </h2>
      </div>

      {/* Карта — на всю ширину экрана */}
      <div className="w-screen -mx-6 mb-12">
        <div className="w-full h-[400px] overflow-hidden">
          <a
            href="https://yandex.ru/maps/org/giantbicyclerussia/105502805268/?utm_medium=mapframe&utm_source=maps"
            style={{
              color: '#eee',
              fontSize: '12px',
              position: 'absolute',
              top: '0px',
              zIndex: 1,
              pointerEvents: 'none',
            }}
          >
            GiantBicycleRussia
          </a>
          <a
            href="https://yandex.ru/maps/20674/troitsk/category/bicycle_shop/184107325/?utm_medium=mapframe&utm_source=maps"
            style={{
              color: '#eee',
              fontSize: '12px',
              position: 'absolute',
              top: '14px',
              zIndex: 1,
              pointerEvents: 'none',
            }}
          >
            Веломагазин в Троицке
          </a>
          <a
            href="https://yandex.ru/maps/20674/troitsk/category/bicycle_repair/9653087989/?utm_medium=mapframe&utm_source=maps"
            style={{
              color: '#eee',
              fontSize: '12px',
              position: 'absolute',
              top: '28px',
              zIndex: 1,
              pointerEvents: 'none',
            }}
          >
            Ремонт велосипедов в Троицке
          </a>
          <iframe
            src="https://yandex.ru/map-widget/v1/org/giantbicyclerussia/105502805268/?ll=37.298433%2C55.459197&z=13"
            width="100%"
            height="100%"
            style={{
              border: 'none',
              width: '100%',
              height: '100%',
              display: 'block',
            }}
            allowFullScreen
            title="Карта магазина"
          />
        </div>
      </div>

      {/* Контакты — снова внутри max-w-7xl */}
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Телефоны */}
          <div className="flex items-start gap-3">
            <div className="text-orange-500 text-xl">
              <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                <path d="M16.5 12a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0z" />
                <path d="M2 12h20" />
              </svg>
            </div>
            <div>
              <p className="text-sm text-gray-600">+7 (925) 100-00-99</p>
            </div>
          </div>

          {/* Адрес */}
          <div className="flex items-start gap-3">
            <div className="text-orange-500 text-xl">
              <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
                <circle cx="12" cy="9" r="2" />
              </svg>
            </div>
            <div>
              <p className="text-sm text-gray-600">г. Москва, поселение Троицк</p>
            </div>
          </div>

          {/* Email */}
          <div className="flex items-start gap-3">
            <div className="text-orange-500 text-xl">
              <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
              </svg>
            </div>
            <div>
              <p className="text-sm text-gray-600">mybike@my_bike.ru</p>
            </div>
          </div>

          {/* График работы */}
          <div className="flex items-start gap-3">
            <div className="text-orange-500 text-xl">
              <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm0 18c-2.67 0-5.25-.75-7.36-2.07L12 16l7.36 2.07c-2.11 1.32-4.69 2.07-7.36 2.07zm0-3.1c-1.23 0-2.39-.33-3.42-.9l-1.5 1.5A9.98 9.98 0 0012 20c2.4 0 4.55-1.02 6.02-2.64l-1.5-1.5c-1.03.57-2.19.9-3.42.9z" />
              </svg>
            </div>
            <div>
              <p className="text-sm text-gray-600">Без выходных</p>
              <p className="text-sm text-gray-600">10:00–20:00</p>
            </div>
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
    </section>
  );
};

export default ContactsSection;