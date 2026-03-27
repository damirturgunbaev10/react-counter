import React from 'react'

const ResetButton = ({onClick}) => {
            console.log("ResetButton rendered");

  return (
<button onClick={onClick}> reset </button>
  )
}

export default ResetButton