import Navbar from "./components/Navbar";
import Link from "next/link";

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center py-16 sm:py-20 px-4 bg-gradient-to-r from-orange-100 to-pink-100 flex-grow">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-800 mb-4">
          Welcome to Civic 360
        </h1>
        <p className="text-base sm:text-lg md:text-xl text-gray-600 mb-6 max-w-2xl">
          Join us in building a cleaner and greener Jharkhand. Together we can make a difference.
        </p>
        <Link href="/campaign">
          <button className="bg-green-600 text-white px-6 py-3 rounded-lg text-sm sm:text-base">
            Explore Campaign
          </button>
        </Link>
      </section>
    </div>
  );
}
