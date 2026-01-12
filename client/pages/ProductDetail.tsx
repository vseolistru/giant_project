import { Helmet } from 'react-helmet-async';
import { Link, useParams } from 'react-router-dom'; // если используешь React Router
import { useState, useEffect } from 'react';
import Header from '@/components/main/Header';
import Footer from '@/components/main/Footer';
import ProductCard from '@/components/productCard/ProductCard';
import MountainBikesPage from '@/components/catalog/CatalogHero';
import ProductSpecs from '@/components/productCard/productSpecs';
import { myProducts as mockProducts } from '@/data/products';
import Delivery from '@/components/productCard/Delivery'; 
import SimilarProducts from '@/components/productCard/SimilarProduct';


export default function ProductPage() {

	const { slug } = useParams<{ slug: string }>();
  // Найти товар по slug
 	 const product = mockProducts.find((p) => p.slug === slug);

	return (
		<>
			{/* SEO */}
			<Helmet>
			<title>{product.name} | Giant Bike купить</title>
			<meta
			name="description"
			content={product.shortDescription}
			/>
			<meta property="og:title" content={product.name} />
			<meta property="og:description" content={product.shortDescription} />
			<meta property="og:type" content="product" />
			<meta property="og:url" content={`https://giantbicyclerussia.ru/product/${product.id}`} />
			<meta property="og:image" content={product.images[0]} />
			<link rel="canonical" href={`https://giantbicyclerussia.ru/product/${product.id}`} />
			</Helmet>
			<Header/>	
			{/* Хлебные крошки */}
			<div className='bg-white'>
				<MountainBikesPage path={product.slug}/>	
				{/* Основной контент */}
				<div className="container mx-auto px-4 py-8">
					<ProductCard product={product} />
					<ProductSpecs product={product} />
					<Delivery />
					<SimilarProducts />
				</div>
			</div>
			<Footer />
		</>
	);
}