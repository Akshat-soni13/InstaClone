import React, { useState } from 'react'
import "../../style/form.scss"
import { Link, useAsyncError } from 'react-router'
import axios from 'axios'
const Login = () => {
     async function LoginSubmit(e)
            {

                e.preventDefault()
                
                console.log("Request sent...")
               const res= await  axios.post("http://localhost:3000/api/auth/login",{username:Name,password:passsword},{withCredentials:true}
                )

                console.log(res.data)
                
            }   
    
            const [Name, setName] = useState("")
            const [passsword, setPassword] = useState("")

  return (
    <>
    <main>
        <div className="formContainer">
        <h1>Login Form </h1>
        <form onSubmit={LoginSubmit}>
        <input type="text" placeholder='Enter UserName'
        onChange={(e)=>setName(e.target.value)}/>
        <input type="text" placeholder='Enter PassWord'
        onChange={(e)=>setPassword(e.target.value)} />
        <button>Submit</button>
        </form>
        <p>You Dont Have Acount? <Link className='Toggler' to="/register">Register</Link></p>
    </div>
    </main>
    </>
  )
}

export default Login