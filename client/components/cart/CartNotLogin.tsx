// src/components/CartDetails.jsx
import { useCartStore } from "@/src/store/cartStore"; // ← убедитесь, что путь правильный
import { useNavigate, Link } from "react-router-dom";

const CartNotLogin = () => {
  const navigate = useNavigate();
  const { items, removeItem, updateQuantity, clearCart } = useCartStore();

  // Расчёт сумм
  const subtotal = items.reduce((sum, item) => sum + item.priceNum * item.quantity, 0);
  const originalSubtotal = items.reduce(
	(sum, item) => sum + (item.originalPrice || item.priceNum) * item.quantity,
	0
  );
  const discount = originalSubtotal - subtotal;
  const orderNumber = "789563678";

  return (
	<section className="py-12 px-6 max-w-7xl mx-auto">
	  {/* Заголовок */}
	  <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">КОРЗИНА ПУСТА</h2>

	  {/* Вернуться / Очистить */}
	  <div className="flex justify-between items-center mb-8">
		<Link to="/catalog" className="text-orange-500 hover:text-orange-600 font-medium">
		  Вернуться к покупкам
		</Link>
	  </div>

	  {/* Основной контент: товары + виджет */}
	  <div className="flex flex-col lg:flex-row gap-8">
		{/* Список товаров */}
		<div className="flex-1">
		  {items.length === 0 ? (
			<p className="text-gray-500">Ваша корзина пуста</p>
		  ) : (
			<div className="grid grid-cols-1 gap-6">
			</div>
		  )}
		</div>

		{/* Виджет оформления заказа */}
		  <div className="lg:w-80 bg-white p-6 rounded-lg shadow-md">
			<div className="space-y-4">
			  <div className="flex justify-between text-sm text-gray-700">
				<span>Номер заказа</span>
			  </div>
			  <div className="flex justify-between text-sm text-gray-700">
				<span>Сумма заказа (без скидки)</span>
=			  </div>
			  <div className="flex justify-between text-sm text-gray-700">
				<span>Скидка</span>
			  </div>
			  <div className="border-t pt-4 mt-4">
				<div className="flex justify-between text-xl font-bold text-gray-900">
				  <span>Итого</span>
				</div>
			  </div>
					<button
					  onClick={() => {navigate('/login') } }
					  className="w-full py-3 bg-black hover:bg-gray-700 text-white font-semibold rounded-lg transition-colors">
				Войти
			  </button>
			</div>
		  </div>

	  </div>
	</section>
  );
};

export default CartNotLogin;