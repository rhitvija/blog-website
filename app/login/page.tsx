"use client"
import {useState} from "react"
import axios from "axios"
import { error } from "node:console"
import "./login.css";
import Link from "next/link";
export default function login() {
const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  console.log('form data is');

   
  console.log(email);
  console.log(password);

  async function login(){
    try{
    const user = { email, password}

    const res = await axios.post ('/api/login',user);
    console.log(res.data);
    } catch(e){
      console.log('error found', 'e.message')

  }
}  
  return (
     <>
     <section>
      <div className="color"></div>
      <div className="color"></div>
      <div className="color"></div>
     <div className="box">
     <div className="container"> 
     <div className="form">
      <center>
        <div className="head">
     <h1>Login</h1>
     <p className="p">Login to your account</p>
     </div>
     
      
    <form>
    <div className="inputBox">
     {/* <label htmlFor="">Email</label> */}
     <input type="text" placeholder="Email" 
     onChange = {(e)=>{
                console.log(e.target.value);
                setEmail(e.target.value)
              }} />
    </div>
     <br />
     <div className="inputBox">
     {/* <label  >Password</label> */}
     <input type="password" placeholder="Password" 
     onChange = {(e)=>{
                console.log(e.target.value);
                setPassword(e.target.value)
              }} />
              </div>
     <br />
      
     <button onClick={login} className="btn">Login</button>
      
     <p className="signup">Don't have an account? <Link href="/signUp">SignUp</Link></p>
     </form>
     </center>
     </div>
     </div>
     </div>
     </section>
     </>
  );
}
