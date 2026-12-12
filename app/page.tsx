
"use client";

import { useState } from "react";
import type { FormEvent } from "react";

export default function Home() {
  const [mode, setMode] = useState("image");
  const [image, setImage] = useState<string | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [prompt, setPrompt] = useState("");
  const [product, setProduct] = useState("");
  const [style, setStyle] = useState("Cinematic");
  const [ratio, setRatio] = useState("9:16");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  function handleImage(file?: File) {
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setStatus("Please upload an image file.");
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      setStatus("Image must be smaller than 10 MB.");
      return;
    }

    setImage(URL.createObjectURL(file));
    setImageFile(file);
    setStatus("");
  }

  function fileToBase64(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();

      reader.onload = () => {
        if (typeof reader.result === "string") {
          resolve(reader.result);
        } else {
          reject(new Error("Could not read the image."));
        }
      };

      reader.onerror = () => reject(new Error("Image upload failed."));
      reader.readAsDataURL(file);
    });
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (loading) return;

    if (!prompt.trim()) {
      setStatus("Please enter a video description.");
      return;
    }

    if (mode === "image" && !imageFile) {
      setStatus("Please upload a product image.");
      return;
    }

    setLoading(true);
    setStatus("Sending your video brief...");

    try {
      let imageData: string | null = null;

      if (mode === "image" && imageFile) {
        imageData = await fileToBase64(imageFile);
      }

      const response = await fetch("/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          mode,
          productName: product,
          prompt,
          style,
          aspectRatio: ratio,
          image: imageData,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Something went wrong.");
      }

      setStatus(
        data.message || "Your video brief was successfully received!"
      );
    } catch (error) {
      setStatus(
        error instanceof Error
          ? error.message
          : "Unable to connect to the server."
      );
    } finally {
      setLoading(false);
    }
  }

  function removeImage() {
    if (image) {
      URL.revokeObjectURL(image);
    }
    setImage(null);
    setImageFile(null);
  }

  return (
    <main className="min-h-screen bg-[#080817] text-white">
      <nav className="flex items-center justify-between border-b border-white/10 px-6 py-5 md:px-12">
        <a href="/" className="text-2xl font-extrabold">
          AdMotion<span className="text-purple-400">AI</span>
        </a>
        <span className="rounded-full border border-purple-400/30 px-4 py-2 text-sm text-purple-300">
          Free AI Studio
        </span>
      </nav>

      <section className="mx-auto max-w-5xl px-5 py-14">
        <div className="mb-10 text-center">
          <p className="mb-4 text-sm font-semibold text-purple-400">
            ✨ AI VIDEO CREATION STUDIO
          </p>

          <h1 className="text-4xl font-extrabold md:text-6xl">
            Create Amazing
            <span className="block bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              AI Product Videos
            </span>
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-gray-400">
            Turn your ideas and product images into engaging
            advertisements for your business and social media.
          </p>

<div className="mt-7 flex flex-wrap justify-center gap-4">
  <a
    href="/script-generator"
    className="rounded-xl bg-gradient-to-r from-purple-600 to-pink-500 px-7 py-3 font-bold transition hover:scale-105"
  >
    ✨ Try Free Ad Script Generator
  </a>
</div>

        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-3xl border border-white/10 bg-[#111126] p-6 shadow-2xl md:p-9"
        >
          <h2 className="mb-5 text-xl font-bold">
            Choose Your Creation Mode
          </h2>

          <div className="mb-8 grid gap-4 md:grid-cols-2">
            <button
              type="button"
              onClick={() => {
                setMode("image");
                setStatus("");
              }}
              className={`rounded-2xl border p-5 text-left transition ${
                mode === "image"
                  ? "border-purple-500 bg-purple-500/15"
                  : "border-white/10 bg-white/5"
              }`}
            >
              <div className="mb-3 text-3xl">🖼️</div>
              <h3 className="font-bold">Image to Video</h3>
              <p className="mt-2 text-sm text-gray-400">
                Upload a product photo and animate it.
              </p>
            </button>

            <button
              type="button"
              onClick={() => {
                setMode("text");
                setStatus("");
              }}
              className={`rounded-2xl border p-5 text-left transition ${
                mode === "text"
                  ? "border-purple-500 bg-purple-500/15"
                  : "border-white/10 bg-white/5"
              }`}
            >
              <div className="mb-3 text-3xl">✍️</div>
              <h3 className="font-bold">Text to Video</h3>
              <p className="mt-2 text-sm text-gray-400">
                Describe your idea and create a video.
              </p>
            </button>
          </div>

          {mode === "image" && (
            <div className="mb-7">
              <label className="mb-3 block font-semibold">
                Upload Product Image
              </label>

              <label className="flex min-h-48 cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-purple-500/40 bg-purple-500/5 p-5 text-center hover:bg-purple-500/10">
                {image ? (
                  <img
                    src={image}
                    alt="Product preview"
                    className="max-h-56 rounded-xl object-contain"
                  />
                ) : (
                  <>
                    <span className="mb-3 text-4xl">📤</span>
                    <span className="font-semibold">
                      Click to upload product image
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
                  onChange={(e) => handleImage(e.target.files?.[0])}
                />
              </label>

              {image && (
                <button
                  type="button"
                  onClick={removeImage}
                  className="mt-3 text-sm text-red-400"
                >
                  Remove image
                </button>
              )}
            </div>
          )}

          <div className="mb-7">
            <label className="mb-3 block font-semibold">
              Product Name (Optional)
            </label>
            <input
              value={product}
              onChange={(e) => setProduct(e.target.value)}
              placeholder="Example: Premium Wireless Headphones"
              className="w-full rounded-xl border border-white/10 bg-[#080817] p-4 outline-none focus:border-purple-500"
            />
          </div>

          <div className="mb-7">
            <label className="mb-3 block font-semibold">
              Describe Your Video
            </label>
            <textarea
              required
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Example: Create a cinematic advertisement showing my product with beautiful lighting, smooth camera movements and a premium background..."
              rows={5}
              className="w-full resize-y rounded-xl border border-white/10 bg-[#080817] p-4 outline-none focus:border-purple-500"
            />
          </div>

          <div className="mb-8 grid gap-5 md:grid-cols-2">
            <div>
              <label className="mb-3 block font-semibold">
                Video Style
              </label>
              <select
                value={style}
                onChange={(e) => setStyle(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-[#080817] p-4"
              >
                <option>Cinematic</option>
                <option>Luxury</option>
                <option>Modern</option>
                <option>Minimal</option>
                <option>Social Media Ad</option>
              </select>
            </div>

            <div>
              <label className="mb-3 block font-semibold">
                Video Format
              </label>
              <select
                value={ratio}
                onChange={(e) => setRatio(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-[#080817] p-4"
              >
                <option>9:16</option>
                <option>16:9</option>
                <option>1:1</option>
              </select>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-gradient-to-r from-purple-600 to-pink-500 p-4 font-bold shadow-lg transition hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "⏳ Sending Request..." : "✨ Prepare My AI Video"}
          </button>

          {status && (
            <p className="mt-5 rounded-xl border border-purple-500/30 bg-purple-500/10 p-4 text-center text-sm text-purple-200">
              {status}
            </p>
          )}
        </form>

        <p className="mt-8 text-center text-sm text-gray-500">
          AdMotionAI · Create smarter. Advertise better.
        </p>
      </section>
    </main>
  );
}
