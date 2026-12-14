import HeroSection from '../components/HeroSection';
import CategoryGrid from '../components/CategoryGrid';
import DealOfTheDay from '../components/DealOfTheDay';
import ProductRail from '../components/ProductRail';
import TrustStrip from '../components/TrustStrip';
import { PRODUCTS } from '../data/products';

export default function HomePage() {
  const spices = PRODUCTS.filter((p) => p.category === 'spices');
  const fruits = PRODUCTS.filter((p) => p.category === 'fruits');
  const dryFruits = PRODUCTS.filter((p) => p.category === 'dry-fruits');

  return (
    <div className="pb-12">
      <HeroSection />
      <CategoryGrid />
      <DealOfTheDay />
      <ProductRail title="Ghar ke masale" categorySlug="spices" products={spices} />
      <ProductRail title="Fresh organic fruits" categorySlug="fruits" products={fruits} />
      <ProductRail title="Dry fruits & nuts" categorySlug="dry-fruits" products={dryFruits} />
      <TrustStrip />
    </div>
  );
}
