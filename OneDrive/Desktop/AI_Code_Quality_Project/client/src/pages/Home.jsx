import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="min-h-screen bg-white">
      
      {/* Navbar */}
      <nav className="border-b border-gray-200 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="h-20 flex items-center justify-between">
            
            <Link
              to="/"
              className="text-2xl font-bold text-blue-600"
            >
              AI Code Quality
            </Link>

            <div className="flex items-center gap-8">
              <Link
                to="/login"
                className="text-gray-700 font-medium hover:text-blue-600 transition"
              >
                Login
              </Link>

              <Link
                to="/signup"
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition"
              >
                Get Started
              </Link>
            </div>

          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="bg-gradient-to-b from-blue-50 to-white">
        <div className="max-w-5xl mx-auto px-6 py-24 text-center">

          <div className="inline-flex items-center bg-blue-100 text-blue-700 px-5 py-2 rounded-full font-semibold mb-8">
            🤖 AI-Powered Code Analysis
          </div>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 leading-tight">
            Write Better Code.
            <br />
            <span className="text-blue-600">
              Ship With Confidence.
            </span>
          </h1>

          <p className="max-w-3xl mx-auto mt-8 text-lg md:text-xl text-gray-600 leading-relaxed">
            Automatically review your code, detect bugs and security
            issues, generate test cases, and create documentation using AI.
          </p>

          {/* Buttons */}
          <div className="mt-10 flex flex-col sm:flex-row justify-center items-center gap-4">

            <Link
              to="/signup"
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg text-lg font-semibold transition shadow-md"
            >
              Start Free →
            </Link>

            <Link
              to="/login"
              className="border-2 border-blue-600 text-blue-600 hover:bg-blue-50 px-8 py-4 rounded-lg text-lg font-semibold transition"
            >
              Login
            </Link>

          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-gray-50 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

            {/* Code Review */}
            <div className="bg-white border border-gray-200 rounded-2xl p-7 text-center shadow-sm hover:shadow-md transition">
              <div className="text-4xl mb-5">
                🔍
              </div>

              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Code Review
              </h3>

              <p className="text-gray-600 leading-relaxed">
                Automatically analyze your code quality and identify
                potential improvements.
              </p>
            </div>

            {/* Security */}
            <div className="bg-white border border-gray-200 rounded-2xl p-7 text-center shadow-sm hover:shadow-md transition">
              <div className="text-4xl mb-5">
                🛡️
              </div>

              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Security
              </h3>

              <p className="text-gray-600 leading-relaxed">
                Detect security vulnerabilities and potential risks in
                your code.
              </p>
            </div>

            {/* Test Generation */}
            <div className="bg-white border border-gray-200 rounded-2xl p-7 text-center shadow-sm hover:shadow-md transition">
              <div className="text-4xl mb-5">
                🧪
              </div>

              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Test Generation
              </h3>

              <p className="text-gray-600 leading-relaxed">
                Generate useful test cases automatically with AI.
              </p>
            </div>

            {/* Documentation */}
            <div className="bg-white border border-gray-200 rounded-2xl p-7 text-center shadow-sm hover:shadow-md transition">
              <div className="text-4xl mb-5">
                📚
              </div>

              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Documentation
              </h3>

              <p className="text-gray-600 leading-relaxed">
                Generate clear and useful documentation automatically.
              </p>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}

export default Home;