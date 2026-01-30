import React, { useContext, useState } from 'react'
import ComponetA from './ComponetA'
import { UserContext } from './context/Context'

const StateManagement = () => {
  const {name} = useContext(UserContext)

  return (
    <div>StateManagement
      Name={name}
        <br/>
        <ComponetA/>
      
    </div>
  )
}

export default StateManagement
