import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { RouterProvider,createBrowserRouter } from 'react-router-dom'
import Layout from './Layout.jsx'
import Contact from './components/Contact/Contact.jsx'
import Home from './components/Home/Home.jsx'
import About from './components/About/About.jsx'
import User from './components/User/User.jsx'
import Github, {githubInfoLoader} from './components/Github/Github.jsx'

// element tells which component to render when the path is matched

const router= createBrowserRouter([
{
  path: '/',
  element: <Layout/>,
  children: [
    {
      path: "",
      element: <Home/>
    },
    {
      path: "about",
      element: <About/>
    },
    {
      path: "contact",
      element: <Contact/>
    },
    {
      path: "user/:userid",
      element: <User/>
    },
    { loader:githubInfoLoader,
      path: "github",
      element: <Github/>
    }
  ]
}
])

// why router whenr react can do as it has additional props and oneof those id=s ----
// fetching and calling of API and loading memory in cache starts as we hover like way before clicking so we can do that through router and bring in apis directly...


// alternative and a little easy way

/*
const route = createBrowserRouter(
  createBrowserFromElements(
    <Route path='/' element={<Layout />}>
      <Route path='' element={<Home />} />
      <Route path = 'about' element={<About/>} />
      <Route path = 'contact' element={<Contact/>} />
    </Route>
  )
)
*/
 

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
