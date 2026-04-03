export default function Home() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-10 py-5 border-b border-gray-200">
        <span className="text-xl font-bold tracking-tight">Acme Inc.</span>
        <div className="flex gap-6 text-sm text-gray-600">
          <a href="#">Features</a>
          <a href="#">Pricing</a>
          <a href="#">Docs</a>
        </div>
      </nav>

      {/* Hero */}
      <section className="flex flex-col items-center justify-center text-center px-6 py-32 gap-6">
        <h1 className="text-5xl font-extrabold tracking-tight leading-tight max-w-2xl">
          Ship faster.
          <br />
          Break nothing.
        </h1>
        <p className="text-lg text-gray-500 max-w-xl">
          The all-in-one platform for modern teams. Deploy in seconds, scale
          instantly, sleep soundly.
        </p>
        <div className="flex gap-4 mt-4">
          <button className="bg-black text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-800 transition">
            Get Started Free
          </button>
          <button className="border border-gray-300 px-6 py-3 rounded-lg font-semibold hover:bg-gray-50 transition">
            View Demo
          </button>
        </div>
      </section>

      {/* Feature Cards */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 px-10 pb-24 max-w-5xl mx-auto">
        {[
          {
            title: "Instant Deploys",
            desc: "Push to git and go live in under 10 seconds.",
          },
          {
            title: "Global Edge",
            desc: "Your app, served from 40+ regions worldwide.",
          },
          {
            title: "AI-Ready",
            desc: "Built-in support for AI models and streaming.",
          },
        ].map((card) => (
          <div
            key={card.title}
            className="border border-gray-200 rounded-xl p-6"
          >
            <h3 className="font-bold text-lg mb-2">{card.title}</h3>
            <p className="text-gray-500 text-sm">{card.desc}</p>
          </div>
        ))}
      </section>
    </main>
  );
}
