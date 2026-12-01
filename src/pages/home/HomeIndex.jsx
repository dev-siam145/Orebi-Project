import React, { useState } from 'react'
import Container from '../../components/common/Container'
import Testing from '../../components/test/Testing'

const HomeIndex = () => {
  const [show,setShow]=useState(true)
  return (
    <div className='py-20'>
      <Container>
        <Testing value={show}/>
      </Container>
      
    </div>
  )
}

export default HomeIndex