import "./global.css";

import { Toaster } from "@/components/ui/toaster";
import { createRoot } from "react-dom/client";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import Index from "./pages/Index";
import Catalog from "./pages/Catalog";
import ProductPage from "./pages/ProductDetail";
import Cart from "./pages/Cart";
import Auth from "./pages/Auth";
import ProfileDetails from "./pages/profile/ProfileDetails";
import ProfileWishlist from "./pages/profile/ProfileWishlist"
import Checkout from "./pages/Checkout";
import OrderHistory from "./pages/profile/ProfileOrders";
import LatestReviews from "./pages/reviews/Reviews";
import ReviewPage from "./pages/reviews/ReviewPage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <HelmetProvider>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/catalog" element={<Catalog />} />
            <Route path="/product/:slug" element={<ProductPage />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/login" element={<Auth />} />
            <Route path="/profile" element={<ProfileDetails />} />
            <Route path="/wishlist" element={<ProfileWishlist />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/order_history" element={<OrderHistory />} />
            <Route path="/reviews" element={<LatestReviews />} />
            <Route path="/review/:slug" element={<ReviewPage />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
      </TooltipProvider>
      </HelmetProvider>
  </QueryClientProvider>
);

createRoot(document.getElementById("root")!).render(<App />);
