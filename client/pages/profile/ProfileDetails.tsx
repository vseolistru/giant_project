import { Helmet } from 'react-helmet-async';
import Header from '@/components/main/Header';
import Footer from '@/components/main/Footer';
import UserSidebar from '@/components/auth/UserSidebar';
import GuestSidebar from '@/components/auth/GuestSidebar';
import { useAuthStore } from '@/src/store/authStore';
import ProfileForm from '@/components/profile/ProfileForm';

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
                <ProfileForm />
              ) : (
                null
              )}
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default ProfileDetails;