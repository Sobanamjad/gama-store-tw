import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GAMA線上商城 – Gama sci & Tech",
  description: "GAMA線上商城 - 專業隔熱紙、玻璃外貼膜、車漆保護膜、汽車機車百貨",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-TW">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="profile" href="https://gmpg.org/xfn/11" />
        
        {/* Original CSS files from GAMA-store */}
        <link rel="stylesheet" href="/assets/bootstrap.min.css" />
        <link rel="stylesheet" href="/assets/slick.css" />
        <link rel="stylesheet" href="/assets/slicknav.min.css" />
        <link rel="stylesheet" href="/assets/slick-theme.css" />
        <link rel="stylesheet" href="/assets/all.min.css" />
        <link rel="stylesheet" href="/assets/blocks.min.css" />
        <link rel="stylesheet" href="/assets/style.css" />
        <link rel="stylesheet" href="/assets/woocommerce-layout.css" />
        <link rel="stylesheet" href="/assets/woocommerce-smallscreen.css" media="only screen and (max-width: 768px)" />
        <link rel="stylesheet" href="/assets/woocommerce.css" />
        <link rel="stylesheet" href="/assets/colorbox.css" />
        <link rel="stylesheet" href="/assets/yith-quick-view.css" />
        <link rel="stylesheet" href="/assets/jquery.selectBox.css" />
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/4.7.0/css/font-awesome.min.css" />
        <script src="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/4.7.0/js/font-awesome.min.js" defer></script>
        <link rel="stylesheet" href="/assets/prettyPhoto.css" />
        <link rel="stylesheet" href="/assets/style(1).css" />
        <link rel="stylesheet" href="/assets/style(2).css" />
        <link rel="stylesheet" href="/assets/all.css" />
        <link rel="stylesheet" href="/assets/elementor-icons.min.css" />
        <link rel="stylesheet" href="/assets/frontend.min.css" />
        <link rel="stylesheet" href="/assets/post-57.css" />
        <link rel="stylesheet" href="/assets/swiper.min.css" />
        <link rel="stylesheet" href="/assets/e-swiper.min.css" />
        <link rel="stylesheet" href="/assets/widget-spacer.min.css" />
        <link rel="stylesheet" href="/assets/widget-heading.min.css" />
        <link rel="stylesheet" href="/assets/widget-woocommerce-products.min.css" />
        <link rel="stylesheet" href="/assets/e-animation-shrink.min.css" />
        <link rel="stylesheet" href="/assets/post-2.css" />
        <link rel="stylesheet" href="/assets/v4-shims.css" />
        <link rel="stylesheet" href="/assets/roboto.css" />
        <link rel="stylesheet" href="/assets/robotoslab.css" />
        <link rel="stylesheet" href="/assets/robotocondensed.css" />
        <link rel="stylesheet" href="/assets/wckol-rwd.css" />
        <link rel="stylesheet" href="/assets/photoswipe.min.css" />
        <link rel="stylesheet" href="/assets/default-skin.min.css" />
        <link rel="stylesheet" href="/assets/thwepof-public.min.css" />
        
        {/* Inline styles from original HTML */}
        <style dangerouslySetInnerHTML={{
          __html: `
            .site-header .site-branding > a {max-width: 200px;overflow: hidden;display: inline-block;}
            .header-one .site-branding .site-title, .header-two .site-branding .site-title, .header-three .site-branding .site-title {color: #030303;}
            .header-one .site-branding .site-description,.header-two .site-branding .site-description,.header-three .site-branding .site-description {color: #767676;}
            a {color: #a6a6a6;}
            body.single .page-title, body.page .page-title {color: #101010;}
            body, html {color: #333333;}
            h1, h2, h3, h4, h5, h6, .product-title {color: #030303;}
            .section-title:before, .button-primary, body[class*="woocommerce"] span.onsale, body .woocommerce.widget_price_filter .ui-slider .ui-slider-handle, #offcanvas-menu .header-btn-wrap .header-btn .button-primary {background-color: #EB5A3E;}
            .post .entry-content .entry-header .cat-links a, .attachment .entry-content .entry-header .cat-links a, .wrap-coming-maintenance-mode .content .button-container .button-primary {border-color: #EB5A3E;}
            blockquote:before, .post .entry-content .entry-header .cat-links a, .attachment .entry-content .entry-header .cat-links a, .post .entry-meta a:before, .attachment .entry-meta a:before, .single .entry-container .cat-links:before, .post .entry-meta .tag-links:before {color: #EB5A3E;}
            input[type=button]:hover, input[type=button]:active, input[type=button]:focus, input[type=reset]:hover, input[type=reset]:active, input[type=reset]:focus, input[type=submit]:hover, input[type=submit]:active, input[type=submit]:focus, .button-primary:hover, .button-primary:focus, .button-primary:active, .button-outline:hover, .button-outline:focus, .button-outline:active, .search-form .search-button:hover, .search-form .search-button:focus, .search-form .search-button:active {background-color: #086abd;}
            .header-two .site-branding .site-title {color: #030303;}
            .header-two .site-branding .site-description {color: #767676;}
            .header-two .top-header {background-color: transparent;}
            .header-two .header-navigation ul li a,.header-two .header-contact ul a,.header-two .header-contact ul li {color: #333333;}
            .header-two .header-navigation ul li a:hover,.header-two .header-navigation ul li a:focus,.header-two .header-navigation ul li a:active,.header-two .header-contact ul a:hover,.header-two .header-contact ul a:focus,.header-two .header-contact ul a:active {color: #086abd;}
            .mid-header .header-cart a.cart-icon, .mid-header .header-my-account a, .mid-header .header-wishlist a, .mid-header .header-compare a {color: #333333;}
            .header-right .header-svg-icon svg path {fill: #333333;}
            .mid-header .header-cart a.cart-icon:hover, .mid-header .header-cart a.cart-icon:focus, .mid-header .header-cart a.cart-icon:active,.header-two .site-branding .site-title a:hover,.header-two .site-branding .site-title a:focus,.header-two .site-branding .site-title a:active,.mid-header .header-my-account a:hover, .mid-header .header-my-account a:focus, .mid-header .header-my-account a:active, .mid-header .header-wishlist a:hover, .mid-header .header-wishlist a:focus, .mid-header .header-wishlist a:active, .mid-header .header-compare a:hover,.mid-header .header-compare a:focus,.mid-header .header-compare a:active {color: #086abd;}
            .header-right a:hover .header-svg-icon svg path,.header-right a:focus .header-svg-icon svg path {fill: #086abd;}
            @media only screen and (min-width: 992px) {.site-header:not(.sticky-header) .header-image-wrap {height: 140px;width: 100%;position: relative;}}
            .header-two .bottom-header {background-color: transparent;}
            .header-two .social-profile ul li a,.header-two .main-navigation ul.menu > li > a {color: #333333;}
            .header-two .alt-menu-icon .icon-bar, .header-two .alt-menu-icon .icon-bar:before, .header-two .alt-menu-icon .icon-bar:after {background-color: #333333;}
            .header-two .alt-menu-icon:hover .icon-bar, .header-two .alt-menu-icon:hover .icon-bar:before, .header-two .alt-menu-icon:hover .icon-bar:after {background-color: #086abd;}
            .header-two .top-header {background-color: transparent;}
            .site-footer h1, .site-footer h2, .site-footer h3, .site-footer h4, .site-footer h5, .site-footer h6,.site-footer .product-title {color: #030303;}
            .site-footer .widget .widget-title:before {background-color: #030303;}
            .site-footer a, .site-footer .widget ul li a,.site-footer .widget .tagcloud a,.site-footer .post .entry-meta a,.site-footer .post .entry-meta a:before {color: #656565;}
            .widget ul li,.latest-posts-widget .post {border-bottom-color: rgba(101,101,101,0.2);}
            .site-footer .widget .tagcloud a {border-color: #656565;}
            .site-footer,.site-footer table th, .site-footer table td,.site-footer .widget.widget_calendar table {color: #656565;}
            .site-footer a:hover, .site-footer a:focus, .site-footer a:active, .site-footer .widget ul li a:hover, .site-footer .widget ul li a:focus, .site-footer .widget ul li a:active,.site-footer .post .entry-meta a:hover, .site-footer .post .entry-meta a:focus, .site-footer .post .entry-meta a:active,.site-footer .post .entry-meta a:hover:before, .site-footer .post .entry-meta a:focus:before, .site-footer .post .entry-meta a:active:before {color: #086abd;}
            .site-footer .widget .tagcloud a:hover,.site-footer .widget .tagcloud a:focus,.site-footer .widget .tagcloud a:active {background-color: #086abd;border-color: #086abd;color: #FFFFFF;}
            .bottom-footer {padding-top: 30px;padding-bottom: 30px;}
            .bottom-footer {background-color: transparent;}
            .bottom-footer {color: #656565;}
            .site-footer .social-profile ul li a {background-color: rgba(56,56,56,0.1);}
            .site-info a, .site-footer .social-profile ul li a, .footer-menu ul li a {color: #383838;}
            .site-footer .site-info a:hover, .site-footer .site-info a:focus, .site-footer .site-info a:active, .site-footer .footer-menu ul li a:hover,.site-footer .footer-menu ul li a:focus,.site-footer .footer-menu ul li a:active {color: #086abd;}
            .site-footer .social-profile ul li a:hover, .site-footer .social-profile ul li a:focus, .site-footer .social-profile ul li a:active {background-color: #086abd;}
            .site-footer .social-profile ul li a {font-size: 15px;}
            .product .product-inner .product-inner-contents {padding-top: 20px;}
            .products li.product .woo-product-image img {border-radius: 0px;}
            body[class*=woocommerce] ul.products li.product .button-cart_button_two a.button {background-color: #333333;color: #ffffff;}
            body[class*=woocommerce] ul.products li.product .button-cart_button_three > a {border-bottom-color: #ffffff;color: #ffffff;}
            body[class*=woocommerce] ul.products li.product .button-cart_button_four > a {background-color: #333333;color: #ffffff;}
            body[class*=woocommerce] ul.products li.product .button-cart_button_two a.button:hover,body[class*=woocommerce] ul.products li.product .button-cart_button_two a.button:focus,body[class*=woocommerce] ul.products li.product .button-cart_button_four > a:hover,body[class*=woocommerce] ul.products li.product .button-cart_button_four > a:focus {background-color: #086abd;color: #FFFFFF;}
            body[class*=woocommerce] ul.products li.product .button-cart_button_three > a:hover,body[class*=woocommerce] ul.products li.product .button-cart_button_three > a:focus {border-color: #086abd;color: #086abd;}
            body[class*=woocommerce] ul.products li.product .button-cart_button_four > a {border-radius: 0px;}
            body[class*=woocommerce] ul.products li.product .button-cart_button_two a.button {border-radius: 0px;}
            body[class*=woocommerce] ul.products li.product .button-cart_button_four {left: 10px;bottom: 10px;}
            body[class*="woocommerce"] ul.products li.product .onsale {top: 8px;right: 8px;}
            body[class*="woocommerce"] span.onsale {background-color: #EB5A3E;color: #ffffff;}
            body[class*="woocommerce"] span.onsale {border-radius: 0px;}
            body[class*=woocommerce] ul.products li .product-compare-wishlist a {opacity: 0;z-index: 99;}
            body[class*=woocommerce] ul.products li .product-wishlist a {top: 50%;left: 50%;-webkit-transform: translate(-50%, -50%);-moz-transform: translate(-50%, -50%);-ms-transform: translate(-50%, -50%);-o-transform: translate(-50%, -50%);transform: translate(-50%, -50%);}
            body[class*=woocommerce] ul.products li .product-compare a {top: 50%;left: 50%;-webkit-transform: translate(-60px, -50%);-moz-transform: translate(-60px, -50%);-ms-transform: translate(-60px, -50%);-o-transform: translate(-60px, -50%);transform: translate(-60px, -50%);}
            body[class*=woocommerce] ul.products li .product-view a {top: 50%;left: 50%;-webkit-transform: translate(25px, -50%);-moz-transform: translate(25px, -50%);-ms-transform: translate(25px, -50%);-o-transform: translate(25px, -50%);transform: translate(25px, -50%);}
            body[class*=woocommerce] ul.products li .product-compare-wishlist a i {background-color: #ffffff;border-radius: 100px;line-height: 35px;height: 35px;text-align: center;width: 35px;}
            body[class*=woocommerce] ul.products li:hover .product-compare-wishlist a, body[class*=woocommerce] ul.products li:focus .product-compare-wishlist a {opacity: 1;}
            .woocommerce form .form-row .required { visibility: visible; }
            #yith-quick-view-modal .yith-wcqv-main{background:#ffffff;}
            #yith-quick-view-close{color:#cdcdcd;}
            #yith-quick-view-close:hover{color:#ff0000;}
            .yith-wcwl-share li a{color: #FFFFFF;}.yith-wcwl-share li a:hover{color: #FFFFFF;}.yith-wcwl-share a.facebook{background: #39599E; background-color: #39599E;}.yith-wcwl-share a.facebook:hover{background: #39599E; background-color: #39599E;}.yith-wcwl-share a.twitter{background: #45AFE2; background-color: #45AFE2;}.yith-wcwl-share a.twitter:hover{background: #39599E; background-color: #39599E;}.yith-wcwl-share a.pinterest{background: #AB2E31; background-color: #AB2E31;}.yith-wcwl-share a.pinterest:hover{background: #39599E; background-color: #39599E;}.yith-wcwl-share a.email{background: #FBB102; background-color: #FBB102;}.yith-wcwl-share a.email:hover{background: #39599E; background-color: #39599E;}.yith-wcwl-share a.whatsapp{background: #00A901; background-color: #00A901;}.yith-wcwl-share a.whatsapp:hover{background: #39599E; background-color: #39599E;}
            .header-cart a.cart-icon span.count {background-color: #EB5A3E;}
          `
        }} />
      </head>
      <body className="home wp-singular page-template page-template-elementor_header_footer page page-id-2 wp-custom-logo wp-theme-bosa wp-child-theme-bosa-store theme-bosa woocommerce woocommerce-no-js default-skin no-sidebar site-layout-full transparent-header elementor-default elementor-template-full-width elementor-kit-57 elementor-page elementor-page-2">{children}</body>
    </html>
  );
}
