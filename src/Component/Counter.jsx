import React , { useEffect,useState} from 'react'

const Counter = () => {
const [counter, setCounter] = useState(0)

//IMPORTANT SYNTAX OF USESTATE

//const[counter_is_a_variable, setCounter_setFunctiontochangevalue]= useState(initial_value0);

//JAWASCRIPT Variable      REACT JAWASCRIPT Variable
//let counter= 0;   const [ counter, setCounter]= useState(0);
//counter = 100     setCounter(100)

    //let Counter= 0;

    const handleIncrement = () => {
        if (counter < 20) {
     
        setCounter( counter + 1);
        }
        // Counter ++;
        //    console.log(Counter);
        // return Counter;
        }

      const handleDecrement = () => {
        if (counter > 0) {
     
        setCounter( counter - 1);
        }

        }
//         const Multiplication = () => {
//         setCounter( counter * 2);

// }
    


  return (
    <div>
        current Value of counter ={counter}
        <hr />
        <button className='btn btn-outline-primary'
            onClick={handleIncrement}
             >Counter{counter}
            
        </button>

{/*        
        <button className= 'btn btn-outline-primary' onClick={Multiplication}>Multiple</button> */}

       
        <button className='btn btn-outline-primary'
            onClick={handleDecrement}
        >Decrement{counter}
            </button>
      
    </div>
  )
}

export default Counter



