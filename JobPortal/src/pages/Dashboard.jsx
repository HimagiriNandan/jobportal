import React from 'react'
import "../styles/dashboard.css"
import Navbar from '../components/Navbar'
import Jobs from '../components/Jobs'

const Dashboard = () => {
  return (
    <div className='main-dashboard-container'>
      <Navbar></Navbar>
      <Jobs />
    </div>
  )
}

export default Dashboard
