const CheckoutNotLogin = () => {

  return (
	  <>
		<div className="max-w-7xl mx-auto px-4 py-8 text-gray-700">
		<h1 className="text-3xl font-bold mb-8">ОФОРМЛЕНИЕ ЗАКАЗА</h1>
			<div className="bg-white rounded-lg shadow p-6">
				<div className="grid grid-cols-1 md:grid-cols-[2fr_1fr_1fr] gap-8 text-gray-700">
				    {/* Левый блок: ВАШ ЗАКАЗ — шире (2fr) */}
					<div>
					<h2 className="text-xl font-bold mb-6">3 ВАШ ЗАКАЗ</h2>
						<div className="text-sm space-y-2">
							<div className="py-2 border-b border-gray-200">
								<p>Товар 1</p>
								<p className="text-gray-500">Цена: 200 000 ₽</p>
							</div>
						</div>
					  	</div>
					      {/* Центральный блок: Детали доставки — уже (1fr, но с ограничением) */}
						<div className="max-w-[240px] mx-auto">
							<h3 className="text-orange-500 font-medium mb-2">Доставка</h3>
							<div className="text-sm space-y-2">
								<div className="flex justify-between">
									<span className="text-gray-600">Кому:</span>
									<span>{''}</span>
								</div>
								<div className="flex justify-between">
									<span className="text-gray-600">Телефон:</span>
									<span>{''}</span>
								</div>
								<div className="flex justify-between">
									<span className="text-gray-600">E-mail:</span>
									<span>{''}</span>
								</div>
							</div>
					  </div>
					      <div className="flex flex-col justify-between">
						<div>
							{/* Адрес вынесен сюда */}
							<div className="mb-4 text-sm">
							<span className="text-gray-600">Адрес:</span>
							<p className="mt-1">{''}</p>
							</div>

							<div className="border-t pt-4 mb-6">
							<div className="flex justify-between text-lg font-bold">
								<span>Итого {''} товара</span>
								<span>{''} ₽</span>
							</div>
							</div>

							<button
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
		  
		</div>
	  </>
  );
};

export default CheckoutNotLogin;