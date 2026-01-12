// src/pages/Auth.tsx
import { Helmet } from 'react-helmet-async';
import Header from '@/components/main/Header';
import Footer from '@/components/main/Footer';
import Login from '@/components/auth/Login';
import UserSidebar from '@/components/auth/UserSidebar';
import GuestSidebar from '@/components/auth/GuestSidebar';
import { useAuthStore } from '@/src/store/authStore';

const Auth = () => {
  const { isAuthenticated } = useAuthStore(); // ← читаем состояние напрямую

  return (
    <>
      <Helmet>
        <title>Giant Bycicles Russia авторизация | купить велосипед</title>
        <meta name="description" content="GBR велосипеды в москве, купить giant, купить шоссейник, мтб" />
        <meta property="og:title" content="" />
        <meta property="og:description" content="" />
        <meta property="og:type" content="product" />
        <meta property="og:url" content="https://giantbicyclerussia.ru/auth" />
        <link rel="canonical" href="https://giantbicyclerussia.ru/auth" />
      </Helmet>

      <Header />

      <div className="bg-white">
        <div className="max-w-7xl mx-auto px-4 py-8 pb-4 pt-24">
          <div className="grid grid-cols-1 lg:grid-cols-[16rem_1fr] gap-8">
            {/* Левое меню */}
            {isAuthenticated ? <UserSidebar activeItem={null} /> : <GuestSidebar />}

            {/* Форма / приветствие */}
            <div className="flex flex-col items-center justify-center">
              {isAuthenticated ? (
                <>
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">Добро пожаловать!</h2>
                  <p className="text-gray-700 text-center max-w-md">
                    Здесь вы можете управлять своим аккаунтом, просматривать историю заказов и редактировать персональные данные.
                  </p>
                </>
              ) : (
                <Login />
              )}
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default Auth;