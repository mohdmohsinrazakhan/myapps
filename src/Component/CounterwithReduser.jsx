import React, { useReducer } from 'react'

const CounterwithReduser = () => {
    // const [state, dispatch] = useReducer(first , second , third);
    const [counter, dispatch] = useReducer(reducer, 0)
    //const [counter, setCounter] = useState(0)
    // useReducer [reducermethod  ]
    const reducer = () => {

    }
    return (
      <div>
          CounterwithReduser
        
      </div>
    )
}

export default CounterwithReduser
