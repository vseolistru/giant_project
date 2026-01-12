import { Helmet } from 'react-helmet-async';
import { Link, useParams } from 'react-router-dom'; // если используешь React Router
import { useState, useEffect } from 'react';
import { Product } from '@/src/types';
import Header from '@/components/main/Header';
import Footer from '@/components/main/Footer';
import SimilarProducts from '@/components/productCard/SimilarProduct';
import CartDetails from '@/components/cart/CartDetails';
import MountainBikesPage from '@/components/catalog/CatalogHero';

const Cart = () => {

	return (
		<>
			{/* SEO */}
			<Helmet>
			<title>Giant Bycicles Russia Корзина | купить велосипед</title>
			<meta
			name="description"
			content="GBR велосипеды в москве, купить giant, купить шоссейник"
			/>
			<meta property="og:title" content="" />
			<meta property="og:description" content="" />
			<meta property="og:type" content="product" />
			<meta property="og:url" content="https://giantbicyclerussia.ru/cart" />
			<link rel="canonical" href="https://giantbicyclerussia.ru/cart" />
			</Helmet>
			<Header />	
			<div className='bg-white'>
				<MountainBikesPage path='cart'/>	
					{/* Основной контент */}
					<div className="container mx-auto px-4 py-8 pb-4">
						<CartDetails />
						<SimilarProducts />
					</div>
				</div>		
			<Footer />
		</>
	)


}
 
export default Cart;