import React, { useReducer, useState } from 'react';

const reducer = (state, action) => {
    //function reducer{ counter,dispatch}
  switch (action.type) {
    case "INCREMENT":
      if (state.value < 20) {
        state + 1
        return { value: state.value + 1, msg: "" };
      } else {
        return { ...state, msg: "You reached maximum limit of counter" };
        // console.log{(   state,msg"this is  already maximum")}
      }

    case "DECREMENT":
      if (state.value > 0) {
        return { value: state.value - 1, msg: "" };
      } else {
        return { ...state, msg: "You reached minimum limit of counter" };
      }

    default:
      return state;
  }
};

const Counter2 = () => {
  const [state, dispatch] = useReducer(reducer, {
    value: 0,
    msg: ""
  });

  return (
    <div  className="d-flex align-items-center gap-3">
      <h2>Current Value = {state.value}</h2>
      <p style={{color:"red", fontWeight:"bold"}}>{state.msg}</p>

      <button 
        className="btn btn-outline-primary"
        onClick={() => dispatch({ type: "INCREMENT" })}
      >
        Increment
      </button>

      <button 
        className="btn btn-outline-primary"
        onClick={() => dispatch({ type: "DECREMENT" })}
      >
        Decrement
      </button>
    </div>
  )
}

export default Counter2;



// import React,{useReducer} from 'react'

// const Counter2 = () => {
//     const [counter, dispatch] = useReducer(reducer,0);
//     const reducer = (state, action ) => {
//         switch(action.type){
//             case 'INCREMENT':
//                 if (state.Num < 20){
//                     // setCount("")
//                 return {Num: state.Num + 1,msg: ""};

//                 }else {
//                     return{  state, msg: "you reached maximum limit"}
//                     // setCount("You reached maximum limit of counter")
//                     // return state;
//                 }

//             case 'DECREMENT':
//                 if (state.Num > 0){
//                      return {Num: state.Num - 1,msg: ""};


//                     // setCount("")
//                     // return state - 1
//                 } else {
//                     return{  state, msg: "you reached miniimum of limit"}

//                     // setCount("You reached minimum limit of counter")
//                     // return state;
//                 }

//             default:
//                 return state;

            
//         }
//     }
//     const Counter2 = () => {
//       const [state , dispatch]=useReducer(reducer , 0{Num:
//         0,msg: ""})


//     }

//   return (
//     <div>
//         <h2>current Value of state ={state.Num}</h2>


//         <button className="btn btn-outline-primary" onClick={() => dispatch({type:"INCREMENT"})} >Incerment2</button>
//         <button className="btn btn-outline-primary" onClick={() => dispatch({type:"DECREMENT"})} >Decrement2</button>
//         <p style={{color:"red", fontWeight:"bold"}}>{state.msg}</p>

//     </div>
//   )
// }

// export default Counter2
