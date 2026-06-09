import React from 'react'
import "./Login.css"

import { useState } from 'react'
import { useNavigate } from 'react-router-dom';



const Login = () => { 
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  
  const navigate = useNavigate();

  const handleLogin=(e)=>{
    e.preventDefault();

    if(username === 'admin' && password === 'admin'){
      localStorage.setItem("jwt_token", 'sampleToken');
      navigate("/home"); // home page opens     
    }

    else{ alert("Invalid Credential"); }

  }
  

  return (
    <div className="login-container">
      <h1 className="logo">FindJOB</h1>

      <form onSubmit={handleLogin}>

        <div className='input'>
          <label className="username">USER NAME</label>
          <input type="text" placeholder=' userName' onChange={(e)=>setUsername(e.target.value) } />
        </div>

        <div className='input'>
          <label className="password">PASSWORD</label>
          <input type="password" placeholder=' Password' onChange={(e)=>setPassword(e.target.value) } />
        </div>       
        
        <button type='submit' className='login-btn'>Login</button>

        <div className="hint-text">
            <p>User - admin</p>
            <p>Password - admin</p>
        </div>

      </form>
    </div>
  )
}

export default Login