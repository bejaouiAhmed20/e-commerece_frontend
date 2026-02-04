import HeroSection from "./HeroSection";
import CategoriesSection from "./CategoriesSection";
import FeaturedProducts from "./FeaturedProducts";
import NewsletterSection from "./NewsletterSection";
import Footer from "../../components/layout/Footer";

export default function Home() {
  return (
    <div>
      <HeroSection />
      <CategoriesSection />
      <FeaturedProducts />
      <NewsletterSection />
      <Footer />
    </div>
  );
}
