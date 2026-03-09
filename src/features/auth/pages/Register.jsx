import React, { useState } from 'react'
import { Link } from 'react-router'
import axios from 'axios'
const Register = () => {
    
        const [name, setname] = useState("")
        const [email, setEmail] = useState("")
        const [passWord,setPassword] = useState("")

        async function HandleSubmit(e)
        {
            e.preventDefault()
            await axios.post("http://localhost:3000/api/auth/register",{username:name,password:passWord,email},{
                    withCredentials:true
            })
            .then(res=>{
                console.log(res.data)   
            })
        }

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