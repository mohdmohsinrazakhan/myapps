import React, { useContext } from 'react'
import { UserContext } from './context/Context'


const ComponetC = () => {
  const {name} = useContext(UserContext)
  return (
    <div>
      ( This is ComponetC.jsx) Name={name}
{/* <ComponentC name={name}/> */}
    </div>
  )
}

export default ComponetC
