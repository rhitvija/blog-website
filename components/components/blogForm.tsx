"use client"

import axios from "axios";
import { useState } from "react"

export default function BlogForm(){

    const [title, setTitle] = useState('')
    const [description, setDesc] = useState('')
    const [msg, setMsg] = useState('')

   async function handleClick(){
    try{
        const res = await axios.post("/api/blog",{title, description});
        setTitle("");
        setDesc("");
    } catch{
        setMsg("Something went wrong")
    }
   }
    return (<>
    {/* <div className="create">
    <h1 className="cb">Create a Blog</h1>

    <input className="title" type="text" placeholder="Title"  onChange={((e)=>{

setTitle(e.target.value)
    })}/>
    <textarea className="desc" placeholder="Description" onChange={((e)=>{

setDesc(e.target.value)
    })}/>
    <button className="btn" onClick={handleClick}>Submit</button>
    </div> */}
    </>)
}