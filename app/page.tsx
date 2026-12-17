import HomeHeader from '@/components/HomeHeader';
import Hero from '@/components/Hero';
import FeaturedProducts from '@/components/FeaturedProducts';
import Footer from '@/components/Footer';
import Preloader from '@/components/Preloader';

export default function Home() {
  return (
    <>
      <Preloader />
      <div id="page" className="site">
        <a className="skip-link screen-reader-text" href="#content">Skip to content</a>

        {/* Hero section with header overlaid on top (transparent header effect) */}
        <div className="relative">
          <HomeHeader />
          <Hero />
        </div>

        <main id="content">
          <FeaturedProducts />
        </main>

        <Footer />
      </div>
    </>
  );
}
