// src/components/auth/ProfileForm.tsx
import { useState, useEffect } from "react";
import { useAuthStore } from "@/src/store/authStore";

interface ProfileData {
  firstName: string;
  lastName: string;
  displayName: string;
  email: string;
  phone: string;
  city: string;
  street: string;
  house: string;
  floor: string;
  apartment: string;
}

const ProfileForm = () => {
  const { userId } = useAuthStore(); // ← можно использовать для загрузки данных с бэкенда

  const [formData, setFormData] = useState<ProfileData>({
    firstName: "",
    lastName: "",
    displayName: "",
    email: "",
    phone: "",
    city: "",
    street: "",
    house: "",
    floor: "",
    apartment: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  // 💡 В реальном проекте здесь мы бы загружали данные пользователя по userId
  useEffect(() => {
    // Пример: загрузка данных с localStorage или API
    const savedProfile = localStorage.getItem(`profile_${userId}`);
    if (savedProfile) {
      setFormData(JSON.parse(savedProfile));
    }
  }, [userId]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // 💡 Здесь можно отправить данные на сервер
    // Для демонстрации — просто сохраняем в localStorage
    setTimeout(() => {
      localStorage.setItem(`profile_${userId}`, JSON.stringify(formData));
      setIsSubmitting(false);
      setSuccessMessage("Данные успешно сохранены!");
      setTimeout(() => setSuccessMessage(""), 3000);
    }, 800);
  };

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">КОНТАКТНЫЕ ДАННЫЕ</h2>

      {successMessage && (
        <div className="mb-4 p-3 bg-green-100 text-green-700 rounded-md text-sm">
          {successMessage}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Имя и Фамилия */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6" />
       <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Контакное лицо
          </label>
          <input
            type="text"
            name="displayName"
            value={formData.firstName}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 text-gray-700"
            placeholder="Иван"
          />
        </div>
        {/* Отображаемое имя */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Отображаемое имя
          </label>
          <input
            type="text"
            name="displayName"
            value={formData.displayName}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 text-gray-700"
            placeholder="Иван Иванов"
          />
        </div>

        {/* E-mail */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            E-mail
          </label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 text-gray-700"
            placeholder="example@email.com"
            required
          />
        </div>

        {/* Телефон */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Телефон
          </label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 text-gray-700"
            placeholder="+7 (XXX) XXX-XX-XX"
          />
        </div>

        {/* Город */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Город
          </label>
          <input
            type="text"
            name="city"
            value={formData.city}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 text-gray-700"
            placeholder="Москва"
          />
        </div>

        {/* Улица */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Улица
          </label>
          <input
            type="text"
            name="street"
            value={formData.street}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 text-gray-700"
            placeholder="Ленинский проспект"
          />
        </div>

        {/* Дом, Этаж, Квартира */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Дом
            </label>
            <input
              type="text"
              name="house"
              value={formData.house}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 text-gray-700"
              placeholder="12"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Этаж
            </label>
            <input
              type="text"
              name="floor"
              value={formData.floor}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 text-gray-700"
              placeholder="5"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Квартира
            </label>
            <input
              type="text"
              name="apartment"
              value={formData.apartment}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 text-gray-700"
              placeholder="45"
            />
          </div>
        </div>

        {/* Кнопка */}
        <div className="pt-4">
          <button
            type="submit"
            disabled={isSubmitting}
            className={`w-full py-2 ${
              isSubmitting
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-orange-500 hover:bg-orange-600"
            } text-white font-semibold rounded-md transition-colors`}
          >
            {isSubmitting ? "Сохранение..." : "Изменить"}
          </button>
        </div>
      </form>

      {/* Кнопка "Наверх" — как на макете */}
      <div className="fixed bottom-6 right-6">
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="bg-black text-white p-3 rounded-full shadow-lg hover:bg-gray-800 transition-colors"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            fill="currentColor"
            viewBox="0 0 16 16"
          >
            <path
              fillRule="evenodd"
              d="M8 15a.5.5 0 00.5-.5V2a.5.5 0 00-1 0v12.5A.5.5 0 008 15z"
            />
            <path
              fillRule="evenodd"
              d="M1.146 4.854a.5.5 0 01.5-.5h12.708a.5.5 0 01.5.5v.292a.5.5 0 01-.5.5H1.646a.5.5 0 01-.5-.5v-.292z"
            />
            <path
              fillRule="evenodd"
              d="M1.146 8.854a.5.5 0 01.5-.5h12.708a.5.5 0 01.5.5v.292a.5.5 0 01-.5.5H1.646a.5.5 0 01-.5-.5v-.292z"
            />
            <path
              fillRule="evenodd"
              d="M1.146 12.854a.5.5 0 01.5-.5h12.708a.5.5 0 01.5.5v.292a.5.5 0 01-.5.5H1.646a.5.5 0 01-.5-.5v-.292z"
            />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default ProfileForm;