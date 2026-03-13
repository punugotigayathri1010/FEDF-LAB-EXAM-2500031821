import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import { BrowserRouter } from 'react-router-dom'
import ReactNavBar from './exam/ReactNavBar'
//import './App.css'

function App() {


  return (
    <div>
<h2 style={{textAlign:'center', color:'brown'}}>Lab Exam</h2>
<BrowserRouter>
<ReactNavBar/>
</BrowserRouter>
    </div>
      
  )
}

export default App
