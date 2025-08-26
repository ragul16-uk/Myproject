import React from 'react'

const List = () => {
    const arr1=["141","142","143","144","145","146","147","148","149","150"]
  return (
    <div>
        <h1>order list</h1>
        <ol>
            <li>stud1</li>
            <li>stud1</li>
            <li>stud1</li>
            <li>stud1</li>
            <li>stud1</li>
            <li>stud1</li>
        </ol>
        <h1>key values using map function</h1>
        <ol>
            {
                arr1.map((value,index)=>(<li key={index}>{value}</li>))
            }
        </ol>
        <ul>
            {
                arr1.map((value,index)=>(<li key={index}>{value}</li>))
            }
        </ul>
    </div>
  )
}

export default List