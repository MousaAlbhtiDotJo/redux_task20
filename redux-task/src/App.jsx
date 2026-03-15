import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Counter from './components/Counter'
import Stats from './components/Stats'
import History from './components/History'

function App() {
  return(
 <div>
  <Counter/>
  <Stats/>
  <History/>
 </div>
  )
}

export default App
