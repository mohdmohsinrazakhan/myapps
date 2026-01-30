import React, {useState} from 'react'

function Counter1 ()  {
    const [counter, setCounter] = useState(0);
    //const[send, setSend] = useState('');
    const [msg, setMsg] = useState('');
    const Increment = () => {
        if (counter < 15){
            setMsg('');
            setCounter(counter + 1);
        } else {
            setMsg("You Reached Maximum limit of counter")
        }

        }
    const Decrement = () => {
        if (counter > 0){
            setMsg('');
            setCounter(counter - 1);
        } else {
            setMsg("You Reached Minimum limit of counter")
        }
        }
    
   
    // const[state, dispatch] = useState(state, 0);

      



  return (
    

    <div  className="d-flex align-items-center gap-2">
        Current value of counter = {counter}
        <hr />
      
        <button className='btn btn-outline-primary' onClick={Increment}>Increment</button>
        <button className='btn btn-outline-primary' onClick={ Decrement}>Decrement</button>
         <br />
         <hr />
          <p style={{color:"red", fontWeight:"bold"}}>{msg}</p>
    </div>
  )

}


export default Counter1
