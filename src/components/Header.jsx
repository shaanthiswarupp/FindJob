import React from 'react'
import "./Header.css"
import { Link, useNavigate } from 'react-router-dom'


const Header = () => {
  const navigate = useNavigate();

  const handleLogOut = ()=>{
    localStorage.removeItem("jwt_token");    
    navigate('/');
    username("");
  }

  return (
    <nav>
      <div className='logo'>Find JOB</div>    

      <div className='header-links'>
        <Link to={'/home'}>Home </Link>
        <Link to={'/jobs'}>Jobs</Link>
            
        <button className='btn' onClick={handleLogOut}>LogOut</button>
      </div>

    </nav>
  )
}

export default Header