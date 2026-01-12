import { Helmet } from "react-helmet-async";
import Header from "@/components/main/Header";
import Hero from "@/components/main/Hero";
import NewArrivals from "@/components/main/NewArrivals";
import Catalog from "@/components/main/Catalog";
import WinterBikesSection from "@/components/main/MarkettingSection"
import GravelBikesSection from "@/components/main/GravelBike";
import AdvantagesSection from "@/components/main/AdvantagesSection";
import LatestReviewsSection from "@/components/main/LatestReviewSection";
import ContactsSection from "@/components/main/Contacts"
import Footer from "@/components/main/Footer";

import { Star } from "lucide-react";

  const products = [
    {
      id: 1,
      name: "Sentio Hybrid Pro",
      country: "🇮🇹",
      countryName: "Italy",
      rating: 5,
      price: "₽ 125,000",
      image: "🚴",
      specs: "Carbon Frame, 25km/h",
    },
    {
      id: 2,
      name: "Velocity Elite",
      country: "🇺🇸",
      countryName: "USA",
      rating: 5,
      price: "₽ 145,000",
      image: "🚴",
      specs: "Aluminum, 32km/h",
    },
    {
      id: 3,
      name: "Bolshoi Sport",
      country: "🇷🇺",
      countryName: "Russia",
      rating: 5,
      price: "₽ 95,000",
      image: "🚴",
      specs: "Steel, 28km/h",
    },
  ];

export default function Index() {

  return (
    <>
      <Helmet>
        <title>Велосипеды Giant от производителя — GBR</title>
        <meta
          name="description"
          content="Премиальные велосипеды и гравел-байки из Голландии, Венгрии и Китая. Курьерская доставка, гарантия, отзывы."
        />
        <meta name="keywords" content="велосипед, электровелосипед, гравел, купить велосипед, премиум" />
        <meta property="og:title" content="GBR - велосипеды премиум-класса" />
        <meta property="og:description" content="Купите электровелосипед мечты — с гарантией и доставкой по РФ." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://ваш-сайт.ру/" />
        <meta property="og:image" content="https://ваш-сайт.ру/og-image.jpg" />
        <meta name="twitter:card" content="summary_large_image" />
        <link rel="canonical" href="https://ваш-сайт.ру/" />
      </Helmet>
    <div className="w-full">
      <div className="bg-background dark">
        <Header />
        <Hero />
        <NewArrivals />
        <Catalog />
        <WinterBikesSection />
        <GravelBikesSection />
        <AdvantagesSection />
        <LatestReviewsSection />
        <ContactsSection />
        <Footer />
      </div>
    </div>
    </>
  );
}
