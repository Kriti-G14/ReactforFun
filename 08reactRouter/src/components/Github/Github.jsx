import React, { useEffect, useState } from 'react'
import { useLoaderData } from 'react-router-dom'

function Github() {
    const data = useLoaderData()
    // const [data, setData] = useState([])
    // useEffect(() => {
    //  fetch('https://api.github.com/users/KritiGarg1114')
    //  .then(response => response.json())
    //  .then(data => {
    //     console.log(data);
    //     setData(data)
    //  })
    // }, [])
    
return (
  <div className="m-4 text-center text-white">

    {/* Gray band only for followers */}
    <div className="bg-gray-800 p-4 text-3xl">
      Github followers: {data.followers}
    </div>

    {/* Image beneath the gray band */}
    <img
      src={`https://github.com/KritiGarg1114.png`}
      alt="Git picture"
      className="w-72 mx-auto mt-4"
    />

  </div>
)
}

export default Github

export const githubInfoLoader = async () => {
    const response = await fetch('https://api.github.com/users/KritiGarg1114')
    return response.json()
}