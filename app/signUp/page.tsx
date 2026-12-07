"use client"
import {useState} from "react"
import axios from "axios"
import { error } from "node:console"
import "./signup.css";
import Link from "next/link";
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

    const res = await axios.post ('/api/signUp',user);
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
     <h1>SignUp</h1>
     <p className="p">SignUp for free</p>
     </div>

     <form>
      <div className="inputBox">
     {/* <label htmlFor="">Name</label> */}
     <input type="text" placeholder="Username" 
     onChange = {(e)=>{
                console.log(e.target.value);
                setName(e.target.value)
              }} />
              </div>
     <br />

     <div className="inputBox">
     {/* <label htmlFor="">Email</label> */}
     <input type="email" placeholder="Email" 
     onChange = {(e)=>{
                console.log(e.target.value);
                setEmail(e.target.value)
              }} />
              </div>
     <br />
     <div className="inputBox">
     {/* <label htmlFor="">Password</label> */}
     <input type="password" placeholder="Password" 
     onChange = {(e)=>{
                console.log(e.target.value);
                setPassword(e.target.value)
              }} />
              </div>
     <br />
     <button onClick={signUp} className="btn">SignUp</button>
     <p>Already have an account? <Link href="/login">Login</Link></p>
      </form>
     </center>
     </div>
     </div>
     </div>
      </section>
     </>
  );
}
