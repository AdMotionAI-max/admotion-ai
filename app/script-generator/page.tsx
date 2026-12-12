
"use client";
import { useState, useEffect } from "react";

export default function ScriptGenerator() {
  const [product, setProduct] = useState("");
  const [features, setFeatures] = useState("");
  const [audience, setAudience] = useState("");
  const [platform, setPlatform] = useState("TikTok");
  const [tone, setTone] = useState("Professional");
  const [duration, setDuration] = useState("30 seconds");
  const [creativeDirection, setCreativeDirection] = useState("");
  const [script, setScript] = useState("");
  const [loading, setLoading] = useState(false);
    useEffect(() => {
    const params = new URLSearchParams(window.location.search);

    const receivedProduct = params.get("product");
    const receivedFeatures = params.get("features");
    const receivedAudience = params.get("audience");
    const receivedPlatform = params.get("platform");
    const receivedConcept = params.get("concept");

    if (receivedProduct) {
      setProduct(receivedProduct);
    }

    if (receivedAudience) {
      setAudience(receivedAudience);
    }

    const validPlatforms = [
      "TikTok",
      "Instagram Reels",
      "YouTube Shorts",
      "Facebook Ads",
      "YouTube Commercial",
    ];

    if (
      receivedPlatform &&
      validPlatforms.includes(receivedPlatform)
    ) {
      setPlatform(receivedPlatform);
    }

    const combinedFeatures = [
      receivedFeatures,
      receivedConcept
        ? "Advertising ideas and creative direction:\n" +
          receivedConcept.slice(0, 350)
        : "",
    ]
      .filter(Boolean)
      .join("\n\n")
      .slice(0, 500);

    if (combinedFeatures) {
      setFeatures(combinedFeatures);
    }
  }, []);
  const [ideaLoaded, setIdeaLoaded] = useState(false);

  // Receive information from the Idea Generator
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);

    const receivedProduct = params.get("product");
    const receivedFeatures = params.get("features");
    const receivedAudience = params.get("audience");
    const receivedPlatform = params.get("platform");
    const receivedConcept = params.get("concept");

    if (receivedProduct) setProduct(receivedProduct);
    if (receivedFeatures) setFeatures(receivedFeatures);
    if (receivedAudience) setAudience(receivedAudience);

    const allowedPlatforms = [
      "TikTok",
      "Instagram Reels",
      "YouTube Shorts",
      "Facebook Ads",
      "YouTube Commercial",
    ];

    if (
      receivedPlatform &&
      allowedPlatforms.includes(receivedPlatform)
    ) {
      setPlatform(receivedPlatform);
    }

    if (receivedConcept) {
      setCreativeDirection(receivedConcept);
    }

    if (
      receivedProduct ||
      receivedFeatures ||
      receivedAudience ||
      receivedConcept
    ) {
      setIdeaLoaded(true);
    }
  }, []);

  async function generateScript() {
    if (!product.trim()) {
      setScript("Please enter your product or service name first.");
      return;
    }

    if (loading) return;

    setLoading(true);
    setScript("✨ Creating your AI advertisement script...");

    try {
      const combinedFeatures = [
        features.trim(),
        creativeDirection.trim()
          ? "Creative direction: " + creativeDirection.trim()
          : "",
      ]
        .filter(Boolean)
        .join("\n")
        .slice(0, 500);

      const response = await fetch("/api/generate-script", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          product: product.trim(),
          features: combinedFeatures,
          audience: audience.trim(),
          platform,
          tone,
          duration,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Script generation failed.");
      }

      if (!data.script) {
        throw new Error("AI returned an empty script. Please try again.");
      }

      setScript(data.script);
    } catch (error) {
      console.error("Script generation error:", error);

      setScript(
        error instanceof Error
          ? `❌ ${error.message}`
          : "❌ Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  async function copyScript() {
    try {
      await navigator.clipboard.writeText(script);
      alert("Script copied successfully!");
    } catch {
      alert("Copy failed. Please select and copy the script manually.");
    }
  }

  function downloadScript() {
    const blob = new Blob([script], {
      type: "text/plain;charset=utf-8",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "AdMotionAI-Advertisement-Script.txt";

    document.body.appendChild(link);
    link.click();

    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  const scriptReady =
    script &&
    !loading &&
    !script.startsWith("❌") &&
    !script.startsWith("Please enter") &&
    !script.startsWith("✨ Creating");

  return (
    <main className="min-h-screen bg-[#080817] px-5 py-10 text-white">
      <div className="mx-auto max-w-4xl">

        {/* Navigation */}
        <nav className="mb-12 flex items-center justify-between">
          <a href="/" className="text-2xl font-extrabold">
            AdMotion<span className="text-purple-400">AI</span>
          </a>

          <a
            href="/idea-generator"
            className="text-sm text-purple-300 hover:text-white"
          >
            AI Idea Generator
          </a>
        </nav>

        {/* Header */}
        <header className="mb-10 text-center">
          <p className="mb-3 font-semibold text-purple-400">
            ✨ FREE AI AD SCRIPT TOOL
          </p>

          <h1 className="text-4xl font-extrabold md:text-5xl">
            Free Ad Script Generator
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-gray-400">
            Turn your product details and creative ideas into
            promotional video scripts for TikTok, Instagram,
            YouTube and Facebook.
          </p>
        </header>

        {/* Generator Form */}
        <section className="rounded-3xl border border-white/10 bg-[#111126] p-6 md:p-9">

          {ideaLoaded && (
            <div className="mb-6 rounded-xl border border-purple-400/30 bg-purple-500/10 p-4 text-sm text-purple-200">
              <strong>✨ Idea successfully transferred!</strong>
              <p className="mt-1 text-gray-300">
                Your product information and creative direction
                have been filled in automatically. You can edit them.
              </p>
            </div>
          )}

          {/* Product Name */}
          <div className="mb-6">
            <label className="mb-3 block font-semibold">
              Product or Service Name
            </label>

            <input
              value={product}
              onChange={(e) => setProduct(e.target.value)}
              placeholder="Example: Wireless Bluetooth Headphones"
              maxLength={120}
              className="w-full rounded-xl border border-white/10 bg-[#080817] p-4 outline-none focus:border-purple-500"
            />
          </div>

          {/* Target Audience */}
          <div className="mb-6">
            <label className="mb-3 block font-semibold">
              Target Audience (Optional)
            </label>

            <input
              value={audience}
              onChange={(e) => setAudience(e.target.value)}
              placeholder="Example: Students, professionals, online shoppers"
              maxLength={200}
              className="w-full rounded-xl border border-white/10 bg-[#080817] p-4 outline-none focus:border-purple-500"
            />
          </div>

          {/* Product Features */}
          <div className="mb-6">
            <label className="mb-3 block font-semibold">
              Product Features (Optional)
            </label>

            <textarea
              value={features}
              onChange={(e) => setFeatures(e.target.value)}
              placeholder="Example: Bluetooth 5.3, 20-hour battery, lightweight design..."
              maxLength={500}
              rows={3}
              className="w-full rounded-xl border border-white/10 bg-[#080817] p-4 outline-none focus:border-purple-500"
            />
          </div>

          {/* Transferred Creative Direction */}
          {creativeDirection && (
            <div className="mb-6">
              <label className="mb-3 block font-semibold text-purple-300">
                ✨ Creative Direction from Idea Generator
              </label>

              <textarea
                value={creativeDirection}
                onChange={(e) => setCreativeDirection(e.target.value)}
                rows={5}
                className="w-full rounded-xl border border-purple-400/30 bg-[#080817] p-4 text-sm leading-6 text-gray-200 outline-none focus:border-purple-500"
              />

              <p className="mt-2 text-xs text-gray-500">
                This direction will guide your advertisement script.
              </p>
            </div>
          )}

          {/* Platform and Style */}
          <div className="mb-6 grid gap-5 md:grid-cols-2">

            <div>
              <label className="mb-3 block font-semibold">
                Social Media Platform
              </label>

              <select
                value={platform}
                onChange={(e) => setPlatform(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-[#080817] p-4"
              >
                <option>TikTok</option>
                <option>Instagram Reels</option>
                <option>YouTube Shorts</option>
                <option>Facebook Ads</option>
                <option>YouTube Commercial</option>
              </select>
            </div>

            <div>
              <label className="mb-3 block font-semibold">
                Advertisement Style
              </label>

              <select
                value={tone}
                onChange={(e) => setTone(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-[#080817] p-4"
              >
                <option>Professional</option>
                <option>Funny</option>
                <option>Luxury</option>
                <option>Exciting</option>
                <option>Friendly</option>
              </select>
            </div>

          </div>

          {/* Video Duration */}
          <div className="mb-8">
            <label className="mb-3 block font-semibold">
              Video Duration
            </label>

            <select
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-[#080817] p-4"
            >
              <option>15 seconds</option>
              <option>30 seconds</option>
              <option>60 seconds</option>
            </select>
          </div>

          {/* Generate Button */}
          <button
            onClick={generateScript}
            disabled={loading}
            className="w-full rounded-xl bg-gradient-to-r from-purple-600 to-pink-500 p-4 font-bold transition hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading
              ? "✨ Generating AI Script..."
              : "✨ Generate My Ad Script"}
          </button>

          {/* Generated Script */}
          {script && (
            <div className="mt-8">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-xl font-bold">
                  Your Advertisement Script
                </h2>

                {scriptReady && (
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={copyScript}
                      className="rounded-lg border border-purple-400/40 px-4 py-2 text-sm text-purple-300 hover:bg-purple-500/10"
                    >
                      📋 Copy Script
                    </button>

                    <button
                      onClick={downloadScript}
                      className="rounded-lg border border-white/20 px-4 py-2 text-sm text-white hover:bg-white/10"
                    >
                      ⬇ Download
                    </button>

                    <button
                      onClick={generateScript}
                      disabled={loading}
                      className="rounded-lg border border-purple-400/40 px-4 py-2 text-sm text-white hover:bg-purple-500/20 disabled:opacity-50"
                    >
                      🔄 Regenerate
                    </button>
                  </div>
                )}
              </div>

              <pre className="whitespace-pre-wrap rounded-2xl border border-white/10 bg-[#080817] p-5 text-sm leading-7 text-gray-200">
                {script}
              </pre>
            </div>
          )}

        </section>

        {/* Footer */}
        <footer className="mt-10 text-center text-sm text-gray-500">
          AdMotionAI · Free Creative Tools
        </footer>

      </div>
    </main>
  );
}
