import React from 'react'
import Child from './Child'

const Parent = () => {
    var sothu= "land";
    var sothu1= "car";
  return (
    <div>+++++++
        <h1>
            This is parent!!!
        </h1>
        <Child document={sothu} document1={sothu1}/>
    </div>
  )
}

export default Parent