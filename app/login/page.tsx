import StandardHeader from '@/components/StandardHeader';
import Footer from '@/components/Footer';
import Link from 'next/link';

export const metadata = {
  title: '登入 – GAMA線上商城',
};

export default function LoginPage() {
  return (
    <>
      <StandardHeader />
      <div id="page" className="site">
        <a className="skip-link screen-reader-text" href="#content">Skip to content</a>

        <div id="content" className="site-content inner-page-content">
          <div className="container">
            <section className="wrap-detail-page">
              <h1 className="page-title entry-title">登入</h1>

              <div className="breadcrumb-wrap">
                <div className="breadcrumbs">
                  <span>
                    <Link href="/" title="Go to GAMA線上商城.">GAMA線上商城</Link>
                  </span>
                  {' > '}
                  <span>登入</span>
                </div>
              </div>

              <div className="row">
                <div id="primary" className="content-area col-12">
                  <main id="main" className="site-main">
                    <article id="post-9" className="post-9 page type-page status-publish hentry">
                      <div className="entry-content">
                        <div className="woocommerce">
                          <div className="woocommerce-notices-wrapper"></div>

                          <h2>Login</h2>

                          <form
                            className="woocommerce-form woocommerce-form-login login"
                            method="post"
                            action="https://gama-store.tw/my-account/"
                          >
                            <p className="woocommerce-form-row woocommerce-form-row--wide form-row form-row-wide">
                              <label htmlFor="username">
                                Username or email address&nbsp;<span className="required">*</span>
                              </label>
                              <input
                                type="text"
                                className="woocommerce-Input woocommerce-Input--text input-text"
                                name="username"
                                id="username"
                                autoComplete="username"
                              />
                            </p>

                            <p className="woocommerce-form-row woocommerce-form-row--wide form-row form-row-wide">
                              <label htmlFor="password">
                                Password&nbsp;<span className="required">*</span>
                              </label>
                              <span className="password-input">
                                <input
                                  className="woocommerce-Input woocommerce-Input--text input-text"
                                  type="password"
                                  name="password"
                                  id="password"
                                  autoComplete="current-password"
                                />
                              </span>
                            </p>

                            <p className="form-row">
                              <label className="woocommerce-form__label woocommerce-form__label-for-checkbox woocommerce-form-login__rememberme">
                                <input
                                  className="woocommerce-form__input woocommerce-form__input-checkbox"
                                  name="rememberme"
                                  type="checkbox"
                                  id="rememberme"
                                  value="forever"
                                />
                                {' '}<span>Remember me</span>
                              </label>
                              <button
                                type="submit"
                                className="woocommerce-button button woocommerce-form-login__submit"
                                name="login"
                                value="Log in"
                              >
                                Log in
                              </button>
                            </p>

                            <p className="woocommerce-LostPassword lost_password">
                              <a href="https://gama-store.tw/my-account/lost-password/">
                                Lost your password?
                              </a>
                            </p>
                          </form>
                        </div>
                      </div>
                    </article>
                  </main>
                </div>
              </div>
            </section>
          </div>
        </div>

        <Footer />
      </div>
    </>
  );
}
