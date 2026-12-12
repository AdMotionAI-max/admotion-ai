
"use client";

import { useState } from "react";

export default function IdeaGenerator() {
  const [product, setProduct] = useState("");
  const [features, setFeatures] = useState("");
  const [audience, setAudience] = useState("");
  const [platform, setPlatform] = useState("TikTok");

  const [ideas, setIdeas] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function generateIdeas() {
    if (loading) return;

    if (!product.trim()) {
      setError("Please enter your product name.");
      return;
    }

    setLoading(true);
    setError("");
    setIdeas("");

    try {
      const response = await fetch("/api/generate-ideas", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          product: product.trim(),
          features: features.trim(),
          audience: audience.trim(),
          platform,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to generate ideas.");
      }

      setIdeas(data.ideas || "");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  async function copyIdeas() {
    if (!ideas) return;

    try {
      await navigator.clipboard.writeText(ideas);
    } catch {
      setError("Unable to copy. Please select and copy the text manually.");
    }
  }

  function downloadIdeas() {
    if (!ideas) return;

    const blob = new Blob([ideas], {
      type: "text/plain;charset=utf-8",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "AdMotionAI-Advertisement-Ideas.txt";
    link.click();

    URL.revokeObjectURL(url);
  }

  return (
    <main className="min-h-screen bg-[#080b18] px-4 py-12 text-white">
      <div className="mx-auto max-w-6xl">

        <header className="mb-10 text-center">
          <div className="mb-4 inline-flex rounded-full border border-purple-400/30 bg-purple-500/10 px-4 py-2 text-sm text-purple-300">
            ✨ AdMotionAI Creative Studio
          </div>

          <h1 className="text-4xl font-bold tracking-tight md:text-5xl">
            AI Product Advertisement Ideas
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-gray-400">
            Turn any product into creative advertising concepts,
            attention-grabbing hooks and social media captions.
          </p>
        </header>

        <div className="grid gap-8 lg:grid-cols-2">

          {/* Input panel */}
          <section className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 shadow-2xl md:p-8">

            <h2 className="mb-6 text-xl font-semibold">
              Tell us about your product
            </h2>

            <div className="space-y-6">

              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Product Name *
                </label>

                <input
                  value={product}
                  onChange={(e) => setProduct(e.target.value)}
                  maxLength={120}
                  placeholder="Example: Wireless Headphones"
                  className="w-full rounded-xl border border-white/10 bg-[#111629] p-4 text-sm outline-none focus:border-purple-400"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Product Features (Optional)
                </label>

                <textarea
                  value={features}
                  onChange={(e) => setFeatures(e.target.value)}
                  maxLength={500}
                  rows={3}
                  placeholder="Example: Noise cancellation, Bluetooth connectivity, comfortable design..."
                  className="w-full rounded-xl border border-white/10 bg-[#111629] p-4 text-sm outline-none focus:border-purple-400"
                />

                <p className="mt-1 text-right text-xs text-gray-500">
                  {features.length}/500
                </p>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Target Audience (Optional)
                </label>

                <input
                  value={audience}
                  onChange={(e) => setAudience(e.target.value)}
                  maxLength={200}
                  placeholder="Example: Students, professionals, gamers"
                  className="w-full rounded-xl border border-white/10 bg-[#111629] p-4 text-sm outline-none focus:border-purple-400"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Advertising Platform
                </label>

                <select
                  value={platform}
                  onChange={(e) => setPlatform(e.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-[#111629] p-4 text-sm outline-none focus:border-purple-400"
                >
                  <option value="TikTok">TikTok</option>
                  <option value="Instagram Reels">Instagram Reels</option>
                  <option value="YouTube Shorts">YouTube Shorts</option>
                  <option value="Facebook Ads">Facebook Ads</option>
                  <option value="YouTube Commercial">YouTube Commercial</option>
                </select>
              </div>

            </div>

            {error && (
              <div className="mt-5 rounded-xl border border-red-400/30 bg-red-500/10 p-4 text-sm text-red-300">
                {error}
              </div>
            )}

            <button
              type="button"
              onClick={generateIdeas}
              disabled={loading}
              className="mt-8 w-full rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 py-4 font-bold shadow-lg shadow-purple-900/30 transition hover:scale-[1.01] hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading
                ? "⏳ Creating your ideas..."
                : "✨ Generate Advertisement Ideas"}
            </button>

            <p className="mt-3 text-center text-xs text-gray-500">
              Powered by AI · Create original advertising concepts
            </p>

          </section>

          {/* Results panel */}
          <section className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 shadow-2xl md:p-8">

            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-xl font-semibold">
                Your Creative Ideas
              </h2>

              {ideas && (
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={copyIdeas}
                    className="rounded-lg border border-white/10 px-3 py-2 text-xs text-gray-300 hover:bg-white/10"
                  >
                    Copy
                  </button>

                  <button
                    type="button"
                    onClick={downloadIdeas}
                    className="rounded-lg border border-purple-400/30 bg-purple-500/10 px-3 py-2 text-xs text-purple-300 hover:bg-purple-500/20"
                  >
                    Download
                  </button>
                </div>
              )}
            </div>

            <div className="min-h-[500px] rounded-2xl border border-white/10 bg-[#050814] p-5">

              {loading ? (
                <div className="flex min-h-[450px] flex-col items-center justify-center text-center">
                  <div className="mb-5 animate-spin text-5xl">
                    ✨
                  </div>

                  <h3 className="font-semibold">
                    Creating your advertisement ideas...
                  </h3>

                  <p className="mt-2 text-sm text-gray-500">
                    Our AI is developing creative concepts for your product.
                  </p>
                </div>
              ) : ideas ? (
                <div className="whitespace-pre-wrap text-sm leading-7 text-gray-300">
                  {ideas}
                </div>
              ) : (
                <div className="flex min-h-[450px] flex-col items-center justify-center text-center">
                  <div className="mb-5 text-6xl">
                    💡
                  </div>

                  <h3 className="font-semibold">
                    Your ideas will appear here
                  </h3>

                  <p className="mt-2 max-w-sm text-sm text-gray-500">
                    Enter your product details and generate
                    creative advertising ideas in seconds.
                  </p>
                </div>
              )}

            </div>

            {ideas && (
              <button
                type="button"
                onClick={() => {
                  const params = new URLSearchParams({
                    product,
                    features,
                    audience,
                    platform,
                    concept: ideas,
                  });

                  window.location.href =
                    `/script-generator?${params.toString()}`;
                }}
                className="mt-5 w-full rounded-xl bg-gradient-to-r from-purple-600 to-pink-500 py-4 font-bold text-white transition hover:scale-[1.01]"
              >
                ✨ Use Recommended Idea in Script Generator →
              </button>
            )}

            {ideas && (
              <button
                type="button"
                onClick={generateIdeas}
                disabled={loading}
                className="mt-5 w-full rounded-xl border border-purple-400/30 bg-purple-500/10 py-3 text-sm font-semibold text-purple-300 transition hover:bg-purple-500/20"
              >
                🔄 Generate New Ideas
              </button>
            )}

          </section>

        </div>

        <footer className="mt-10 text-center text-sm text-gray-500">
          Creative advertising made easier · AdMotionAI
        </footer>

      </div>
    </main>
  );
}
