import { Helmet } from 'react-helmet-async';
import { useParams, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { myProducts as mockProducts } from '@/data/products';
import { Product } from '@/src/types';
import Header from '@/components/main/Header';
import Footer from '@/components/main/Footer';
import SimilarProducts from '@/components/productCard/SimilarProduct';
import { ReviewsCard } from '@/components/reviews/ReviewsCard';


const ReviewPage = () => {
  const { slug } = useParams<{ slug: string }>();  
  const navigate = useNavigate();
  const [product, setProduct] = useState<Product | null>(null);

  // Находим товар по slug
  useEffect(() => {
    if (!slug) {
      navigate('/');
      return;
    }

    const found = mockProducts.find(p => p.slug === slug);
    if (!found) {
      navigate('/');
      return;
    }
    setProduct(found);
  }, [slug, navigate]);

  if (!product) {
    return <div className="max-w-4xl mx-auto px-4 py-12">Товар не найден</div>;
  }


  // Логика отправки обзора


  return (
	  <>	
		  	{/* SEO */}
			<Helmet>
			<title>Обзоры на {product.name} | Giant Bike купить</title>
			<meta
			name="description"
			content={product.shortDescription}
			/>
			<meta property="og:title" content={product.name} />
			<meta property="og:description" content={product.shortDescription} />
			<meta property="og:type" content="review" />
			<meta property="og:url" content={`https://giantbicyclerussia.ru/review/${product.slug}`} />
			<meta property="og:image" content={product.images[0]} />
			<link rel="canonical" href={`https://giantbicyclerussia.ru/review/${product.slug}`} />
			</Helmet>
			<Header/>	
		  <ReviewsCard product={product} />
		  <SimilarProducts />
		  <Footer/>
	  </>
  );
};


export default ReviewPage;