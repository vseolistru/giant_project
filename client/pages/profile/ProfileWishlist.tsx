import { Helmet } from 'react-helmet-async';
import Header from '@/components/main/Header';
import Footer from '@/components/main/Footer';
import UserSidebar from '@/components/auth/UserSidebar';
import GuestSidebar from '@/components/auth/GuestSidebar';
import { useAuthStore } from '@/src/store/authStore';
import WishlistPage from '@/components/wishlist/WishlistDetails';

const ProfileDetails = () => {
  const { isAuthenticated } = useAuthStore();

  return (
    <>
      <Helmet>
        <title>Giant Bycicles Russia Контактные данные | купить велосипед giant</title>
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
          {/* Используем grid, но выравниваем левый блок по верху */}
          <div className="grid grid-cols-1 lg:grid-cols-[16rem_1fr] gap-8 items-start"> {/* ← Добавили items-start */}
            {/* Левое меню */}
            {isAuthenticated ? <UserSidebar activeItem={null} /> : <GuestSidebar />}

            {/* Правый блок — форма */}
            <div className="flex flex-col items-center justify-center">
              {isAuthenticated ? (
                <WishlistPage />
              ) : (
                null
              )}
			</div>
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
      </div>

      <Footer />
    </>
  );
};

export default ProfileDetails;