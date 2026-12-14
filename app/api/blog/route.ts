import { db } from "@/app/src/db/drizzle";
import { NextRequest, NextResponse } from "next/server";
import { blogs, users } from "@/app/src/db/schema";

export async function GET(req: NextRequest) {
    try {
        
      const result = await db.select().from(blogs);

        return NextResponse.json({
            msg: "Blogs fetched successfully!",
            blogs: result
        }, { status: 200 });

    } catch (e) {
        return NextResponse.json({
            msg: "Error found",
            error: e instanceof Error ? e.message : "Unknown error"
        }, { status: 500 });
    }
}