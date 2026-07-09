import React from 'react'

const Button = ({getMovie,movie}) => {

  return (
    <div>
        <button onClick={()=>getMovie(movie)}>Search</button>
    </div>
  )
}

export default Button