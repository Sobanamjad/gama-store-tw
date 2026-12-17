import StandardHeader from '@/components/StandardHeader';
import Footer from '@/components/Footer';
import Link from 'next/link';

export const metadata = {
  title: '註冊 – GAMA線上商城',
};

export default function RegisterPage() {
  return (
    <>
      <StandardHeader />
      <div id="page" className="site">
        <a className="skip-link screen-reader-text" href="#content">Skip to content</a>

        <div id="content" className="site-content inner-page-content">
          <div className="container">
            <section className="wrap-detail-page">
              <h1 className="page-title entry-title">註冊</h1>

              <div className="breadcrumb-wrap">
                <div className="breadcrumbs">
                  <span>
                    <Link href="/" title="Go to GAMA線上商城.">GAMA線上商城</Link>
                  </span>
                  {' > '}
                  <span>註冊</span>
                </div>
              </div>

              <div className="row">
                <div id="primary" className="content-area col-12">
                  <main id="main" className="site-main">
                    <article id="post-43" className="post-43 page type-page status-publish hentry">
                      <div className="entry-content">
                        <form
                          id="new_register_form"
                          className="woocommerce-form woocommerce-form-login login"
                          method="POST"
                          action="https://gama-store.tw/gama-register/"
                        >
                          <p className="woocommerce-form-row form-row">
                            <label htmlFor="user_login">帳號 (英文無特殊字)</label>
                            <input
                              name="user_login"
                              id="user_login"
                              className="woocommerce-Input input-text"
                              type="text"
                              required
                            />
                          </p>

                          <p className="woocommerce-form-row form-row">
                            <label htmlFor="user_email">Email</label>
                            <input
                              name="user_email"
                              id="user_email"
                              className="woocommerce-Input input-text"
                              type="email"
                              required
                            />
                          </p>

                          <p className="woocommerce-form-row form-row">
                            <label htmlFor="user_mobile">手機號碼</label>
                            <input
                              name="user_mobile"
                              id="user_mobile"
                              className="woocommerce-Input input-text"
                              type="text"
                              required
                            />
                          </p>

                          <p className="woocommerce-form-row form-row">
                            <label htmlFor="password">密碼</label>
                            <input
                              name="user_pass"
                              id="password"
                              className="woocommerce-Input input-text"
                              type="password"
                              required
                            />
                          </p>

                          <p className="woocommerce-form-row form-row">
                            <label htmlFor="password_confirm">確認密碼</label>
                            <input
                              name="user_pass_confirm"
                              id="password_confirm"
                              className="woocommerce-Input input-text"
                              type="password"
                              required
                            />
                          </p>

                          <p className="woocommerce-form-row form-row">
                            <input type="hidden" name="csrf_token" value="18219e4cd4" />
                            <button type="submit" className="button">註冊帳戶</button>
                          </p>
                        </form>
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
