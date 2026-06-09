import React from 'react'
import "./Home.css"
import { Link } from 'react-router-dom'

const Home = () => {
  return (
    <div className='home'>
      <h2 className='greet'>Welcome to FindJob</h2>

      <div>
        <h3 className='title'>Find Your Dream Job Today</h3>
        <Link to={"/jobs"}> <button className='find-btn'>Find Jobs</button> </Link>
      </div>
      
    </div>
  )
}

export default Home