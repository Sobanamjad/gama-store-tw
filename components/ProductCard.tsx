import Image from 'next/image';
import { Product } from '@/lib/types';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const hasSale = product.salePrice && product.salePrice < product.price;

  return (
    <div className="product type-product">
      <div className="product-inner">
        <div className="woo-product-image">
          {hasSale && <span className="onsale">特價</span>}
          <Image
            src={product.image}
            alt={product.name}
            width={300}
            height={225}
            className="attachment-woocommerce_thumbnail size-woocommerce_thumbnail"
          />
          <div className="product-compare-wishlist">
            <div className="yith-wcwl-add-to-wishlist">
              <a href="#" className="add_to_wishlist">
                <i className="yith-wcwl-icon fa fa-heart-o"></i>
                <span>Add to wishlist</span>
              </a>
            </div>
            <div className="product-compare">
              <a href="#" className="compare">
                <i className="fa fa-retweet"></i>
                <span>Compare</span>
              </a>
            </div>
            <div className="yith-quick-view">
              <a href="#" className="yith-wcqv-button">
                <span>Quick View</span>
              </a>
            </div>
          </div>
        </div>
        <div className="product-inner-contents">
          <h2 className="woocommerce-loop-product__title product-title">
            <a href="#">{product.name}</a>
          </h2>
          <div className="price">
            {hasSale ? (
              <>
                <span className="woocommerce-Price-amount amount">
                  <span className="woocommerce-Price-currencySymbol">NT$</span>
                  {product.salePrice?.toLocaleString()}
                </span>
                <del>
                  <span className="woocommerce-Price-amount amount">
                    <span className="woocommerce-Price-currencySymbol">NT$</span>
                    {product.price.toLocaleString()}
                  </span>
                </del>
              </>
            ) : (
              <span className="woocommerce-Price-amount amount">
                <span className="woocommerce-Price-currencySymbol">NT$</span>
                {product.price.toLocaleString()}
              </span>
            )}
          </div>
          <div className="button-cart_button_two">
            <a href="#" className="button add_to_cart_button ajax_add_to_cart">
              加入購物車
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
