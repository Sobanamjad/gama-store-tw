import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function LoginPage() {
  return (
    <>
      <Header />
      <div className="site">
        <a className="skip-link screen-reader-text" href="#content">Skip to content</a>

        <main id="content" className="pt-24 pb-16 px-4 min-h-screen">
          <div className="max-w-md mx-auto">
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <h1 className="text-2xl font-bold text-gray-800 mb-6 text-center">登入 – GAMA線上商城</h1>

              <form className="space-y-4">
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                    電子郵件
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#086abd] focus:border-transparent"
                  />
                </div>

                <div>
                  <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                    密碼
                  </label>
                  <input
                    type="password"
                    id="password"
                    name="password"
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#086abd] focus:border-transparent"
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      id="remember"
                      name="remember"
                      className="h-4 w-4 text-[#086abd] focus:ring-[#086abd] border-gray-300 rounded"
                    />
                    <label htmlFor="remember" className="ml-2 block text-sm text-gray-700">
                      記住我
                    </label>
                  </div>
                  <a href="#" className="text-sm text-[#086abd] hover:underline">
                    忘記密碼？
                  </a>
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#086abd] text-white py-2 px-4 rounded-md hover:bg-[#065a9f] transition-colors duration-200 font-semibold"
                >
                  登入
                </button>
              </form>

              <p className="mt-6 text-center text-sm text-gray-600">
                還沒有帳號？ <a href="/register" className="text-[#086abd] hover:underline font-semibold">註冊</a>
              </p>
            </div>
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
}
