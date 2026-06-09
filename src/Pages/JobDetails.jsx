import React from 'react'
import { useParams } from 'react-router-dom'

import "./JobDetails.css"
import { Link } from 'react-router-dom'
import { useLocation , Navigate } from 'react-router-dom'

const JobDetails = () => {
  const {id} = useParams();
  const job = useLocation().state;
  

  return (
    <div className='details'> 
      <h1>JobDetails</h1>
      <p>job Id : {id}</p>
      <p>Role : </p>
      <p>Company :</p>
      <p>Location : </p>
      <h3>Users details from API</h3>
      <p>Name  : {job.name}</p>
      <p>username : {job.username}</p>
      <p>Email  : {job.email}</p>      
      <p>Company : {job.company.name}</p>
      <p>website : {job.website}</p>
      <p>Phone : {job.phone}</p>
      
      
      <Link to={"/jobs"}> <button>back</button> </Link>
      


    </div>
  )
}

export default JobDetails