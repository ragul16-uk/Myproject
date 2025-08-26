import React from 'react'

const Child = (props) => {
  return (
    <div>
        <h1>
            This is child!!!
        </h1>
        <h1>{props.document1}</h1>
    </div>
  )
}

export default Child