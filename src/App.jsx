import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Card from './Components/Card'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <h1 className='text-white bg-gray-800 p-3 rounded-md'>Vite with tailwindcss</h1>
    <Card/>
    </>
  )
}

export default App
