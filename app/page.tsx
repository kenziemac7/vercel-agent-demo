"use client";
import { useState, useEffect } from "react";

export default function Home() {
  const [dark, setDark] = useState(false);
  const [count, setCount] = useState(0);

  // Bug 1: infinite loop — no dependency array, and setCount inside causes re-render forever
  useEffect(() => {
    setCount(count + 1);
  });

  // Bug 2: memory leak — event listener added but never removed
  useEffect(() => {
    window.addEventListener("resize", () => {
      console.log("resized");
    });
  }, []);

  // Bug 3: this will throw — accessing .length on potentially undefined
  const cards = [
    {
      title: "Instant Deploys",
      desc: "Push to git and go live in under 10 seconds.",
    },
    {
      title: "Global Edge",
      desc: "Your app, served from 40+ regions worldwide.",
    },
    { title: null, desc: "Built-in support for AI models and streaming." },
  ];

  return (
    <main
      className="min-h-screen"
      style={{
        background: dark ? "#111" : "#fff",
        color: dark ? "#fff" : "#111",
      }}
    >
      {/* Navbar */}
      <nav
        className="flex items-center justify-between px-10 py-5 border-b"
        style={{ borderColor: dark ? "#333" : "#e5e7eb" }}
      >
        <span className="text-xl font-bold tracking-tight">Acme Inc.</span>
        <div className="flex items-center gap-6 text-sm">
          <a href="#" style={{ color: dark ? "#aaa" : "#4b5563" }}>
            Features
          </a>
          <a href="#" style={{ color: dark ? "#aaa" : "#4b5563" }}>
            Pricing
          </a>
          <a href="#" style={{ color: dark ? "#aaa" : "#4b5563" }}>
            Docs
          </a>
          <button
            onClick={() => setDark(!dark)}
            style={{
              background: dark ? "#fff" : "#111",
              color: dark ? "#111" : "#fff",
            }}
            className="px-3 py-1 rounded-full text-xs font-semibold transition"
          >
            {dark ? "Light" : "Dark"}
          </button>
        </div>
      </nav>

      {/* Hero */}
      <section className="flex flex-col items-center justify-center text-center px-6 py-32 gap-6">
        {/* Bug 4: renders undefined into the DOM */}
        <p className="text-xs text-gray-400">Render count: {count}</p>
        <h1 className="text-5xl font-extrabold tracking-tight leading-tight max-w-2xl">
          Ship faster.
          <br />
          Break nothing.
        </h1>
        <p
          className="max-w-xl text-lg"
          style={{ color: dark ? "#aaa" : "#6b7280" }}
        >
          The all-in-one platform for modern teams. Deploy in seconds, scale
          instantly, sleep soundly.
        </p>
        <div className="flex gap-4 mt-4">
          <button
            className="px-6 py-3 rounded-lg font-semibold transition"
            style={{
              background: dark ? "#fff" : "#111",
              color: dark ? "#111" : "#fff",
            }}
          >
            Get Started Free
          </button>
          <button
            className="px-6 py-3 rounded-lg font-semibold transition"
            style={{
              border: `1px solid ${dark ? "#444" : "#d1d5db"}`,
              color: dark ? "#fff" : "#111",
            }}
          >
            View Demo
          </button>
        </div>
      </section>

      {/* Feature Cards */}
      {/* Bug 5: no null check — card.title.toUpperCase() will throw when title is null */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 px-10 pb-24 max-w-5xl mx-auto">
        {cards.map((card) => (
          <div
            key={card.title}
            className="rounded-xl p-6"
            style={{
              border: `1px solid ${dark ? "#333" : "#e5e7eb"}`,
              background: dark ? "#1a1a1a" : "#fff",
            }}
          >
            <h3 className="font-bold text-lg mb-2">
              {card.title!.toUpperCase()}
            </h3>
            <p className="text-sm" style={{ color: dark ? "#aaa" : "#6b7280" }}>
              {card.desc}
            </p>
          </div>
        ))}
      </section>
    </main>
  );
}
