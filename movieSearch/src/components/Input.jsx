import React from 'react'

const Input = ({movie,setMovie}) => {
  return (
    <div>
        <input type="text" onChange={(e)=>setMovie(e.target.value)} value={movie} />
    </div>
  )
}

export default Input