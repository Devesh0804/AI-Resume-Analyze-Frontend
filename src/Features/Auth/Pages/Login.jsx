import React from 'react'
import './auth.form.scss'
import { useNavigate ,Link } from 'react-router'
import { useAuth } from '../Hooks/useAuth'
import { useState } from 'react'




function Login() {
    const navigate = useNavigate()

 const {loading , error, handleLogin} = useAuth()


 const [email , setEmail] = useState("")
 const [password , setPassword] = useState("")


 const handleSubmit = async(event)=>{
        event.preventDefault()
        // ADDED: Navigate only when authentication succeeds; keep server errors visible otherwise.
        if (await handleLogin({email,password})) navigate('/')
     } 
  if(loading){
     return (
        <main>
            <h1>Loading.........</h1>
        </main>
     )
  }

return(

   

    
        <main>
            <div className="form-container">
                <h1>Login</h1>
                {error && <p role="alert" style={{ color: "#e1034d" }}>{error}</p>}
                <form action="" onSubmit={handleSubmit}>
                    <div className="input-group">
                        <label htmlFor="email">Email</label>
                        <input 
                        onChange={(e)=> setEmail(e.target.value)}
                        type="email" id="email" name = "email" placeholder='Enter email address' />
                    </div>

                    <div className="input-group">
                        <label htmlFor="password">Password</label>
                        <input
                         onChange={(e)=> setPassword(e.target.value)}
                         type="password" id="password" name ="password" placeholder='Enter your password' />

                        <button className='button primary-button'>Login</button>
                    </div>
                </form>
                 <p>Don't have an account? <Link to={"/register"}>Register</Link></p>
            </div>
        </main>
  )
}

export default Login
