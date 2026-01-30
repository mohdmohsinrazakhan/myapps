import React, { useContext } from 'react'
import ComponetC from './ComponetC'
import { UserContext } from './context/Context'

const ComponetB = () => {
     const {name} = useContext(UserContext)
  return (
    <div>
       (This is ComponetB.jsx) <br />

       Name={name} 
       

        <ComponetC
        //  name={name}
         />
      
    </div>
  )
}

export default ComponetB
