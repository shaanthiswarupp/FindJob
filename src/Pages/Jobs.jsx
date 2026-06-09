import React from 'react'
import "./Jobs.css"
import { useState ,useEffect } from 'react'
import { Link } from 'react-router-dom'
import JobDetails from './JobDetails'

const Jobs = () => {
  /*const jobsData = [ {id: 1,title: "Prompt Engineer", company:"Google", loction:"hyd"},
                     {id: 2, title: 'Frontend Developer', company:"MicroSoft" , loction:"Delhi"},
                     {id: 3, title: 'React Developer',company:"TCS" , loction:"benglore"},
                     {id: 4,  title: 'Backend Developer',company:"Wipro" , loction:"mysoor"}
                    ];*/

  const [jobsData, setJobsData] = useState([]);
  const [search, setSearch] = useState("");

   useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then(response => response.json())
      .then(data => {
        setJobsData(data)
      })
  }, [])



  
  //const filteredJobs = jobsData.filter( (job) => job.title.toLowerCase().includes(search.toLowerCase())  ); 
  const filteredJobs = jobsData.filter( (job) => job.name.toLowerCase().includes(search.toLowerCase()) ); 
  //console.log(filteredJobs)
  


  return (
    /*<div className='jobs-container'>
      <input type="search" placeholder="search Jobs" onChange={ (e)=> setSearch(e.target.value) } value={search}/>
      {
        filteredJobs.map(job => (          
          <Link key={job.id} to={`/jobs/${job.id}`} state={job}>
                <h3>User Name : {job.name}</h3>                  
          </Link>
      ))}
      <Link to={"/home"}> <button>Home</button> </Link>

    </div>*/

    <div className='jobs-container'>
      <input type="search" placeholder="search Jobs" onChange={ (e)=> setSearch(e.target.value) } value={search}/>
      {
        filteredJobs.length > 0 ? (

          filteredJobs.map(job => (          
          <Link key={job.id} to={`/jobs/${job.id}`} state={job}>
                <h3>User Name : {job.name}</h3>                  
          </Link>
          ))
          
        ) : ( <p>No Jobs Found Matching "{search}"</p> )  }

      <Link to={"/home"}> <button className='home-btn'>Home</button> </Link>

    </div>
  )
}

export default Jobs