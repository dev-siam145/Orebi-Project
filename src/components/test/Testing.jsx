import React from 'react'

const Testing = ({value}) => {
    console.log(value);
    let final=JSON.stringify(value)
    

  return (
    <div>state value is:{final}</div>
  )
}

export default Testing