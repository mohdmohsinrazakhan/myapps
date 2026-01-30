import React from 'react'
import { useReducer } from 'react'

const CounterWithREducer = () => {
   
    const reducer = (state , action) => {
        console.log("current state of counter" + state)
        // console.log("Action name" + action.type)
        switch(action.type){
            case 'INCREMENT':
                if (state < 20){
                   
                    console.log("INCREMENT action exicuted");
                    return state + 1;
                }
                else {
                    
                   
                }
                return state;
                
            case 'DECREMENT':
                if (state > 0){
                   
                    console.log("DECREMENT action exicuted");
                    return state - 1;

                    
                }
                
                return state;
            default:
                return state;       

    }
    }
        const [counter, dispatch] = useReducer(reducer, 0)
        return (

        <div>
            
        current Value of counter ={counter}
        <hr />
        <button className='btn btn-outline-primary'
            onClick={() => dispatch({type: 'INCREMENT'})}
            
             >Increment

            
        </button>
        <button className='btn btn-outline-primary'
            onClick={() => dispatch({type: 'DECREMENT'})}
            
             >Decrement
        </button>

        </div>
     
    )
    
}

export default CounterWithREducer 
