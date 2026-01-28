export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-linear-to-br from-blue-600 to-purple-700 text-white p-8">
      <div className="bg-white/10 backdrop-blur-md p-10 rounded-2xl shadow-xl max-w-md w-full text-center">
        <h1 className="text-4xl font-bold mb-4">Welcome! 👋</h1>
        <p className="text-lg opacity-90 mb-6">
          Your Next.js project is set up correctly.
        </p>

        <button className="px-6 py-3 bg-white text-purple-700 font-semibold rounded-xl shadow hover:bg-gray-200 transition">
          Get Started
        </button>
      </div>
    </div>
  );
}
