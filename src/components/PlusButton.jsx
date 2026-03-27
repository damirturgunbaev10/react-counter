import React from 'react'

const plusButton = ( {onClick}) => {
    console.log("PlusButton rendered");
    
  return (
    <button onClick={onClick}> + </button>
  )

}

export default plusButton