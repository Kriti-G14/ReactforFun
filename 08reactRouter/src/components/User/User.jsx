import React from 'react'
import { useParams } from 'react-router-dom'
function User() {
  const {userid} = useParams()
  return (
    <div className ='bg-red-600 text-white text-2xl text-center p-4'>User: {userid}</div>
  )
}

export default User
// here everything in react is being passed through properties and props and In react router we can pass the parameters through the url and we can access them using useParams hook

// ***** important 
// userid is a parameter we get its access (talking about main) from the component that is rendering and this parais written inside it 
// so we are likely creating a custom hook that is userid and we are accessing it through useparams