
import { GoogleGenAI } from "@google/genai";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const product =
      typeof body.product === "string" ? body.product.trim() : "";

    const features =
      typeof body.features === "string" ? body.features.trim() : "";

    const audience =
      typeof body.audience === "string"
        ? body.audience.trim()
        : "General audience";

    const platform =
      typeof body.platform === "string" ? body.platform : "TikTok";

    const tone =
      typeof body.tone === "string" ? body.tone : "Professional";

    const durationText = String(body.duration || "").trim();
    const duration = Number(
      durationText.replace(/\s*seconds?$/i, "")
    );

    // Validate product
    if (!product || product.length > 120) {
      return NextResponse.json(
        { error: "Enter a product name (maximum 120 characters)." },
        { status: 400 }
      );
    }

    // Validate audience
    if (audience.length > 200) {
      return NextResponse.json(
        { error: "Keep the target audience under 200 characters." },
        { status: 400 }
      );
    }

    // Validate features
    if (features.length > 500) {
      return NextResponse.json(
        { error: "Keep product features under 500 characters." },
        { status: 400 }
      );
    }

    // Allowed platforms
    const allowedPlatforms = [
      "TikTok",
      "Instagram Reels",
      "YouTube Shorts",
      "Facebook Ads",
      "YouTube Commercial",
    ];

    // Allowed tones
    const allowedTones = [
      "Professional",
      "Funny",
      "Luxury",
      "Exciting",
      "Friendly",
    ];

    if (
      !allowedPlatforms.includes(platform) ||
      !allowedTones.includes(tone)
    ) {
      return NextResponse.json(
        { error: "Please select a valid platform and style." },
        { status: 400 }
      );
    }

    if (![15, 30, 60].includes(duration)) {
      return NextResponse.json(
        { error: "Please select a valid video duration." },
        { status: 400 }
      );
    }

    // Get API key
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        { error: "Gemini API key is missing. Check your .env.local file." },
        { status: 500 }
      );
    }

    const ai = new GoogleGenAI({ apiKey });

    // Advertisement prompt
    const prompt = `
You are a professional video advertisement scriptwriter.

Create an original ${duration}-second advertisement script.

PRODUCT:
${product}

USER-PROVIDED PRODUCT FEATURES:
${features || "No features provided."}

TARGET AUDIENCE:
${audience || "General audience"}

PLATFORM:
${platform}

ADVERTISEMENT STYLE:
${tone}

ACCURACY RULES:
- Only claim product features supplied by the user.
- Never invent specifications, prices, discounts, awards, or guarantees.
- If features are missing, use creative visuals without making factual product claims.
- Do not assume product specifications.

SCRIPT REQUIREMENTS:
1. Attention-grabbing opening hook.
2. Scene-by-scene visual directions.
3. Voiceover or dialogue.
4. On-screen text suggestions.
5. Strong call to action.
6. Short production tip.

Make it engaging and suitable for ${platform}.
Keep speaking time realistic for ${duration} seconds.
Use clear headings and readable scenes.
`;

    // Generate script with retry
    let response: Awaited<
      ReturnType<typeof ai.models.generateContent>
    > | undefined;

    for (let attempt = 1; attempt <= 3; attempt++) {
      try {
        response = await ai.models.generateContent({
          model: "gemini-3.5-flash-lite",
          contents: prompt,
          config: {
            maxOutputTokens: 1200,
          },
        });

        break;
      } catch (error) {
        console.error(`Gemini attempt ${attempt} failed:`, error);

        if (attempt === 3) {
          throw error;
        }

        await new Promise((resolve) =>
          setTimeout(resolve, attempt * 2000)
        );
      }
    }

    const script = response?.text;

    if (!script) {
      return NextResponse.json(
        { error: "AI returned an empty script. Please try again." },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      script,
    });

  } catch (error) {
    console.error("Script generation error:", error);

    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Unknown server error. Check the terminal.",
      },
      { status: 500 }
    );
  }
}
