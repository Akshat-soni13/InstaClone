import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import axios from 'axios'
import { useAuth } from '../hooks/useAuth'
import { Navigate } from 'react-router'

const Register = () => {
    
        const [name, setname] = useState("")
        const [email, setEmail] = useState("")
        const [passWord,setPassword] = useState("")
        const Navigate = useNavigate()
            const {handelRegsiter,loading} = useAuth()

             if(loading)
            {
              return(
                <h1>Loading.....</h1>
              )
            }
            
            function HandleSubmit(e)
            {
              e.preventDefault()
              handelRegsiter(name,email,passWord)
              .then(res=>{
                console.log(res)
                Navigate("/")

              })
            }
        // async function HandleSubmit(e)
        // {
        //     e.preventDefault()
        //     await axios.post("http://localhost:3000/api/auth/register",{username:name,password:passWord,email},{
        //             withCredentials:true
        //     })
        //     .then(res=>{
        //         console.log(res.data)   
        //     })
        // }

    return (
    <main>
        <div className="formContainer">
            <h1>Register</h1>
            <form onSubmit={HandleSubmit}>
                <input type="text" placeholder='Enter Username'
                onChange={(e)=>{setname(e.target.value)}} />
                <input type="password" placeholder='Enter PassWord'
                onChange={(e)=>{setPassword(e.target.value)}} />
                <input type="password" placeholder='Enter Email'
                onChange={(e)=>{setEmail(e.target.value)}} />
                <button >Register</button>
            </form>

            <p>ALready Have Account? <Link className='Toggler' to="/login">Login</Link></p>
        </div>
    </main>

)
}

export default Register