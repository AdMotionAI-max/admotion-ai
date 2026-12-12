
import { fal } from "@fal-ai/client";
import { NextResponse } from "next/server";


export const maxDuration = 300;

export async function POST(request: Request) {
      if (process.env.VIDEO_GENERATION_ENABLED !== "true") {
    return NextResponse.json(
      { error: "AI video generation is temporarily in testing. Please try again later." },
      { status: 503 }
    );
  }
  try {
    if (!process.env.FAL_KEY) {
      return NextResponse.json(
        { error: "Video service is not configured." },
        { status: 500 }
      );
    }

    const formData = await request.formData();

    const prompt = String(formData.get("prompt") || "").trim();
    const image = formData.get("image");
    const aspectRatio = String(
      formData.get("aspectRatio") || "9:16"
    );

    if (!prompt || prompt.length > 1000) {
      return NextResponse.json(
        { error: "Please enter a prompt of 1–1000 characters." },
        { status: 400 }
      );
    }

    const allowedRatios = ["9:16", "16:9", "1:1"];

    if (!allowedRatios.includes(aspectRatio)) {
      return NextResponse.json(
        { error: "Invalid video aspect ratio." },
        { status: 400 }
      );
    }

    let imageUrl: string | undefined;

    if (image instanceof File && image.size > 0) {
      const allowedTypes = [
        "image/jpeg",
        "image/png",
        "image/webp",
      ];

      if (!allowedTypes.includes(image.type) || image.size > 10 * 1024 * 1024) {
        return NextResponse.json(
          { error: "Use a JPG, PNG, or WebP image under 10 MB." },
          { status: 400 }
        );
      }

      imageUrl = await fal.storage.upload(image);
    }

    const model = imageUrl
      ? "minimax/h3-max-turbo/image-to-video"
      : "minimax/h3-max-turbo/text-to-video";

    const result = await fal.subscribe(model, {
      input: {
        prompt,
        duration: 5,
      aspect_ratio: aspectRatio as "16:9" | "9:16" | "1:1",
        resolution: "768P",
        prompt_expansion_mode: "disabled",
        enable_safety_checker: true,
        ...(imageUrl ? { image_url: imageUrl } : {}),
      },
      logs: true,
    });

    return NextResponse.json({
      success: true,
      videoUrl: result.data.video.url,
    });
  } catch (error) {
  console.error("VIDEO GENERATION ERROR:", error);

  const message =
    error instanceof Error ? error.message : String(error);

  return NextResponse.json(
    { error: message },
    { status: 500 }
  );
}
}
