import clientPromise from "../../../../../lib/mongodb";
import { google } from "@ai-sdk/google";
import { generateText } from "ai";

export async function POST(req: Request) {
  try {
    const { role, type, level, techstack, amount, userId } = await req.json();

    const { text } = await generateText({
      model: google("models/gemini-2.0-flash-001"),
      prompt: `Generate ${amount} interview questions for a ${level} ${role}.
      Focus: ${type}. Tech stack: ${techstack}.
      Return as a JSON array of strings.`,
    });

    let questions: string[];
    try {
      const cleaned = text.replace(/```json|```/g, "").trim();
      questions = JSON.parse(cleaned);
    } catch {
      questions = text
        .replace(/```json|```/g, "")
        .split("\n")
        .map((q) => q.trim())
        .filter(Boolean);
    }

    const interview = {
      role,
      type,
      level,
      techstack: techstack.split(","),
      questions,
      userId,
      createdAt: new Date().toISOString(),
      finalized: true,
    };

    const client = await clientPromise;
    const db = client.db(process.env.MONGODB_DB);
    const result = await db.collection("interviews").insertOne(interview);

    return Response.json({ success: true, id: result.insertedId, questions });
  } catch (error: any) {
    console.error("Error creating interview:", error);
    return Response.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}
