
import React from 'react'

function Card({username}) {
  
  return (
    <div className="flex max-w-xl rounded overflow-hidden shadow-lg p-4 gap-4">

      <img
        className="w-40 h-40 object-cover flex-shrink-0"
        src="https://images.unsplash.com/photo-1470770841072-f978cf4d019e"
        alt="Sunset in the mountains"
      />
      <div className="flex-1 min-w-0">
        <div className="font-bold text-xl mb-2">
          The Cold Sunset
        {username}
        <br/>
        </div>

        <p className="text-gray-700 text-base">
          Lorem ipsum dolor sit amet, consectetur adipisicing elit.
          Voluptatibus quia, nulla! Maiores et perferendis eaque,
          exercitationem praesentium nihil.
        </p>

        <div className="pt-4">
          <span className="inline-block bg-gray-200 rounded-full px-3 py-1 text-sm font-semibold text-gray-700 mr-2 mb-2">
            #photography
          </span>

          <span className="inline-block bg-gray-200 rounded-full px-3 py-1 text-sm font-semibold text-gray-700 mr-2 mb-2">
            #travel
          </span>

          <span className="inline-block bg-gray-200 rounded-full px-3 py-1 text-sm font-semibold text-gray-700 mr-2 mb-2">
            #winter
          </span>
        </div>
      </div>

    </div>
  )
}

export default Card
