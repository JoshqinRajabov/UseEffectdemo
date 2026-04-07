import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import { useEffect } from 'react'
import './App.css'
import WelcomeApp from './WelcomeApp'
import Clock from './Clock'

function App() {
  useEffect( () =>{
    console.log('Men har safar sahifa yangilanganda ishlayman')
  } );
  useEffect( () => {
    console.log('Men faqat sahifani birinchi yuklanishida ishlayman')
  }, [])


  return (
    <div>
        <h1>salom</h1>
        <WelcomeApp />
        <Clock />
    </div>
  )
}

export default App
