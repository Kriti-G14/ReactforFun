import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import Mice from './mice.jsx'


//  1st experiment 
function MyApp(){
  return (
    <div>
      <h1> custom app </h1>
    </div>
  )
}


// 2nd experiment

const reactElement = {
  type: 'a',
  props:{
    href: 'https://google.com',
    target: '_blank'
  },
  children: 'click me to visit Google'
}

//  3 experiment
const AnotherElement = <a href="https://google.com" target="_blank">visit Google</a>


// 4th experiment
const reactElement2 = React.createElement(
  'a',
  {
    href: 'https://google.com',
    target: '_blank'
  },
  'click me to visit Google'
)



createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    From Mice itself
    <Mice />
    I am loving this experience ...It's fun...

      <MyApp />

      MyApp() 

        AnotherElement

        reactElement2 
   </StrictMode>, 

)

// here customRaect will not work as in 02basics there we write rendering code aswell but it is missing here

// though MyApp() shoiuld have given the same answer like <MyApp /> but it will give on alone....like in isolation...


// in fragments we can use multiple components in a single render method. In this case, we are using App and Mice components in a single render method. We can also use fragments to wrap multiple components in a single render method. 

// we can make our custom tag for the root element from index.html here, but we need to make sure that the id matches the one we use in createRoot. In this case, we are using 'root' as the id for our root element.

// app is a function that return html

// so basically what we arer doing is we are making a function in App.jsx that returns html and then we are rendering that html in the root element of our index.html file in main.jsx. Crazy isnt it? coz we are writing html in js and rendering it in the browser. This is the power of react.

// we can make function here aswell like MyApp funct.

//anotherElement is an object and just by having it only it in that block it will genegrate the linki ...YAYYYY and smae with MyApp()....