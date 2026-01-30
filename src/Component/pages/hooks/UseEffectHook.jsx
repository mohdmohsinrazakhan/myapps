import React, { useEffect, useState } from 'react'

const UseEffectHook = () => {
  const [count,setCount] = useState(0)
  useEffect(() => {
console.log("useEffect hook executed")
setTimeout (() => {
    setCount (count+1)
},1000)
  })
  return (
    <div>
        current count value :{count}
      
    </div>
  )
}

export default UseEffectHook
