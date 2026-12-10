import Header from '@/components/Header';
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
        <Header />
        <div data-elementor-type="wp-page" className="elementor elementor-2" data-elementor-post-type="page">
          <Hero />
          <FeaturedProducts />
        </div>
        <Footer />
      </div>
    </>
  );
}
