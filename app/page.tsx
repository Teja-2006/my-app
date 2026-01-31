import ButtonWrapper from "./components/button";
export default function Page() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header/Navigation */}
      <header className="bg-white shadow-sm">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex-shrink-0">
              <h1 className="text-2xl font-bold text-gray-900">Logo</h1>
            </div>
            {/* Navigation Links */}
            <ButtonWrapper />
            <ButtonWrapper />

            {/* CTA Button */}
            <div>
              <button className="bg-gray-900 text-white px-6 py-2 rounded-md text-sm font-medium hover:bg-gray-800 transition-colors">
                Button
              </button>
            </div>
          </div>
        </nav>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Section */}
        <section className="mb-16">
          <div className="bg-gray-200 rounded-lg flex items-center justify-center h-96">
            <div className="text-center">
              <svg
                className="mx-auto h-32 w-32 text-gray-400"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm16.5 2.5h-17v11h17v-11zM10 9l5 3-5 3V9z" />
              </svg>
            </div>
          </div>
        </section>

        {/* Three Column Feature Section */}
        <section className="mb-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Feature Card 1 */}
            <div className="bg-white rounded-lg shadow-sm overflow-hidden">
              <div className="bg-gray-200 h-48 flex items-center justify-center">
                <svg
                  className="h-16 w-16 text-gray-400"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm16.5 2.5h-17v11h17v-11zM10 9l5 3-5 3V9z" />
                </svg>
              </div>
              <div className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Medium length headline
                </h3>
                <p className="text-gray-600 text-sm mb-4">
                  Lorem ipsum dolor sit amet et delectus accommodare his consul
                  copiosae legendos at vix ad putent delectus delicata usu.
                </p>
                <a
                  href="#"
                  className="text-sm text-blue-600 hover:text-blue-800 font-medium"
                >
                  Read more →
                </a>
              </div>
            </div>

            {/* Feature Card 2 */}
            <div className="bg-white rounded-lg shadow-sm overflow-hidden">
              <div className="bg-gray-200 h-48 flex items-center justify-center">
                <svg
                  className="h-16 w-16 text-gray-400"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm16.5 2.5h-17v11h17v-11zM10 9l5 3-5 3V9z" />
                </svg>
              </div>
              <div className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Medium length headline
                </h3>
                <p className="text-gray-600 text-sm mb-4">
                  Lorem ipsum dolor sit amet et delectus accommodare his consul
                  copiosae legendos at vix ad putent delectus delicata usu.
                </p>
                <a
                  href="#"
                  className="text-sm text-blue-600 hover:text-blue-800 font-medium"
                >
                  Read more →
                </a>
              </div>
            </div>

            {/* Feature Card 3 */}
            <div className="bg-white rounded-lg shadow-sm overflow-hidden">
              <div className="bg-gray-200 h-48 flex items-center justify-center">
                <svg
                  className="h-16 w-16 text-gray-400"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm16.5 2.5h-17v11h17v-11zM10 9l5 3-5 3V9z" />
                </svg>
              </div>
              <div className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Medium length headline
                </h3>
                <p className="text-gray-600 text-sm mb-4">
                  Lorem ipsum dolor sit amet et delectus accommodare his consul
                  copiosae legendos at vix ad putent delectus delicata usu.
                </p>
                <a
                  href="#"
                  className="text-sm text-blue-600 hover:text-blue-800 font-medium"
                >
                  Read more →
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Sign Up Form */}
        <section className="max-w-md mx-auto">
          <div className="bg-white rounded-lg shadow-sm p-8">
            <h2 className="text-2xl font-bold text-center text-gray-900 mb-6">
              Sign up form
            </h2>
            <form className="space-y-4">
              <div>
                <input
                  type="text"
                  placeholder="Name"
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                />
              </div>
              <div>
                <input
                  type="email"
                  placeholder="Email"
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                />
              </div>
              <div>
                <input
                  type="password"
                  placeholder="Password"
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-gray-900 text-white py-2 rounded-md font-medium hover:bg-gray-800 transition-colors"
              >
                Sign up
              </button>
              <p className="text-xs text-center text-gray-500 mt-4">
                By signing up, you agree to the{" "}
                <a href="#" className="text-blue-600 hover:underline">
                  Terms of Service
                </a>{" "}
                and{" "}
                <a href="#" className="text-blue-600 hover:underline">
                  Privacy Policy
                </a>
              </p>
            </form>
          </div>
        </section>
      </main>
    </div>
  );
}
