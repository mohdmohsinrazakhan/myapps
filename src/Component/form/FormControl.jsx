// import React, { useState } from 'react'
// import { Form } from 'react-bootstrap'

// const RBFormContr = () => {
//   const [hobbies, setHobbies] = useState([

//     { id: 1, name: "Music", label: "option 1" },
//     { id: 2, name: "Sports", label: "option 2" },
//     { id: 3, name: "Reading", label: "option 3" }
//   ])
//   const handleSelectHobbies = (e) => {
//     const { name, checked } = e.target;
//     setHobbies((prevHobbies =>
//       prevHobbies.map((hobby=>
//         hobby.name === name ? { ...hobby, checked: checked } : hobby
//       )))
//     )
  
  
//     //  <pre>{JSON.stringify(hobbies, null, 2)}</pre>
//     //   {hobbies.map((hobby) => {}

//   }  
//     // console.log(e.target)
//    return (
//   <div>
//       {hobbies.map((hobby) =>
//       <Form.Check key={hobby.id}
//         type="checkbox"
//         id={hobby.id}
//         label={hobby.label}
//         name={hobby.name}
//         onChange={handleSelectHobbies}
//       />
//     )}

//   return (
//      <div>
//     <Form.Check key={hobby.id}
//       type="checkbox"
//       id={hobby.id}
//       label={hobby.label}
//       name={hobby.name}
//       onChange={handleSelectHobbies}
//     />
  
      
//       Selected Hobbies are: {hobbies.filter}
//     {/* //</div> */}
//     <Form>
//       <Form.Label>Form Controls</Form.Label>
//          <Form.Control size="lg" type="text" placeholder="Large text" />
//       <br />
//       <Form.Control type="text" placeholder="Normal text" />
//       <br />
//       <Form.Control size="sm" type="text" placeholder="Small text" />
    
      
//     </div>
//     )
// }

// export default RBFormContr

// {/* 
// import React, { useState } from 'react'
// import { Button, Form } from 'react-bootstrap'

// const FormControl = () => { */}
//   {/* const [name, setName] = useState('')
//   const handleSubmitForm = (e) => {
//     e.preventDefault()
//     console.log("Name:" + name)
//   }
//   return (
//     <div>
//       <hr/>
//         {/* <Form onSubmit={handleSubmitForm}>
//           <Form.Group className="mb-3" controlId="your Name ">
//                 <Form.Label>Name</Form.Label>
//                 <Form.Control type="text" name="yourName "  variant={name}
//                  onChange={(e) => setName(e.target.value)} 
//                  placeholder="Enter Name" />
       
//                 </Form.Group>
//         */}
//        {/* <div className="mb-3">
//         <Form.Check 
//         label="option 1"
//         type="radio"
//         name="option1"
        
//         id="option1"
//         </div> */}
//           {/* for Email */}
//             {/* <Form.Group className="mb-3" controlId="Enter email">
//                 <Form.Label>Email address</Form.Label>
    
//                 <Form.Control type="email" placeholder="Enter email" />
//                 <Form.Text className="text-muted">
//                     We'll never share your email with anyone else.
//                 </Form.Text>
//             </Form.Group> */}
//              {/* <Form.Group className="mb-3" controlId="formBasicEmail">
//         <Form.Label>Email address</Form.Label>
//         <Form.Control type="email" aria-readonly placeholder="Enter email" />
//         <Form.Text muted planetext >
//           We'll never share your email with anyone else.
//         </Form.Text>
//       </Form.Group>
//       {/* for Password 

//       <Form.Group className="mb-3" controlId="formBasicPassword">
//         <Form.Label>Password</Form.Label>
//         <Form.Control type="password" placeholder="Password" />
//       </Form.Group>
//       <Form.Group className="mb-3" controlId="formBasicCheckbox">
//         <Form.Check type="checkbox" label="Check me out" />
//       </Form.Group> */}
//       {/* <Button variant="primary" type="submit">
//         Submit
//       </Button>
//         {/* </Form> */}
      
//     </div>
  


// // export default FormControl */} */}

import React, { useState } from 'react'
import { Form } from 'react-bootstrap'

const RBFormContr = () => {

  const [hobbies, setHobbies] = useState([
    { id: 1, name: "Music", label: "Music", checked: false },
    { id: 2, name: "Sports", label: "Sports", checked: false },
    { id: 3, name: "Reading", label: "Reading", checked: false }
  ]);

  const handleSelectHobbies = (e) => {
    const { name, checked } = e.target;

    setHobbies(prevHobbies =>
      prevHobbies.map(hobby =>
        hobby.name === name
          ? { ...hobby, checked }
          : hobby
      )
    );
  };

  const selectedHobbies = hobbies
    .filter(hobby => hobby.checked)
    .map(hobby => hobby.name)
    .join(", ");

  return (
    <div>
      <h5>Select Hobbies</h5>

      {hobbies.map(hobby => (
        <Form.Check
          key={hobby.id}
          type="checkbox"
          id={hobby.id}
          label={hobby.label}
          name={hobby.name}
          checked={hobby.checked}
          onChange={handleSelectHobbies}
        />
      ))}

      <hr />

      <strong>Selected Hobbies:</strong>
      <div>{selectedHobbies || "None"}</div>

      <hr />

      <Form>
        <Form.Label>Form Controls</Form.Label>

        <Form.Control size="lg" type="text" placeholder="Large text" />
        <br />

        <Form.Control type="text" placeholder="Normal text" />
        <br />

        <Form.Control size="sm" type="text" placeholder="Small text" />
      </Form>
    </div>
  );
};

export default RBFormContr;
