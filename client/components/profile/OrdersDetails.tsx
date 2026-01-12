// src/components/profile/OrderHistory.tsx
import { useState, useEffect } from 'react';
import { useOrdersStore } from '@/src/store/orderStore';
import { format } from 'date-fns';
import { ru } from 'date-fns/locale';

interface OrderItem {
  id: string;
  name: string;
  price: string; // "89990 ₽"
  quantity: number;
  selectedSize?: string;
  selectedColor?: string;
  image?: string;
}

interface Order {
  id: string;
  createdAt: string;
  formData: {
	firstName: string;
	lastName: string;
	city: string;
	street: string;
	house: string;
	apartment: string;
	phone: string;
	email: string;
	comment: string;
  };
  items: OrderItem[];
  deliveryMethod: 'courier' | 'pickup' | 'otherCity';
  paymentMethod: string;
  paymentStatus: boolean;
  orderStatus: string;
  totalOrder: number;
}

const OrderDetails = () => {
  const { orders } = useOrdersStore();
  const [expandedOrderId, setExpandedOrderId] = useState<string | null>(null);

  if (orders.length === 0) {
	return (
	  <div className="text-center py-12">
		<p className="text-xl text-gray-600">У вас пока нет заказов</p>
	  </div>
	);
  }	
	
  const toggleExpand = (orderId: string) => {
	setExpandedOrderId(expandedOrderId === orderId ? null : orderId);
  };
   const activeOrder = expandedOrderId ? orders.find(o => o.id === expandedOrderId) : null;
	return (
	<>
		<div className="w-full mx-auto px-4 py-8 text-gray-700">
			<h1 className="text-3xl font-bold mb-6">ИСТОРИЯ ЗАКАЗОВ</h1>
		{/* Шапка таблицы */}
			<div className="bg-orange-500 text-white rounded-t-lg p-4 grid grid-cols-4 gap-4 font-medium">
				<div>Дата</div>
				<div>Номер заказа</div>
				<div>Сумма заказа</div>
				<div>Статус</div>
			</div>

		{/* Список заказов */}
			<div className="border border-gray-200 rounded-b-lg">
		{orders.map((order) => (
		<div key={order.id} className="border-b border-gray-200 last:border-b-0">
			{/* Обертка для строки + детализации как grid */}
			<div className="grid grid-cols-4 gap-4">
			{/* Строка заказа — первая строка grid */}
			<div
				className="p-4 cursor-pointer hover:bg-gray-50 col-span-4"
				onClick={() => toggleExpand(order.id)}
			>
				<div className="flex justify-between items-center">
				<div className="flex gap-4">
					<div>{format(new Date(order.createdAt), 'dd.MM.yyyy', { locale: ru })}</div>
					<div>{order.id.split('-')[1]}</div>
					<div>{order.deliveryPrice.toLocaleString()} ₽</div>
				</div>
				<div className="flex items-center">
					<span>{order.orderPaymentStatus.orderStatus}</span>
					<svg
					className={`w-5 h-5 transition-transform ${
						expandedOrderId === order.id ? 'rotate-180' : ''
					}`}
					fill="none"
					stroke="currentColor"
					viewBox="0 0 24 24"
					>
					<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
					</svg>
				</div>
				</div>
			</div>

			{/* Раскрытая детализация — вторая строка grid, занимает все колонки */}
			{expandedOrderId === order.id && (
			<div className="col-span-4 bg-gray-50 p-4 pb-6 space-y-4">
				{/* Товары */}
				<div>
				<h3 className="font-medium mb-2">Товары:</h3>
				<div className="space-y-4">
					{order.items.map((item, index) => (
					<div key={index} className="flex items-start gap-4 md:gap-6">
						{/* Левая колонка: изображение */}
						{item.image && (
						<div className="flex-shrink-0 w-20 h-20">
							<img
							src={item.image}
							alt={item.name}
							className="w-full h-full object-cover rounded"
							/>
						</div>
						)}

						{/* Центральная часть: название и детали — по центру */}
						<div className="flex-1 min-w-0 flex flex-col items-center justify-center text-center">
						<p className="font-medium">{item.name}</p>
						{item.selectedSize && <p className="text-sm text-gray-600">Размер: {item.selectedSize}</p>}
						{item.selectedColor && <p className="text-sm text-gray-600">Цвет: {item.selectedColor}</p>}
						<p className="text-sm">Кол-во: {item.quantity}</p>
						</div>

						{/* Правая колонка: цена */}
						<div className="flex-shrink-0 text-right w-24 md:w-auto">
						<p className="font-semibold whitespace-nowrap">{item.price}</p>
						</div>
					</div>
					))}
				</div>
				</div>
			</div>
			)}
			</div>
		</div>
		))}
			</div>
		</div>
	</>
  );
};

export default OrderDetails;