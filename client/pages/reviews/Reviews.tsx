import { Helmet } from 'react-helmet-async';
import { useState } from 'react';
import { Product } from '@/src/types';
import { myProducts as mockProducts } from '@/data/products';
import { ReviewsDetails } from '@/components/reviews/ReviewsDetails';
import Header from '@/components/main/Header';
import Footer from '@/components/main/Footer';
import SimilarProducts from '@/components/productCard/SimilarProduct';

const LatestReviews = () => {
	  const [products, setProducts] = useState<Product[]>(mockProducts);


	return (
		<>
						{/* SEO */}
			<Helmet>
			<title> ОБЗОРЫ велосипедов | Giant Bike купить</title>
			<meta
				name="description"
				content="Giant велосипеды - обзоры и отзывы пользователей о моделях Giant. Узнайте мнение экспертов и опытных велосипедистов перед покупкой."
			/>
			<meta property="og:type" content="product" />
			<meta property="og:url" content={`https://giantbicyclerussia.ru/reviews`} />

			<link rel="canonical" href={`https://giantbicyclerussia.ru/reviews`} />
			</Helmet>
			<Header/>				
			<ReviewsDetails products={products} />
			<SimilarProducts />
			<Footer />
		</>
		
  );
};

export default LatestReviews;