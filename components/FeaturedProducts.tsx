import { getProducts } from '@/lib/products';
import ProductCard from './ProductCard';

export default async function FeaturedProducts() {
  const products = await getProducts();
  return (
    <section className="elementor-section elementor-top-section elementor-section-boxed elementor-section-height-default elementor-section-height-default">
      <div className="elementor-container elementor-column-gap-default">
        <div className="elementor-column elementor-col-100">
          <div className="elementor-widget-wrap elementor-element-populated">
            <div className="elementor-element elementor-widget elementor-widget-spacer">
              <div className="elementor-widget-container">
                <div className="elementor-spacer">
                  <div className="elementor-spacer-inner" style={{height: '50px'}}></div>
                </div>
              </div>
            </div>
            <div className="elementor-element elementor-widget elementor-widget-heading">
              <div className="elementor-widget-container">
                <h2 className="elementor-heading-title elementor-size-default" style={{textAlign: 'center', marginBottom: '30px'}}>所有產品</h2>
              </div>
            </div>
            <div className="elementor-element elementor-grid-4 elementor-grid-tablet-3 elementor-grid-mobile-2 elementor-products-grid elementor-wc-products elementor-widget elementor-widget-woocommerce-products">
              <div className="elementor-widget-container">
                <div className="woocommerce columns-4">
                  <ul className="products elementor-grid columns-4">
                    {products.map((product) => (
                      <li key={product.id} className="product type-product">
                        <ProductCard product={product} />
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
            <div className="elementor-element elementor-align-center elementor-widget elementor-widget-button">
              <div className="elementor-widget-container">
                <div className="elementor-button-wrapper">
                  <a className="elementor-button elementor-button-link elementor-size-sm elementor-animation-shrink" href="#">
                    <span className="elementor-button-content-wrapper">
                      <span className="elementor-button-text">了解更多</span>
                    </span>
                  </a>
                </div>
              </div>
            </div>
            <div className="elementor-element elementor-widget elementor-widget-spacer">
              <div className="elementor-widget-container">
                <div className="elementor-spacer">
                  <div className="elementor-spacer-inner" style={{height: '50px'}}></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
