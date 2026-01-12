import { useNavigate } from 'react-router-dom';

const OrderProduct = ({ items }) => {

  return (
	  <>
		<div>
			<h2 className="text-xl font-bold mb-6">3 ВАШ ЗАКАЗ</h2>
			<div className="text-sm space-y-2">
			<div className="grid grid-cols-1 gap-6">
			{items.map((item) => (
				<div
				key={`${item.id}-${item.selectedSize}-${item.selectedColor}`}
				className="flex items-center py-4 border-b border-gray-200 cursor-pointer"
				>
				{/* Изображение */}                  
				<img     
					onClick={() => useNavigate()(`/product/${item.slug}`)}  
					src={item.image}
					alt={item.name}
					className="w-20 h-20 object-contain mr-4 cursor-pointer"
				/>
				{/* Название + размер + цвет */}
				<div
					onClick={() => useNavigate()(`/product/${item.slug}`)}
					className="flex-1 min-w-0">
					<h3 className="text-sm md:text-base font-medium text-gray-900 line-clamp-2">
					{item.name}
					</h3>
					<div className="text-xs text-gray-500 mt-1">
					{item.selectedSize && <span>Размер: {item.selectedSize}</span>}
					{item.selectedColor && (
						<>
						<span className="mx-2">•</span>
						<span>
							Цвет:&nbsp;
							<span
							className="inline-block w-3 h-3 rounded-full ml-1 border border-gray-300"
							style={{ backgroundColor: item.selectedColor }}
							/>
						</span>
						</>
					)}
					</div>
				</div>

				{/* Количество */}
				<div className="flex items-center space-x-2 ml-4">
					<span className="w-8 text-center text-gray-900">{item.quantity}</span>
				</div>

				{/* Цена */}
				<div className="ml-6 text-right">
					{item.originalPrice !== null && item.originalPrice > item.priceNum && (
					<div className="text-gray-500 line-through text-sm">
						{item.originalPrice.toLocaleString()} ₽
					</div>
					)}
					<div className="font-bold text-lg text-gray-900">
					{item.priceNum.toLocaleString()} ₽
					</div>
				</div>
				</div>
			))}
			</div>

			</div>
		</div>

	  </>
  );
};

export default OrderProduct;