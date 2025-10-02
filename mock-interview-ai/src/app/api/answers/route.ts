import clientPromise from "../../../../lib/mongodb";

export async function POST(req: Request) {
  try {
    const { interviewId, questionIndex, question, answer } = await req.json();

    if (!interviewId || questionIndex === undefined || !answer || !question) {
      return Response.json(
        { success: false, error: "Missing fields" },
        { status: 400 }
      );
    }

    const client = await clientPromise;
    const db = client.db(process.env.MONGODB_DB);

    await db.collection("answers").insertOne({
      interviewId,
      questionIndex,
      question, 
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
