import { error } from "console";
import { NextRequest, NextResponse } from "next/server";
import bcrypt from 'bcrypt'
import { db } from "@/app/src/db/drizzle";
import { users } from "@/app/src/db/schema";




export async function POST (request:NextRequest){
    try{
        const body = await request.json()
        const {name,email,password} = body;

        const hashPassword = await bcrypt.hash(password, 10)

        if (!name||!email||!password){
            return NextResponse.json({
                msg:"Provide all the details."
            })
        }

        const insertUser =await db.insert(users).values({
            name, email, password:hashPassword
        });


        return NextResponse.json({
            msg: "User data saved success!",
            // user:insertUser.data
        })

    } catch(e){
        return NextResponse.json({
            msg:"err found",
            // @ts-expect-error some
            error:e.message
        })
    }
}