
"use client";

import { useEffect, useState } from "react";

export default function VideoGenerator() {
  const [mode, setMode] = useState<"image" | "text">("image");
  const [prompt, setPrompt] = useState("");
  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState("");
  const [ratio, setRatio] = useState("9:16");
  const [error, setError] = useState("");
  const [videoUrl, setVideoUrl] = useState("");

  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  function handleImage(file?: File) {
    if (!file) return;

    const allowedTypes = [
      "image/png",
      "image/jpeg",
      "image/webp",
    ];

    if (!allowedTypes.includes(file.type)) {
      setError("Please upload a PNG, JPG or WEBP image.");
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      setError("Please choose an image smaller than 10 MB.");
      return;
    }

    if (preview) URL.revokeObjectURL(preview);

    setError("");
    setImage(file);
    setPreview(URL.createObjectURL(file));
  }

  function removeImage() {
    if (preview) URL.revokeObjectURL(preview);
    setImage(null);
    setPreview("");
  }

  function handleGenerate() {
    setError("");

    if (mode === "image" && !image) {
      setError("Please upload a product image first.");
      return;
    }

    if (!prompt.trim()) {
      setError("Please describe the video you want.");
      return;
    }

    // Video generation is temporarily disabled.
    // This prevents paid API requests while we build the platform.
    setError(
      "Our AI Video Engine is currently in testing. Your video settings are ready, and video generation will be available after testing is complete. Please try our AI Script Generator in the meantime."
    );
  }

  return (
    <main className="min-h-screen bg-[#080b18] px-4 py-12 text-white">
      <div className="mx-auto max-w-6xl">

        {/* Header */}
        <header className="mb-10 text-center">
          <div className="mb-4 inline-flex rounded-full border border-purple-400/30 bg-purple-500/10 px-4 py-2 text-sm text-purple-300">
            ✨ AdMotionAI Video Studio
          </div>

          <h1 className="text-4xl font-bold tracking-tight md:text-5xl">
            Create Stunning AI Videos
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-gray-400">
            Turn your product photos and creative ideas into
            engaging advertisements for social media.
          </p>
        </header>

        {/* Engine notice */}
        <div className="mb-8 flex flex-col gap-3 rounded-2xl border border-amber-400/20 bg-amber-400/[0.06] p-5 sm:flex-row sm:items-center">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-amber-400/10 text-2xl">
            🛠️
          </div>

          <div>
            <h2 className="font-semibold text-amber-200">
              AI Video Engine — Testing Phase
            </h2>
            <p className="mt-1 text-sm leading-6 text-gray-400">
              You can prepare your video ideas and upload product
              images. Video generation is temporarily unavailable
              while we complete testing.
            </p>
          </div>

          <div className="sm:ml-auto">
            <span className="inline-flex rounded-full border border-amber-400/30 px-3 py-1 text-xs font-semibold text-amber-300">
              Testing
            </span>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">

          {/* Creation panel */}
          <section className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 shadow-2xl md:p-8">

            <h2 className="mb-5 text-xl font-semibold">
              1. Choose your creation method
            </h2>

            <div className="grid grid-cols-2 gap-3">

              <button
                type="button"
                onClick={() => {
                  setMode("image");
                  setError("");
                }}
                className={`rounded-xl border p-4 text-left transition ${
                  mode === "image"
                    ? "border-purple-400 bg-purple-500/15"
                    : "border-white/10 bg-white/[0.03] hover:bg-white/[0.07]"
                }`}
              >
                <div className="mb-2 text-2xl">🖼️</div>
                <div className="font-semibold">Image to Video</div>
                <p className="mt-1 text-xs text-gray-400">
                  Animate your product photo
                </p>
              </button>

              <button
                type="button"
                onClick={() => {
                  setMode("text");
                  setError("");
                }}
                className={`rounded-xl border p-4 text-left transition ${
                  mode === "text"
                    ? "border-purple-400 bg-purple-500/15"
                    : "border-white/10 bg-white/[0.03] hover:bg-white/[0.07]"
                }`}
              >
                <div className="mb-2 text-2xl">✍️</div>
                <div className="font-semibold">Text to Video</div>
                <p className="mt-1 text-xs text-gray-400">
                  Create from your imagination
                </p>
              </button>

            </div>

            {/* Image upload */}
            {mode === "image" && (
              <div className="mt-8">
                <h2 className="mb-3 font-semibold">
                  2. Upload your product image
                </h2>

                <label className="flex min-h-52 cursor-pointer flex-col items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed border-purple-400/40 bg-purple-500/[0.05] p-5 text-center transition hover:bg-purple-500/10">

                  {preview ? (
                    <img
                      src={preview}
                      alt="Product preview"
                      className="max-h-64 rounded-xl object-contain"
                    />
                  ) : (
                    <>
                      <span className="mb-3 text-4xl">☁️</span>
                      <span className="font-semibold">
                        Click to upload your image
                      </span>
                      <span className="mt-2 text-sm text-gray-400">
                        PNG, JPG or WEBP · Maximum 10 MB
                      </span>
                    </>
                  )}

                  <input
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    className="hidden"
                    onChange={(e) =>
                      handleImage(e.target.files?.[0])
                    }
                  />
                </label>

                {image && (
                  <div className="mt-3 flex items-center justify-between gap-3">
                    <p className="min-w-0 truncate text-sm text-green-400">
                      ✓ {image.name}
                    </p>

                    <button
                      type="button"
                      onClick={removeImage}
                      className="shrink-0 text-sm text-red-400 hover:text-red-300"
                    >
                      Remove
                    </button>
                  </div>
                )}

                <p className="mt-2 text-xs text-gray-500">
                  Upload a clear product photo for better creative results.
                </p>
              </div>
            )}

            {/* Prompt */}
            <div className="mt-8">
              <h2 className="mb-3 font-semibold">
                {mode === "image" ? "3." : "2."} Describe your video
              </h2>

              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder={
                  mode === "image"
                    ? "Example: Create a cinematic advertisement showing these headphones rotating slowly in a premium studio with dramatic lighting..."
                    : "Example: Create a cinematic advertisement for wireless headphones in a modern student study space..."
                }
                maxLength={1000}
                rows={5}
                className="w-full rounded-xl border border-white/10 bg-[#111629] p-4 text-sm text-white outline-none transition placeholder:text-gray-500 focus:border-purple-400"
              />

              <div className="mt-2 text-right text-xs text-gray-500">
                {prompt.length}/1000 characters
              </div>
            </div>

            {/* Settings */}
            <div className="mt-8 grid gap-5 sm:grid-cols-2">

              <div>
                <label className="mb-3 block font-semibold">
                  Video format
                </label>

                <select
                  value={ratio}
                  onChange={(e) => setRatio(e.target.value)}
                  disabled={mode === "image"}
                  className="w-full rounded-xl border border-white/10 bg-[#111629] p-3 text-sm outline-none focus:border-purple-400 disabled:opacity-50"
                >
                  <option value="9:16">9:16 · TikTok / Reels</option>
                  <option value="16:9">16:9 · YouTube</option>
                  <option value="1:1">1:1 · Instagram</option>
                </select>
              </div>

              <div>
                <label className="mb-3 block font-semibold">
                  Video duration
                </label>

                <div className="rounded-xl border border-white/10 bg-[#111629] p-3 text-sm text-gray-300">
                  5 seconds · Initial version
                </div>
              </div>

            </div>

            {/* Error */}
            {error && (
              <div className="mt-6 rounded-xl border border-amber-400/30 bg-amber-500/10 p-4 text-sm leading-6 text-amber-200">
                <div className="mb-1 font-semibold">
                  ℹ️ Video generation unavailable
                </div>
                {error}
              </div>
            )}

            {/* Generate */}
            <button
              type="button"
              onClick={handleGenerate}
              className="mt-8 w-full rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 py-4 font-bold shadow-lg shadow-purple-900/30 transition hover:scale-[1.01] hover:opacity-90"
            >
              ✨ Prepare My AI Video
            </button>

            <p className="mt-3 text-center text-xs text-gray-500">
              Video generation is temporarily disabled during testing.
              No video-generation credits are used.
            </p>

          </section>

          {/* Preview panel */}
          <aside className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 md:p-8">

            <h2 className="mb-5 text-xl font-semibold">
              Your video preview
            </h2>

            <div className="flex min-h-[420px] items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-[#050814] p-4">

              {videoUrl ? (
                <video
                  src={videoUrl}
                  controls
                  playsInline
                  className="max-h-[520px] w-full rounded-xl"
                />
              ) : (
                <div className="text-center">
                  <div className="mb-5 text-6xl">🎬</div>

                  <h3 className="font-semibold">
                    Your creation starts here
                  </h3>

                  <p className="mt-2 text-sm text-gray-500">
                    Your generated video will appear here
                    when the AI engine becomes available.
                  </p>
                </div>
              )}

            </div>

            <div className="mt-6 space-y-4">

              <div className="flex justify-between gap-3 text-sm">
                <span className="text-gray-400">
                  Creation method
                </span>
                <span>
                  {mode === "image" ? "Image to Video" : "Text to Video"}
                </span>
              </div>

              <div className="flex justify-between gap-3 text-sm">
                <span className="text-gray-400">
                  Aspect ratio
                </span>
                <span>
                  {mode === "image" ? "Image-based" : ratio}
                </span>
              </div>

              <div className="flex justify-between gap-3 text-sm">
                <span className="text-gray-400">
                  Duration
                </span>
                <span>5 seconds</span>
              </div>

              <div className="flex justify-between gap-3 text-sm">
                <span className="text-gray-400">
                  Engine status
                </span>
                <span className="text-amber-300">
                  Testing
                </span>
              </div>

            </div>

            <a
              href="/script-generator"
              className="mt-7 block rounded-xl border border-purple-400/30 bg-purple-500/10 p-4 text-center text-sm font-semibold text-purple-300 transition hover:bg-purple-500/20"
            >
              ✨ Try AI Script Generator
            </a>

          </aside>

        </div>

        <footer className="mt-10 text-center text-sm text-gray-500">
          Made for creators, entrepreneurs and growing businesses
          <br />
          © AdMotionAI
        </footer>

      </div>
    </main>
  );
}
