import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import Card from './assets/component/card'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
<div className="flex justify-center
 items-center h-screen flex-col gap-4">
      <h1 className="text-4xl font-bold text-green-500">
        Hello Tailwind!
      </h1>
      <Card username="By Krits"/>
      <Card/>
    </div>
    </>
  )
}

export default App
