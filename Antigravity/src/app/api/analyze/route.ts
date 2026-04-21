import { NextRequest, NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

// Initialize the Gemini API client
// Make sure to add GEMINI_API_KEY to your .env.local file
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get("image") as File;

    if (!file) {
      return NextResponse.json({ error: "No image provided" }, { status: 400 });
    }

    if (!process.env.GEMINI_API_KEY) {
      console.error("GEMINI_API_KEY is not set in environment");
      return NextResponse.json({ error: "API key not configured. Add GEMINI_API_KEY to .env.local" }, { status: 500 });
    }

    // Convert file to base64 buffer for Gemini
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    // Use Gemini 1.5 Flash for vision tasks
    console.log("Starting AI analysis with gemini-1.5-flash-latest...");
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash-latest" });

    const prompt = `
      Analyze this image of leftover items or garbage.
      Return a JSON response strictly matching this structure (no markdown formatting, just pure JSON):
      {
        "identifiedItem": "Brief name of what this is",
        "summary": "1-2 sentences on what can be done with this",
        "ideas": [
          {
            "title": "Name of upcycling idea",
            "description": "Short description of the idea",
            "tutorialUrl": "https://www.youtube.com/results?search_query=DIY+idea",
            "difficulty": "Easy/Medium/Hard"
          }
        ],
        "recycling": "How to properly recycle this if not upcycled",
        "marketValue": "Estimated local selling price (e.g., $5 - $15)"
      }
      Provide exactly two distinct upcycling ideas. Make the tutorialUrl point to a realistic YouTube search query for the DIY idea.
    `;

    const result = await model.generateContent([
      prompt,
      {
        inlineData: {
          data: buffer.toString("base64"),
          mimeType: file.type,
        },
      },
    ]);

    const responseText = result.response.text();
    
    // Attempt to parse the JSON returned by Gemini
    // Sometimes it wraps it in ```json ... ``` blocks, so we strip those if present
    const cleanedText = responseText.replace(/```json/gi, "").replace(/```/gi, "").trim();
    const jsonResult = JSON.parse(cleanedText);

    return NextResponse.json(jsonResult);

  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : String(error);
    console.error("AI Analysis Error:", message);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
