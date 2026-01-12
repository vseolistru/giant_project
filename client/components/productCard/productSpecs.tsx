import { Product } from "@/src/types";
import { useState } from 'react';

interface ProductSpecsProps {
	product: Product
}

export default function ProductSpecs({ product }: ProductSpecsProps) {
	const [isExpanded, setIsExpanded] = useState(false);

	return (
		<>
			<div className="bg-white">
      		<div className="container py-8"></div>

			{/* ХАРАКТЕРИСТИКА */}
			<div className="text-gray-700 -mt-8">

			<div className="flex items-center">
			<h2
				className="text-xl font-bold cursor-pointer hover:text-orange-600 transition-colors"
				onClick={() => setIsExpanded(!isExpanded)}
			>
				ХАРАКТЕРИСТИКИ
			</h2>
			<button
				onClick={(e) => {
				e.stopPropagation();
				setIsExpanded(!isExpanded);
				}}
				className="text-sm text-orange-500 hover:text-orange-700 font-medium transition-colors ml-16"
			>
				{isExpanded ? '...Свернуть' : 'Развернуть...'}
			</button>
			</div>
			  	<div
					className={`overflow-hidden transition-all duration-300 ease-in-out ${
					isExpanded ? 'mt-4 opacity-100 max-h-[1000px]' : 'max-h-0 opacity-0 mt-0'
					}`}
					>
					<div className="bg-white rounded-lg shadow overflow-hidden">
						<table className="w-full text-sm">
							<tbody>
							{/* Материал рамы */}
							{product.fullSpecs?.frameMaterials && (
							<tr className="border-b border-gray-200 bg-gray-50 hover:bg-gray-100">
								<td className="py-3 px-4 font-medium text-gray-700">Материал рамы</td>
								<td className="py-3 px-4 text-gray-900">{product.fullSpecs.frameMaterials}</td>
							</tr>
							)}
							{/* Размер '*/}
							{product.fullSpecs?.frameSetSize && (
							<tr className="border-b border-gray-200 hover:bg-gray-50">
								<td className="py-3 px-4 font-medium text-gray-700">Размеры рам в дюймах</td>
								<td className="py-3 px-4 text-gray-900">{product.fullSpecs.frameSetSize}</td>
							</tr>
							)}					
							{/* Размер см */}
							{product.fullSpecs?.frameSetSizeSm && (
							<tr className="border-b border-gray-200 hover:bg-gray-50">
								<td className="py-3 px-4 font-medium text-gray-700">Размеры рам в сантиметрах</td>
								<td className="py-3 px-4 text-gray-900">{product.fullSpecs.frameSetSizeSm}</td>
							</tr>
							)}
							{/* Вилка */}
							{product.fullSpecs?.forkName && (
							<tr className="border-b border-gray-200 bg-gray-50 hover:bg-gray-100">
								<td className="py-3 px-4 font-medium text-gray-700">Вилка</td>
								<td className="py-3 px-4 text-gray-900">{product.fullSpecs.forkName}</td>
							</tr>
							)}

							{/* Тип вилки */}
							{product.fullSpecs?.forkType && (
							<tr className="border-b border-gray-200 hover:bg-gray-50">
								<td className="py-3 px-4 font-medium text-gray-700">Тип вилки</td>
								<td className="py-3 px-4 text-gray-900">{product.fullSpecs.forkType}</td>
							</tr>
							)}
							{/* Ход (мм) */}
							{product.fullSpecs?.forkDimension && (
							<tr className="border-b border-gray-200 hover:bg-gray-50">
								<td className="py-3 px-4 font-medium text-gray-700">Размер вилки</td>
								<td className="py-3 px-4 text-gray-900">{product.fullSpecs.forkDimension}</td>
							</tr>
							)}
							{/* Задний амортизатор */}
							{product.fullSpecs?.backAmortization && (
							<tr className="border-b border-gray-200 hover:bg-gray-50">
								<td className="py-3 px-4 font-medium text-gray-700">Задний амортизатор</td>
								<td className="py-3 px-4 text-gray-900">{product.fullSpecs.backAmortization}</td>
							</tr>
							)}
							{/* Передняя звезда */}
							{product.fullSpecs?.gear && (
							<tr className="border-b border-gray-200 bg-gray-50 hover:bg-gray-100">
								<td className="py-3 px-4 font-medium text-gray-700">Передняя звезда</td>
								<td className="py-3 px-4 text-gray-900">{product.fullSpecs.gear}</td>
							</tr>
							)}		
							{/* Передний переключатель */}
							{product.fullSpecs?.frontDropper && (
							<tr className="border-b border-gray-200 bg-gray-50 hover:bg-gray-100">
								<td className="py-3 px-4 font-medium text-gray-700">Передний переключатель</td>
								<td className="py-3 px-4 text-gray-900">{product.fullSpecs.frontDropper}</td>
							</tr>
							)}
							{/* Задний переключатель */}
							{product.fullSpecs?.backDropper && (
							<tr className="border-b border-gray-200 bg-gray-50 hover:bg-gray-100">
								<td className="py-3 px-4 font-medium text-gray-700">Задний переключатель</td>
								<td className="py-3 px-4 text-gray-900">{product.fullSpecs.backDropper}</td>
							</tr>
							)}
							{/* Кассета */}
							{product.fullSpecs?.cassette && (
							<tr className="border-b border-gray-200 hover:bg-gray-50">
								<td className="py-3 px-4 font-medium text-gray-700">Кассета</td>
								<td className="py-3 px-4 text-gray-900">{product.fullSpecs.cassette}</td>
							</tr>
							)}
							{/* Количество скоростей */}
							{product.fullSpecs?.speedCapacity && (
							<tr className="border-b border-gray-200 hover:bg-gray-50">
								<td className="py-3 px-4 font-medium text-gray-700">Количество скоростей</td>
								<td className="py-3 px-4 text-gray-900">{product.fullSpecs.speedCapacity}</td>
							</tr>
							)}								
							{/* Цепь */}
							{product.fullSpecs?.chain && (
							<tr className="border-b border-gray-200 hover:bg-gray-50">
								<td className="py-3 px-4 font-medium text-gray-700">Цепь</td>
								<td className="py-3 px-4 text-gray-900">{product.fullSpecs.chain}</td>
							</tr>
							)}
							{/* Шатуны */}
							{product.fullSpecs?.cranks && (
							<tr className="border-b border-gray-200 hover:bg-gray-50">
								<td className="py-3 px-4 font-medium text-gray-700">Шатуны</td>
								<td className="py-3 px-4 text-gray-900">{product.fullSpecs.cranks}</td>
							</tr>
							)}		
							{/* Группсет */}
							{product.fullSpecs?.groupsetName && (
							<tr className="border-b border-gray-200 bg-gray-50 hover:bg-gray-100">
								<td className="py-3 px-4 font-medium text-gray-700">Количество скоростей</td>
								<td className="py-3 px-4 text-gray-900">{product.fullSpecs.groupsetName}</td>
							</tr>
							)}
							{/* Каретка */}
							{product.fullSpecs?.cartridge && (
							<tr className="border-b border-gray-200 hover:bg-gray-50">
								<td className="py-3 px-4 font-medium text-gray-700">Каретка</td>
								<td className="py-3 px-4 text-gray-900">{product.fullSpecs.cartridge}</td>
							</tr>								
							)}	
							{/* Педали */}
							{product.fullSpecs?.rotators && (
							<tr className="border-b border-gray-200 hover:bg-gray-50">
								<td className="py-3 px-4 font-medium text-gray-700">Педали</td>
								<td className="py-3 px-4 text-gray-900">{product.fullSpecs.rotators}</td>
							</tr>								
							)}		
							{/* Диаметр колеса */}
							{product.fullSpecs?.wheelSize && (
							<tr className="border-b border-gray-200 hover:bg-gray-50">
								<td className="py-3 px-4 font-medium text-gray-700">Диаметр колеса</td>
								<td className="py-3 px-4 text-gray-900">{product.fullSpecs.wheelSize}</td>
							</tr>
							)}
							{/* Колеса */}
							{product.fullSpecs?.wheels && (
							<tr className="border-b border-gray-200 bg-gray-50 hover:bg-gray-100">
								<td className="py-3 px-4 font-medium text-gray-700">Колеса</td>
								<td className="py-3 px-4 text-gray-900">{product.fullSpecs.wheels}</td>
							</tr>
							)}
							{/* Покрышки */}
							{product.fullSpecs?.wheelsTyre && (
							<tr className="border-b border-gray-200 bg-gray-50 hover:bg-gray-100">
								<td className="py-3 px-4 font-medium text-gray-700">Покрышки</td>
								<td className="py-3 px-4 text-gray-900">{product.fullSpecs.wheelsTyre}</td>
							</tr>
							)}							
							{/* Обода */}
							{product.fullSpecs?.rims && (
							<tr className="border-b border-gray-200 bg-gray-50 hover:bg-gray-100">
								<td className="py-3 px-4 font-medium text-gray-700">Обода</td>
								<td className="py-3 px-4 text-gray-900">{product.fullSpecs.rims}</td>
							</tr>
							)}		
							{/* Тип Обода */}
							{product.fullSpecs?.rimType && (
							<tr className="border-b border-gray-200 bg-gray-50 hover:bg-gray-100">
								<td className="py-3 px-4 font-medium text-gray-700">Тип Обода</td>
								<td className="py-3 px-4 text-gray-900">{product.fullSpecs.rimType}</td>
							</tr>
							)}		
							{/* Spokes */}
							{product.fullSpecs?.spokes && (
							<tr className="border-b border-gray-200 bg-gray-50 hover:bg-gray-100">
								<td className="py-3 px-4 font-medium text-gray-700">Спицы</td>
								<td className="py-3 px-4 text-gray-900">{product.fullSpecs.spokes}</td>
							</tr>
							)}	
							{/* Тип тормозов */}
							{product.fullSpecs?.brakes && (
							<tr className="border-b border-gray-200 bg-gray-50 hover:bg-gray-100">
								<td className="py-3 px-4 font-medium text-gray-700">Тип тормозов</td>
								<td className="py-3 px-4 text-gray-900">{product.fullSpecs.brakes}</td>
							</tr>
							)}
							{/* Тормозная система */}
							{product.fullSpecs?.brakeType && (
							<tr className="border-b border-gray-200 hover:bg-gray-50">
								<td className="py-3 px-4 font-medium text-gray-700">Тормозная система</td>
								<td className="py-3 px-4 text-gray-900">{product.fullSpecs.brakeType}</td>
							</tr>
							)}
							{/* Руль */}
							{product.fullSpecs?.handlebar && (
							<tr className="border-b border-gray-200 hover:bg-gray-50">
								<td className="py-3 px-4 font-medium text-gray-700">Руль</td>
								<td className="py-3 px-4 text-gray-900">{product.fullSpecs.handlebar}</td>
							</tr>
							)}
							{/* Манетки/Рычаги */}
							{product.fullSpecs?.shifters && (
							<tr className="border-b border-gray-200 bg-gray-50 hover:bg-gray-100">
								<td className="py-3 px-4 font-medium text-gray-700">Манетки/Рычаги</td>
								<td className="py-3 px-4 text-gray-900">{product.fullSpecs.shifters}</td>
							</tr>
							)}							
							{/* Ручки */}
							{product.fullSpecs?.grips && (
							<tr className="border-b border-gray-200 hover:bg-gray-50">
								<td className="py-3 px-4 font-medium text-gray-700">Ручки</td>
								<td className="py-3 px-4 text-gray-900">{product.fullSpecs.grips}</td>
							</tr>
							)}
							{/* Подседельный штырь */}
							{product.fullSpecs?.seatPost && (
							<tr className="border-b border-gray-200 bg-gray-50 hover:bg-gray-100">
								<td className="py-3 px-4 font-medium text-gray-700">Подседельный Штырь</td>
								<td className="py-3 px-4 text-gray-900">{product.fullSpecs.seatPost}</td>
							</tr>
							)}
							{/* Седло */}
							{product.fullSpecs?.saddle && (
							<tr className="border-b border-gray-200 hover:bg-gray-50">
								<td className="py-3 px-4 font-medium text-gray-700">Седло</td>
								<td className="py-3 px-4 text-gray-900">{product.fullSpecs.saddle}</td>
							</tr>
							)}
							{/* Передняя втулка */}
							{product.fullSpecs?.frontRear && (
							<tr className="border-b border-gray-200 hover:bg-gray-50">
								<td className="py-3 px-4 font-medium text-gray-700">Передняя втулка</td>
								<td className="py-3 px-4 text-gray-900">{product.fullSpecs.frontRear}</td>
							</tr>
							)}
							{/* Задняя втулка */}
							{product.fullSpecs?.backRear && (
							<tr className="border-b border-gray-200 hover:bg-gray-50">
								<td className="py-3 px-4 font-medium text-gray-700">Задняя втулка</td>
								<td className="py-3 px-4 text-gray-900">{product.fullSpecs.backRear}</td>
							</tr>
							)}
							{/* Вес */}
							{product.fullSpecs?.bikeWeight && (
							<tr className="border-b border-gray-200 hover:bg-gray-50">
								<td className="py-3 px-4 font-medium text-gray-700">Вес, кг</td>
								<td className="py-3 px-4 text-gray-900">{product.fullSpecs.bikeWeight}</td>
							</tr>
							)}
							{/* Массимальня нагрузка */}
							{product.fullSpecs?.maxLoadKg && (
							<tr className="border-b border-gray-200 hover:bg-gray-50">
								<td className="py-3 px-4 font-medium text-gray-700">Массимальня нагрузка</td>
								<td className="py-3 px-4 text-gray-900">{product.fullSpecs.maxLoadKg}</td>
							</tr>
							)}								
							{/* Гарантия */}
							{product.fullSpecs?.guarantee && (
							<tr className="border-b border-gray-200 hover:bg-gray-50">
								<td className="py-3 px-4 font-medium text-gray-700">Гарантия</td>
								<td className="py-3 px-4 text-gray-900">{product.fullSpecs.guarantee}</td>
							</tr>
							)}
							{/* Год */}
							{product.fullSpecs?.year && (
							<tr className="border-b border-gray-200 bg-gray-50 hover:bg-gray-100">
								<td className="py-3 px-4 font-medium text-gray-700">Год</td>
								<td className="py-3 px-4 text-gray-900">{product.fullSpecs.year}</td>
							</tr>
							)}							
							{/* Страна */}
							{product.fullSpecs?.country && (
							<tr className="border-b border-gray-200 bg-gray-50 hover:bg-gray-100">
								<td className="py-3 px-4 font-medium text-gray-700">Страна производитель</td>
								<td className="py-3 px-4 text-gray-900">{product.fullSpecs.country}</td>
							</tr>
							)}
							{product.fullSpecs?.colorName && (
							<tr className="border-b border-gray-200 bg-gray-50 hover:bg-gray-100">
								<td className="py-3 px-4 font-medium text-gray-700">Цвет</td>
								<td className="py-3 px-4 text-gray-900">{product.fullSpecs.colorName}</td>
							</tr>
							)}
							</tbody>
						</table>
					</div>
			  	</div>
			</div>
		</div>
			
		</>
	);
};