import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import TicTacToeGame from './assets/component/TicTacToeGame'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <TicTacToeGame/>
    </>
  )
}

export default App
