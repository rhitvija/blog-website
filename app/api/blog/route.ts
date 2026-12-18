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

export async function POST(req:Request){
    try{
        const{title, description} = await req.json();
        console.log(title,description)

        if(!title || !description){
            return NextResponse.json({
                msg:"Title and Description are required"
            }, {status:400})
        }
        await db.insert(blogs).values({title, description});

        return NextResponse.json({
            msg:"Blog created successfully!"
        })
    }catch{
        return NextResponse.json({
            msg:"Could not create the blog"
        }, {status:500})
    }
}