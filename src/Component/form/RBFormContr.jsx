import React from 'react'
import { Form } from 'react-bootstrap';
import { useForm } from 'react-hook-form';

const RHBasicForm = () => {
    const {formState: {errors}, register, handleSubmit } = useForm(); 
    const handleRHFSubmit = (data) => {
        console.log("React Hook Form Data:", data);
    }
  return (

    <div><h5> React Hook Form</h5>
    <Form onSubmit={handleSubmit(handleRHFSubmit)}>
        {/* <Form onSubmit={handleSubmit((data) => console.log(data))}> */}
        <Form.Group className="mb-3" controlId="firstName">
            <Form.Label>First Name</Form.Label>
            <Form.Control type="text"  {...register("firstName", {required: "First Name is required"})} />
            {/* {errors.firstName && <p className="text-danger">{errors.firstName.message}</p>}
              */}
              <div>{
                errors?.firstName?.message
              }
              </div>
        </Form.Group>
        <Form.Group className="mb-3" controlId="age">
            <Form.Label>Age (min, max)</Form.Label>
            <Form.Control type="number" {...register("age", {required: "Age is required", min:{value:18, message:"Min age is 18"}, max:{value:65, message:"Max age is 65"}})} />
            <div className="text-danger">{errors?.age?.message}</div>
        </Form.Group>
        <Button type="submit">Submit</Button>

        </Form>
    </div>
  )
}

export default RHBasicForm
// // 


// // 

// // import Col from 'react-bootstrap/Col';
// // import Form from 'react-bootstrap/Form';
// // import InputGroup from 'react-bootstrap/InputGroup';
// // import Row from 'react-bootstrap/Row';
// // import * as formik from 'formik';
// // import * as yup from 'yup';

// // function FormikForm() {
// //   const { Formik } = formik;

// //   const schema = yup.object().shape({
// //     firstName: yup.string().required(),
// //     lastName: yup.string().required(),
// //     username: yup.string().required(),
// //     city: yup.string().required(),
// //     state: yup.string().required(),
// //     zip: yup.string().required(),
// //     terms: yup.bool().required().oneOf([true], 'Terms must be accepted'),
// //   });

// //   return (
// //     <Formik
// //       validationSchema={schema}
// //       onSubmit={console.log}
// //       initialValues={{
// //         firstName: 'Mark',
// //         lastName: 'Otto',
// //         username: '',
// //         city: '',
// //         state: '',
// //         zip: '',
// //         terms: false,
// //       }}
// //     >
// //       {({ handleSubmit, handleChange, values, touched, errors }) => (
// //         <Form noValidate onSubmit={handleSubmit}>
// //           <Row className="mb-3">
// //             <Form.Group as={Col} md="4" controlId="validationFormik01">
// //               <Form.Label>First name</Form.Label>
// //               <Form.Control
// //                 type="text"
// //                 name="firstName"
// //                 value={values.firstName}
// //                 onChange={handleChange}
// //                 isValid={touched.firstName && !errors.firstName}
// //               />
// //               <Form.Control.Feedback>Looks good!</Form.Control.Feedback>
// //             </Form.Group>
// //             <Form.Group as={Col} md="4" controlId="validationFormik02">
// //               <Form.Label>Last name</Form.Label>
// //               <Form.Control
// //                 type="text"
// //                 name="lastName"
// //                 value={values.lastName}
// //                 onChange={handleChange}
// //                 isValid={touched.lastName && !errors.lastName}
// //               />

// //               <Form.Control.Feedback>Looks good!</Form.Control.Feedback>
// //             </Form.Group>
// //             <Form.Group as={Col} md="4" controlId="validationFormikUsername">
// //               <Form.Label>Username</Form.Label>
// //               <InputGroup hasValidation>
// //                 <InputGroup.Text id="inputGroupPrepend">@</InputGroup.Text>
// //                 <Form.Control
// //                   type="text"
// //                   placeholder="Username"
// //                   aria-describedby="inputGroupPrepend"
// //                   name="username"
// //                   value={values.username}
// //                   onChange={handleChange}
// //                   isInvalid={!!errors.username}
// //                 />
// //                 <Form.Control.Feedback type="invalid">
// //                   {errors.username}
// //                 </Form.Control.Feedback>
// //               </InputGroup>
// //             </Form.Group>
// //           </Row>
// //           <Row className="mb-3">
// //             <Form.Group as={Col} md="6" controlId="validationFormik03">
// //               <Form.Label>City</Form.Label>
// //               <Form.Control
// //                 type="text"
// //                 placeholder="City"
// //                 name="city"
// //                 value={values.city}
// //                 onChange={handleChange}
// //                 isInvalid={!!errors.city}
// //               />

// //               <Form.Control.Feedback type="invalid">
// //                 {errors.city}
// //               </Form.Control.Feedback>
// //             </Form.Group>
// //             <Form.Group as={Col} md="3" controlId="validationFormik04">
// //               <Form.Label>State</Form.Label>
// //               <Form.Control
// //                 type="text"
// //                 placeholder="State"
// //                 name="state"
// //                 value={values.state}
// //                 onChange={handleChange}
// //                 isInvalid={!!errors.state}
// //               />
// //               <Form.Control.Feedback type="invalid">
// //                 {errors.state}
// //               </Form.Control.Feedback>
// //             </Form.Group>
// //             <Form.Group as={Col} md="3" controlId="validationFormik05">
// //               <Form.Label>Zip</Form.Label>
// //               <Form.Control
// //                 type="text"
// //                 placeholder="Zip"
// //                 name="zip"
// //                 value={values.zip}
// //                 onChange={handleChange}
// //                 isInvalid={!!errors.zip}
// //               />

// //               <Form.Control.Feedback type="invalid">
// //                 {errors.zip}
// //               </Form.Control.Feedback>
// //             </Form.Group>
// //           </Row>
// //           <Form.Group className="mb-3">
// //             <Form.Check
// //               required
// //               name="terms"
// //               label="Agree to terms and conditions"
// //               onChange={handleChange}
// //               isInvalid={!!errors.terms}
// //               feedback={errors.terms}
// //               feedbackType="invalid"
// //               id="validationFormik0"
// //             />
// //           </Form.Group>
// //           <Button type="submit">Submit form</Button>
// //         </Form>
// //       )}
// //     </Formik>
// //   );
// // }

// // export default FormikForm;




// // import React, { useState } from 'react'
// // import { Form } from 'react-bootstrap'

// // const RBFormContr = () => {
// //   const [hobbies, setHobbies] = useState([
// //     { id: 1, name: "Music", label: "option 1" },
// //     { id: 2, name: "Sports", label: "option 2" },
// //     { id: 3, name: "Reading", label: "option 3" }
// //   ])
// //   return
// //   <div>
// //     <pre>{JSON.stringify(hobbies, null, 2)}</pre>
// //       {hobbies.map((hobby) => {

      

// //   return (
// //     <Form.Check key={hobby.id}
// //       type="checkbox"
// //       id={hobby.id}
// //       label={hobby.label}
// //       name={hobby.name}
// //     />
// //   )
// //       })}
// //     </div>
// //     // <Form
// //     // <div>
// //     //      <Form.Control size="lg" type="text" placeholder="Large text" />
// //     //   <br />
// //     //   <Form.Control type="text" placeholder="Normal text" />
// //     //   <br />
// //     //   <Form.Control size="sm" type="text" placeholder="Small text" />
    
      
// //     // </div>
  
// // }

// // export default RBFormContr
