// src/app/api/answers/route.ts
import clientPromise from "../../../../lib/mongodb";
import { ObjectId } from "mongodb";

export async function POST(req: Request) {
  try {
    const { interviewId, questionIndex, answer } = await req.json();

    if (!interviewId || questionIndex === undefined || !answer) {
      return Response.json(
        { success: false, error: "Missing fields" },
        { status: 400 }
      );
    }

    const client = await clientPromise;
    const db = client.db(process.env.MONGODB_DB);

    await db.collection("answers").insertOne({
      interviewId: new ObjectId(interviewId), 
      questionIndex,
      answer,
      createdAt: new Date().toISOString(),
    });

    return Response.json({ success: true });
  } catch (error: any) {
    console.error("Error saving answer:", error);
    return Response.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}
