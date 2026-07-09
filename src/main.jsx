import React from 'react'
import ReactDOM from 'react-dom/client'
import Hero from './components/Hero'
import './index.css' // If you have global reset code here

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Hero />
  </React.StrictMode>
)