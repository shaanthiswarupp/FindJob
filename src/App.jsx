import { Routes, Route } from 'react-router-dom'

// import All pages
import Login from './Pages/Login'
import Home from './Pages/Home'
import Jobs from './Pages/Jobs'
import JobDetails from './Pages/JobDetails'

import ProtectedRoute from './components/ProtectedRoute'
import Header from './components/Header'

const App= ()=> {
  return (
    <Routes>      
      <Route path="/" element={<Login /> }  />
      <Route path="/home" element={<ProtectedRoute>    <Header/>  <Home /> </ProtectedRoute> } />
      <Route path="/jobs" element={<ProtectedRoute>     <Header/> <Jobs /> </ProtectedRoute> } />
      <Route path="/jobs/:id" element={<ProtectedRoute> <Header/> <JobDetails /> </ProtectedRoute> } />
    </Routes>
  )
}

export default App