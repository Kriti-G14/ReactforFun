import { useState } from 'react'
// it is a hook that allows you to add state to functional components in React. It returns an array with two elements: the current state value and a function to update that state. When the state is updated, the component re-renders to reflect the new state.
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {

  // counter is a variable that holds the current state value, and setCounter is a function that allows you to update the counter state. When you call setCounter with a new value, React will re-render the component with the updated state.

  // withput useState, the counter variable would not persist its value across re-renders, and any changes to it would not trigger a re-render of the component. This means that the UI would not reflect the updated counter value when it changes.
  
  
  let [counter, setCounter] = useState(15)
  
  // let counter = 10
  const addValue = () => {
    console.log('add value clicked',Math.random());
    setCounter(counter + 1);
  }


    // as console.log is at first so value is printed first and then counter is updated so we will see the old value in console.log but the new value will be reflected in the UI as it is updated after the console.log statement.
    // when we click on the button, the addValue function is called, which updates the counter state using setCounter. This triggers a re-render of the component, and the new counter value is displayed in the UI. and everything gets analysed that where the value needs to be updated ans state has been changed so UI is synced up with state
  
  return (
    <>
      <h1>Counter App</h1>
      <h2> Counter value: {counter}</h2>

      <button onClick={addValue}>
        Add Value {counter}
        </button>
      <br/> 
      <button
      onClick={() => setCounter(counter - 1)}
      >
        Remove value {counter}
      </button>
      <p>footer: This is a simple counter app that is showing count {counter}</p>
    </>
  )
}

export default App


// with this code counter do not get updated