import React from 'react'
import Features from './components/Features.jsx'
import Dashboard from './components/Dashboard.jsx'
import Community from './components/Community.jsx'
import Hero from './components/Hero.jsx'

const Homepage = () => {
  return (
    <div>
    <Hero/>
    <Features />
    <Dashboard />
    <Community/>
    </div>
  )
}

export default Homepage