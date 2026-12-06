import { useState } from 'react'

function App() {
  const [color,setColor] = useState("olive")

  return (
    <>
      <div className="w-full h-screen duration-300" 
            style={{backgroundColor:color}}>
        <div className="fixed flex flex-wrap justify-center bottom-12 inset-x-0 px-2">
          <div className="flex flex-wrap justify-center gap-3 shadow-lg bg-white px-3 py-2 rounded-3xl">
           {/* /*here onClick needs a function if we write it like {setColor("red")} then it will give return value but we need the function value itself  */} 
           {/* here we are passing a function to onClick not executing it immediately ** so the func will execute only on clicking but if we write it in above way so we are calling the function immediately while react is rendering on the component and it will return undefined.*/} 
            <button
            onClick={() => setColor("red")}
            className="outline-none px-4 py-1 rounded text-white shadow-lg active:scale-95"
            style={{backgroundColor:"red"}} 
            >Red</button>
            <button
            onClick={() => setColor("blue")}
            className="outline-none px-4 py-1 rounded text-white shadow-lg active:scale-95"
            style={{backgroundColor:"blue"}} 
            >Blue</button>
            <button
            onClick={() => setColor("green")}
            className="outline-none px-4 py-1 rounded text-white shadow-lg active:scale-95"
            style={{backgroundColor:"green"}} 
            >Green</button>
            <button
            onClick={() => setColor("gray")}
            className="outline-none px-4 py-1 rounded text-white shadow-lg active:scale-95"
            style={{backgroundColor:"gray"}} 
            >Gray</button>
            <button
            onClick={() => setColor("yellow")}
            className="outline-none px-4 py-1 rounded text-black shadow-lg active:scale-95"
            style={{backgroundColor:"yellow"}} 
            >Yellow</button>
            <button
            onClick={() => setColor("pink")}
            className="outline-none px-4 py-1 rounded text-black shadow-lg active:scale-95"
            style={{backgroundColor:"pink"}} 
            >Pink</button>
            <button
            onClick={() => setColor("purple")}
            className="outline-none px-4 py-1 rounded text-white shadow-lg active:scale-95"
            style={{backgroundColor:"purple"}} 
            >Purple</button>
            <button
            onClick={() => setColor("lavender")}
            className="outline-none px-4 py-1 rounded text-black shadow-lg active:scale-95"
            style={{backgroundColor:"lavender"}} 
            >Lavender</button>
            <button
            onClick={() => setColor("black")}
            className="outline-none px-4 py-1 rounded text-white shadow-lg active:scale-95"
            style={{backgroundColor:"black"}} 
            >Black</button>
            <button
            onClick={() => setColor("white")}
            className="outline-none px-4 py-1 rounded text-black shadow-lg active:scale-95"
            style={{backgroundColor:"white"}} 
            >White</button>
            <button
            onClick={() => setColor("orange")}
            className="outline-none px-4 py-1 rounded text-black shadow-lg active:scale-95"
            style={{backgroundColor:"orange"}} 
            >Orange</button>
            <button
            onClick={() => setColor("brown")}
            className="outline-none px-4 py-1 rounded text-white shadow-lg active:scale-95"
            style={{backgroundColor:"brown"}} 
            >Brown</button>
            
          </div>
        </div>
      </div>
    </>
  )
}

export default App
