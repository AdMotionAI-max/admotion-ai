
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const { productName, prompt, style, aspectRatio, mode } = body;

    if (!prompt || !prompt.trim()) {
      return NextResponse.json(
        { error: "Please enter a video prompt." },
        { status: 400 }
      );
    }

    if (mode === "image" && !body.image) {
      return NextResponse.json(
        { error: "Please upload a product image." },
        { status: 400 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Your video brief has been received!",
      brief: {
        productName,
        prompt,
        style,
        aspectRatio,
        mode,
      },
      status: "ready_for_video_generation",
    });
  } catch {
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
