import React from 'react'
import Header from '../components/header.jsx'
import Questions from '../components/Questions.jsx'
import Footer from '../components/Footer.jsx'

const JobBuilder = () => {
  return (
    <div style={{
      width: '100%'
    }}>
      <Header backArrow={true} />
      <Questions />
      <Footer />
    </div>
  )
}

export default JobBuilder
