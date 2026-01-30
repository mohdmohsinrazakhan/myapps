// import React, { useRef } from 'react'

// const MyInputBox = ({ref}) => {
//     return <input ref={ref}/>
// } 
// const UseRefHook = () => {
//     const inputRef=useRef();
//   return (
//     <div>
//         <MyInputBox ref={inputRef}/>
//         <button onClick={()=> inputRef.current.value="test"} className='btn btn-primary sm-2'>
//             Click Here
//         </button>
      
//     </div>
//   )
// }

// export default UseRefHook


//for styling props use karna hai

import React, { forwardRef,  useRef } from 'react'
import { Button, Card } from 'react-bootstrap'
import { Pause, Play } from 'react-bootstrap-icons'

// const MyInputBox = ({ref}) => {
    // child Component
    //  with forwardRef
    
    const MyInputBox2= forwardRef((props, ref) => {
    return <input {...props} ref={ref}/>

    // return <input ref={ref}/>
} )
//without forward ref
 const MyInputBox = forwardRef((props, ref) => {
    return <input {...props} ref={ref}/>
 })
 const PlayerControls = ({videoRef}) => {
 return(
//   (<input ref={ref}/>)
    <div className="p-2">
        <Button onClick={() => videoRef.current.play()}><Play/></Button>
        <Button onClick={() => videoRef.current.pause()}><Pause/></Button>

    </div>

 )}
 // parent Componenet
const UseRefHook = () => {
    const inputRef=useRef();
    const videoRef = useRef();
  return (
    <div>
        <MyInputBox style={{backgroundColor: "pink"}} ref={inputRef}/>
        <button onClick={()=> inputRef.current.value="test"}>
            Click Here
        </button>
        <hr />
        <Card>
            <video 
            ref={videoRef}
            src="https://cdn.pixabay.com/video/2022/07/15/124294-730508602_large.mp4" />
            <PlayerControls videoRef={videoRef} />
        </Card>
      
    </div>
  )
}

export default UseRefHook