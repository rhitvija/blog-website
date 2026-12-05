"use client"
import {useState} from "react"
import axios from "axios"
import { error } from "node:console"
export default function signUp() {
const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  console.log('form data is');

  console.log(name);
  console.log(email);
  console.log(password);

  async function signUp(){
    try{
    const user = {name, email, password:password}

    const res = await axios.post ('/signUp',user);
    console.log(res.data);
    } catch(e){
      console.log('error found', e.message)

  }
}  
  return (
     <>
     <h1>SignUp</h1>
     <label htmlFor="">Name</label>
     <input type="text" placeholder="Enter your name" 
     onChange = {(e)=>{
                console.log(e.target.value);
                setName(e.target.value)
              }} />
     <br />
     <label htmlFor="">Email</label>
     <input type="text" placeholder="Enter your email" 
     onChange = {(e)=>{
                console.log(e.target.value);
                setEmail(e.target.value)
              }} />
     <br />
     <label htmlFor="">Password</label>
     <input type="text" placeholder="Enter your password" 
     onChange = {(e)=>{
                console.log(e.target.value);
                setPassword(e.target.value)
              }} />
     <br />
     <button onClick={signUp}>SignUp</button>
     </>
  );
}
