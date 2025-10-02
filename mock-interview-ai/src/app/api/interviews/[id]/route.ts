// src/app/api/interviews/[id]/route.ts
import clientPromise from "../../../../../lib/mongodb";
import { ObjectId } from "mongodb";

export async function GET(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    // Await params before using
    const { id } = await params;

    const client = await clientPromise;
    const db = client.db(process.env.MONGODB_DB);

    const interview = await db.collection("interviews").findOne({
      _id: new ObjectId(id),
    });

    if (!interview) {
      return Response.json(
        { success: false, error: "Interview not found" },
        { status: 404 }
      );
    }

    return Response.json({ success: true, interview });
  } catch (error: any) {
    console.error("Error fetching interview:", error);
    return Response.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}
