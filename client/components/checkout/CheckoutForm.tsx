// src/components/checkout/CheckoutForm.tsx
import { useState, useEffect } from 'react';
import { useCartStore } from "@/src/store";
import { useAuthStore } from '@/src/store/authStore';
import { useOrdersStore } from '@/src/store/orderStore';
import { toast } from '@/hooks/use-toast';
import CheckoutNotLogin from './CheckoutNotLogin';
import OrderConfirmedModal from './OrderConfimedModal';
import { DeliveryMethodName, DeliveryPrice } from '@/src/types';
import OrderProduct from './OrderProduct';
import ShipmentsInfo from './ShipmentsInfo';

const deliveryName: DeliveryMethodName = {
  courier: 'Курьерская доставка',
  pickup: 'Самовывоз',
  otherCity: 'Доставка в Регионы'
};
const deliveryPrice: DeliveryPrice = {
  courierPrice: 1500,
  othercityPrice: 6000
};

const CheckoutForm = () => {
  const { isAuthenticated } = useAuthStore();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const totalAmount = useCartStore((state) => state.totalAmount);
  const { items, totalItems } = useCartStore();
  // --- Форма данных ---
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    city: '',
    street: '',
    house: '',
    apartment: '',
    phone: '',
    email: '',
    comment: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  // --- Выбор доставки и оплаты ---
  const [deliveryMethod, setDeliveryMethod] = useState('pickup');
  const [paymentMethod, setPaymentMethod] = useState('store');
  const [totalOrder, setTotalOrder] = useState(totalAmount);
  const [orderPaymentStatus, setOrderPaymentStatus] = useState({});

  
  useEffect(() => {
    const totalInfo = () => { 
        switch (deliveryMethod) {
          case 'courier':
            setTotalOrder(totalAmount + deliveryPrice.courierPrice)
            break;
          case 'otherCity':
            setTotalOrder(totalAmount + deliveryPrice.othercityPrice)
            break;
          default:
            setTotalOrder(totalAmount)
       }      
      }
      totalInfo()
  }, [deliveryMethod])

    useEffect(() => {
    const paymentInfo = () => { 
      switch (paymentMethod) {
        case 'online':
          setOrderPaymentStatus({
            paymentStatus: true, orderDetails: 'Оплата онлайн, на сайте', orderStatus: 'Создан'
          })
            break;
          case 'card':
          setOrderPaymentStatus({
            paymentStatus: false, orderDetails: 'Оплата курьеру картой', orderStatus: 'Создан'
          })
            break;
          case 'cash':
          setOrderPaymentStatus({
            paymentStatus: false, orderDetails: 'Оплата курьеру наличными', orderStatus: 'Создан'
          })
            break;
          default:
          setOrderPaymentStatus({
            paymentStatus: false, orderDetails: 'Оплата в магазине', orderStatus: 'Создан'
          })
       }      
      }
      paymentInfo()
  }, [paymentMethod])
    
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    // Опционально: очищать ошибку при изменении поля
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) {
      toast({
        title: "Ошибка",
        description: "Пожалуйста, исправьте ошибки в форме",
        variant: "destructive",
      });
      return;
    }

    // Получаем корзину
    const { items: cartItems } = useCartStore.getState();
    const orderToSave = {
      customer: { ...formData },

      items: cartItems.map(item => ({
        id: item.id,
        name: item.name,
        price: item.price, 
        priceNum: item.priceNum,
        quantity: item.quantity,
        selectedSize: item.selectedSize,
        selectedColor: item.selectedColor,
        image: item.image, 
      })),

      deliveryMethod,
      paymentMethod: paymentMethod, 
      orderPaymentStatus: orderPaymentStatus, 
      deliveryPrice:totalOrder,
      createdAt: new Date().toISOString(),
    };
    useOrdersStore.getState().addOrder(orderToSave);

    // Очищаем корзину
    // useCartStore.getState().clearCart();

    toast({
      title: "Заказ подтверждён",
      description: `Товары: ${cartItems.map(item => item.name).join(', ')} (Всего: ${totalOrder} ₽)`,
      duration: 3000,
    });

    setIsModalOpen(true);
    console.log('Сохранённый заказ:', orderToSave); // для отладки
  };
  
  const validate = (): boolean => {
  const newErrors: Record<string, string> = {};

  // Обязательные текстовые поля
  if (!formData.firstName.trim()) newErrors.firstName = 'Имя обязательно';
  if (!formData.lastName.trim()) newErrors.lastName = 'Фамилия обязательна';
  if (!formData.city.trim()) newErrors.city = 'Город обязателен';
  if (!formData.street.trim()) newErrors.street = 'Улица обязательна';
  if (!formData.house.trim()) newErrors.house = 'Номер дома обязателен';

  // Телефон — можно сделать простую проверку (например, минимум 10 цифр)
  const phoneDigits = formData.phone.replace(/\D/g, '');
  if (phoneDigits.length < 10) {
    newErrors.phone = 'Неверный формат телефона';
  }

  // Email
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!formData.email.trim()) {
    newErrors.email = 'Email обязателен';
  } else if (!emailRegex.test(formData.email)) {
    newErrors.email = 'Неверный формат email';
  }

  setErrors(newErrors);
  return Object.keys(newErrors).length === 0;
};
  if (!isAuthenticated) { 
    return <CheckoutNotLogin/>
  }
  return (
    <div className="max-w-7xl mx-auto px-4 py-8 text-gray-700">
      <h1 className="text-3xl font-bold mb-8">ОФОРМЛЕНИЕ ЗАКАЗА</h1>

      {/* БЛОК 1: Детали оплаты + Детали доставки — в одном контейнере */}
      <div className="bg-white rounded-lg shadow p-6 mb-8">
        {/* Адаптивная сетка: на десктопе — 2 колонки, на мобильных — 1 */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-12 text-gray-700">

          {/* Левый блок: Детали оплаты */}
          <div>
            <h2 className="text-xl font-bold mb-6">1 ДЕТАЛИ ОПЛАТЫ</h2>
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Имя*
                  </label>
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    required
                    className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 ${
                      errors.firstName ? 'border-red-500' : 'border-gray-300'
                    } focus:ring-orange-500`}
                  />
                  {errors.firstName && <p className="mt-1 text-sm text-red-600">{errors.firstName}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Фамилия*
                  </label>
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    required
                    className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 ${
                      errors.lastName ? 'border-red-500' : 'border-gray-300'
                    } focus:ring-orange-500`}
                  />
                  {errors.firstName && <p className="mt-1 text-sm text-red-600">{errors.lastName}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Город*
                  </label>
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleInputChange}
                    required
                    className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 ${
                      errors.city ? 'border-red-500' : 'border-gray-300'
                    } focus:ring-orange-500`}
                  />
                  {errors.city && <p className="mt-1 text-sm text-red-600">{errors.city}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Улица*
                  </label>
                  <input
                    type="text"
                    name="street"
                    value={formData.street}
                    onChange={handleInputChange}
                    required
                    className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 ${
                      errors.street ? 'border-red-500' : 'border-gray-300'
                    } focus:ring-orange-500`}
                  />
                  {errors.street && <p className="mt-1 text-sm text-red-600">{errors.street}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Дом*
                  </label>
                  <input
                    type="text"
                    name="house"
                    value={formData.house}
                    onChange={handleInputChange}
                    required
                    className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 ${
                      errors.house ? 'border-red-500' : 'border-gray-300'
                    } focus:ring-orange-500`}
                  />
                  {errors.house && <p className="mt-1 text-sm text-red-600">{errors.house}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Кв*
                  </label>
                  <input
                    type="text"
                    name="apartment"
                    value={formData.apartment}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
                  />
                </div>

              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Телефон */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Телефон*
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  required
                  className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 ${
                    errors.phone ? 'border-red-500' : 'border-gray-300'
                  } focus:ring-orange-500`}
                />
                {errors.phone && <p className="mt-1 text-sm text-red-600">{errors.phone}</p>}
              </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    E-mail*
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 ${
                      errors.email ? 'border-red-500' : 'border-gray-300'
                    } focus:ring-orange-500`}
                  />
                  {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email}</p>}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Комментарий к заказу
                </label>
                <textarea
                  name="comment"
                  value={formData.comment}
                  onChange={handleInputChange}
                  rows={4}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
                  placeholder="Например, оставить у двери, позвонить перед приездом..."
                />
              </div>
            </div>
          </div>

          {/* Правый блок: Детали доставки */}

          <div className="lg:w-[320px]">
            <h2 className="text-xl font-bold mb-6">2 ДЕТАЛИ ДОСТАВКИ</h2>

            <div className="mb-6">
              <h3 className="font-medium mb-3">Способ доставки</h3>
              <div className="space-y-3">
                <label className="flex items-center cursor-pointer">
                  <input
                    type="radio"
                    name="deliveryMethod"
                    value="courier"
                    checked={deliveryMethod === 'courier'}
                    onChange={() => setDeliveryMethod('courier')}
                    className="sr-only"
                  />
                  <span
                    className={`w-5 h-5 rounded-full border-2 mr-3 flex items-center justify-center ${
                      deliveryMethod === 'courier'
                        ? 'border-orange-500 bg-orange-500'
                        : 'border-gray-300'
                    }`}
                  >
                    {deliveryMethod === 'courier' && (
                      <span className="w-2 h-2 bg-white rounded-full"></span>
                    )}
                  </span>
                  Курьерская доставка
                </label>

                <label className="flex items-center cursor-pointer">
                  <input
                    type="radio"
                    name="deliveryMethod"
                    value="pickup"
                    checked={deliveryMethod === 'pickup'}
                    onChange={() => setDeliveryMethod('pickup')}
                    className="sr-only"
                  />
                  <span
                    className={`w-5 h-5 rounded-full border-2 mr-3 flex items-center justify-center ${
                      deliveryMethod === 'pickup'
                        ? 'border-orange-500 bg-orange-500'
                        : 'border-gray-300'
                    }`}
                  >
                    {deliveryMethod === 'pickup' && (
                      <span className="w-2 h-2 bg-white rounded-full"></span>
                    )}
                  </span>
                  {deliveryName.pickup }
                </label>

                <label className="flex items-center cursor-pointer">
                  <input
                    type="radio"
                    name="deliveryMethod"
                    value="otherCity"
                    checked={deliveryMethod === 'otherCity'}
                    onChange={() => setDeliveryMethod('otherCity')}
                    className="sr-only"
                  />
                  <span
                    className={`w-5 h-5 rounded-full border-2 mr-3 flex items-center justify-center ${
                      deliveryMethod === 'otherCity'
                        ? 'border-orange-500 bg-orange-500'
                        : 'border-gray-300'
                    }`}
                  >
                    {deliveryMethod === 'otherCity' && (
                      <span className="w-2 h-2 bg-white rounded-full"></span>
                    )}
                  </span>
                  {deliveryName.otherCity }
                </label>
              </div>
            </div>

            <div>
              <h3 className="font-medium mb-3">Способ оплаты</h3>
              <div className="space-y-3">
                <label className="flex items-center cursor-pointer">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="online"
                    checked={paymentMethod === 'online'}
                    onChange={() => setPaymentMethod('online')}
                    className="sr-only"
                  />
                  <span
                    className={`w-5 h-5 rounded-full border-2 mr-3 flex items-center justify-center ${
                      paymentMethod === 'online'
                        ? 'border-orange-500 bg-orange-500'
                        : 'border-gray-300'
                    }`}
                  >
                    {paymentMethod === 'online' && (
                      <span className="w-2 h-2 bg-white rounded-full"></span>
                    )}
                  </span>
                  Оплата онлайн, на сайте
                </label>

                <label className="flex items-center cursor-pointer">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="card"
                    checked={paymentMethod === 'card'}
                    onChange={() => setPaymentMethod('card')}
                    className="sr-only"
                  />
                  <span
                    className={`w-5 h-5 rounded-full border-2 mr-3 flex items-center justify-center ${
                      paymentMethod === 'card'
                        ? 'border-orange-500 bg-orange-500'
                        : 'border-gray-300'
                    }`}
                  >
                    {paymentMethod === 'card' && (
                      <span className="w-2 h-2 bg-white rounded-full"></span>
                    )}
                  </span>
                  Оплата курьеру картой
                </label>

                <label className="flex items-center cursor-pointer">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="cash"
                    checked={paymentMethod === 'cash'}
                    onChange={() => setPaymentMethod('cash')}
                    className="sr-only"
                  />
                  <span
                    className={`w-5 h-5 rounded-full border-2 mr-3 flex items-center justify-center ${
                      paymentMethod === 'cash'
                        ? 'border-orange-500 bg-orange-500'
                        : 'border-gray-300'
                    }`}
                  >
                    {paymentMethod === 'cash' && (
                      <span className="w-2 h-2 bg-white rounded-full"></span>
                    )}
                  </span>
                  Оплата курьеру наличными
                </label>

                <label className="flex items-center cursor-pointer">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="store"
                    checked={paymentMethod === 'store'}
                    onChange={() => setPaymentMethod('store')}
                    className="sr-only"
                  />
                  <span
                    className={`w-5 h-5 rounded-full border-2 mr-3 flex items-center justify-center ${
                      paymentMethod === 'store'
                        ? 'border-orange-500 bg-orange-500'
                        : 'border-gray-300'
                    }`}
                  >
                    {paymentMethod === 'store' && (
                      <span className="w-2 h-2 bg-white rounded-full"></span>
                    )}
                  </span>
                  Оплата в магазине
                </label>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* БЛОК 2: Ваш заказ — три колонки по центру */}
      <div className="bg-white rounded-lg shadow p-6">
        <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr_1fr] gap-8 text-gray-700">

          {/* Левый блок: ВАШ ЗАКАЗ — шире (2fr) */}
          <OrderProduct items={items}/>

          {/* Центральный блок: Детали доставки — уже (1fr, но с ограничением) */}
          <ShipmentsInfo deliveryMethod={deliveryMethod} formData={formData } />         

          {/* Правый блок: Итого + Кнопка — чуть уже (1fr), и добавлен адрес */}
          <div className="flex flex-col justify-between">
            <div>
              {/* Адрес вынесен сюда */}
              <div className="mb-4 text-sm">
                <span className="text-gray-600">Адрес:</span>
                <p className="mt-1">{
                  formData?.city + ' ' + formData?.street + ' ' +formData?.house+' '+formData?.apartment
                  }</p>
              </div>
              {
                deliveryMethod === 'courier' && (
                  <>
                    <div className='flex justify-between'>
                    <span>Доставка:</span>
                        <span>{deliveryPrice.courierPrice} ₽</span>
                    </div>
                  </>
                )}
              {
                deliveryMethod === 'otherCity' && (
                  <>
                    <div className='flex justify-between'>
                    <span>Доставка:</span>
                        <span>{deliveryPrice.othercityPrice} ₽</span>
                    </div>
                  </>
                )}
                {
                deliveryMethod === 'pickup' && (
                  <>
                    <div className='flex justify-between'>
                    <span>Доставка:</span>
                        <span>{0} ₽</span>
                    </div>
                  </>
                )}
              <div className="border-t pt-4 mb-6">
                <div className="flex justify-between text-lg font-bold">
                  <span>Итого {totalItems} товара</span>
                  <span>{totalOrder} ₽</span>
                </div>
              </div>

              <button
                onClick={(e)=>handleSubmit(e)}
                type="submit"
                className="w-full py-3 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-md transition-colors"
              >
                Подтвердить заказ
              </button>
            </div>

            <p className="mt-4 text-xs text-gray-500">
              Ваши личные данные будут использоваться для обработки ваших заказов, упрощения вашей работы с сайтом и для других целей, описанных в нашей{' '}
              <a href="#" className="text-orange-500 hover:underline">
                политике конфиденциальности
              </a>
            </p>
          </div>

        </div>
      </div>
     <OrderConfirmedModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />                
    </div>
  );
};

export default CheckoutForm;