import { error } from "console";
import { NextRequest, NextResponse } from "next/server";
import bcrypt from 'bcrypt'
import { db } from "@/app/src/db/drizzle";
import { users } from "@/app/src/db/schema";
import { eq } from "drizzle-orm";




export async function POST (request:NextRequest){
    try{
        const body = await request.json()
        const {name,email,password} = body;

        

        if (!name||!email||!password){
            return NextResponse.json({
                msg:"Please provide all the required details."
            })
        }

        const userExist = await db
        .select()
        .from(users)
        .where(eq(users.email, email))
        .limit(1)

        if(userExist. length>0){
          return NextResponse.json({
            msg:"User with this email alredy exists! Login instead"
          })
        }

        const hashPassword = await bcrypt.hash(password, 10)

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