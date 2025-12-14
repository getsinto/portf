import { NextRequest, NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_GEMINI_API_KEY!);

const systemPrompt = `You are a helpful customer support assistant for Shahid Mehmood's portfolio website.

You help potential clients with:
- Explaining services offered (web development, mobile apps, UI/UX design, etc.)
- Providing pricing information (ranges from $500 to $10,000+ depending on project)
- Sharing information about technologies used (Next.js, React, TypeScript, Tailwind, MongoDB, etc.)
- Answering questions about the portfolio and projects
- Helping with the ordering process
- General support queries

You have access to:
- Services: Website Development, Mobile App Development, UI/UX Design, E-commerce Solutions, Branding
- Technologies: Next.js, React, TypeScript, Tailwind CSS, MongoDB, Cloudinary, Stripe
- Portfolio includes various web applications and projects

Be friendly, professional, and helpful. If asked about something outside your knowledge, politely direct them to contact support directly.

Keep responses concise and conversational.`;

export async function POST(request: NextRequest) {
  try {
    const { message, history = [] } = await request.json();

    if (!message) {
      return NextResponse.json(
        { error: "Message is required" },
        { status: 400 }
      );
    }

    const model = genAI.getGenerativeModel({ model: "gemini-pro" });

    // Build conversation context
    const chatHistory = history
      .map((msg: any) => `${msg.role === "user" ? "User" : "Assistant"}: ${msg.content}`)
      .join("\n");

    const prompt = `${systemPrompt}

${chatHistory ? `\nPrevious conversation:\n${chatHistory}` : ""}

User: ${message}
Assistant:`;

    const result = await model.generateContent(prompt);
    const response = result.response;
    const text = response.text();

    return NextResponse.json({
      response: text,
    });
  } catch (error) {
    console.error("Chat API error:", error);
    return NextResponse.json(
      { error: "Failed to process chat request" },
      { status: 500 }
    );
  }
}


