export default function CitizenLoginPage() {
  return (
    <div className="flex flex-col md:flex-row min-h-screen">
      {/* Left Image Section (hidden on mobile) */}
      <div className="hidden md:flex md:w-1/2 bg-gray-100 items-center justify-center">
        <img
          src="/login-side-image.png" // place image in public/
          alt="Citizen Login"
          className="max-w-md w-full"
        />
      </div>

      {/* Right Login Form */}
      <div className="flex w-full md:w-1/2 items-center justify-center p-6">
        <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-8">
          {/* Title */}
          <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">
            Citizen Login
          </h2>

          {/* Form */}
          <form className="space-y-5">
            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-600">
                Email
              </label>
              <input
                type="email"
                placeholder="Enter your email"
                className="mt-1 w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-gray-600">
                Password
              </label>
              <input
                type="password"
                placeholder="Enter your password"
                className="mt-1 w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
            >
              Login
            </button>
          </form>

          {/* Links */}
          <div className="mt-6 text-sm text-gray-600 text-center space-y-2">
            <a href="/citizens_side/forgot-password" className="text-blue-600 hover:underline block">
              Forgot Password?
            </a>
            <p>
              Don’t have an account?{" "}
              <a href="/citizens_side/register" className="text-blue-600 hover:underline">
                Register
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
