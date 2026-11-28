import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import Mice from './mice.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    From Mice itself
    <Mice />
    I am loving this experience ...It's fun...
  </StrictMode>,
)


// in fragments we can use multiple components in a single render method. In this case, we are using App and Mice components in a single render method. We can also use fragments to wrap multiple components in a single render method. 

// we can make our custom tag for the root element from index.html here, but we need to make sure that the id matches the one we use in createRoot. In this case, we are using 'root' as the id for our root element.

// app is a function that return html

// so basically what we arer doing is we are making a function in App.jsx that returns html and then we are rendering that html in the root element of our index.html file in main.jsx. Crazy isnt it? coz we are writing html in js and rendering it in the browser. This is the power of react.