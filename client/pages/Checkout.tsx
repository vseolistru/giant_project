// src/pages/Checkout.tsx
import { Helmet } from 'react-helmet-async';
import Header from '@/components/main/Header';
import Footer from '@/components/main/Footer';
import CheckoutForm from '@/components/checkout/CheckoutForm';

const Checkout = () => {
  return (
    <>
      <Helmet>
        <title>Оформление заказа — GBR</title>
        <meta name="description" content="Оформите заказ на велосипеды Giant в Москве" />
      </Helmet>
      <Header />
      <div className="bg-white">
        <div className="max-w-7xl mx-auto px-4 py-8 pb-4 pt-24">
          <CheckoutForm />
        </div>
      </div>

      <Footer />
    </>
  );
};

export default Checkout;