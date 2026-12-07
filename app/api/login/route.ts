import { db } from "@/app/src/db/drizzle";
import { users } from "@/app/src/db/schema";
import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcrypt"
import { eq } from "drizzle-orm";
export async function POST(req:NextRequest) {

    try{
    
    const data = await req.json()

    const { email, password} = data;
    console.log("data is" ,data)

    if(!email||!password){
        return NextResponse.json({
            msg:"provide all the required fileds!"
        })
    }

    const userData = await db
    .select()
    .from(users)
    .where(eq(users.email, email))
    .limit(1)

    console.log('user data is', userData)

    // .compare(email, email) 
     
    const passCheck = await bcrypt.compare(password, userData[0].password);

     
    if(!passCheck){
         return NextResponse.json({
        msg:"you have entered wrong password!",
        
    })
    }
     
    return NextResponse.json({
        msg:"login successful!",
        
    })
}catch(e){
    return NextResponse.json({
        msg:"error found",
        // @ts-error some
        error:e.message
    })
}
}