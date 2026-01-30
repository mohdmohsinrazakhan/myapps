// import React, { useState } from 'react'
// import { Button, ProgressBar } from 'react-bootstrap';

 

// const Progressbar = () => {

//     const Customlink = (props) => {
// const { href, children} = props;
//   }

//   const [value, setValue] = useState(10)
//   const handleChange = (val) => setValue(value+5)

//   return (
//     <div>
//         Progress bar status ; {value}%<br/>

//         <Button onClick={handleChange}>5% +</Button>
//         <ProgressBar now={10} label="10" striped animated />

      
//     </div>
//   )
// }

// export default Progressbar

import React, { useState } from 'react'
import { Button, ProgressBar } from 'react-bootstrap';

const Progressbar = () => {
  const [value, setValue] = useState(10);

  const handleChange = () => {
    setValue((prevValue) => Math.min(prevValue + 5, 100 ));
  }
  const handleDecrease = ()  => {
    setValue((prevValue) => Math.max(prevValue - 5, 0 ));
  };

  return (
    <div className="p-3">
      <p>Progress bar status: {value}%</p>

      <Button variant="primary" onClick={handleChange}>
        +5% 
      </Button>
      
       <Button variant="primary" onClick={handleDecrease}>
        -5% 
      </Button>
      <ProgressBar now={value} min={20}  max={80} label= {`${value}%`} striped animated/>


      <ProgressBar size="300px"
        now={value} 
        label={`${value}%`} 
        striped 
        animated 
        className="mt-3"
      />
      {/* <ProgressBar
      now={value}
      label={`${value}%`}
      /> */}

    </div>
  );
};

export default Progressbar;