import { yupResolver } from '@hookform/resolvers/yup';
import React from 'react'
import { Button, Form } from 'react-bootstrap';
import { ArrowRight, ArrowRightCircle } from 'react-bootstrap-icons';
import {  useForm,  } from 'react-hook-form';
import * as yup from 'yup';
import { toast , ToastContainer } from 'react-toastify';

const RHFYup = () => {
  const notify = () => toast("Form submitted successfully ");
     
      const handleRHFSubmit =(data)  => {
             console.log("Form submitted ")
        console.log(JSON.stringify (data));
      }
        const schema = yup.object().shape({
            firstName: yup.string().required("First name is required"),


            age: yup.number().required("Age is required")
            .typeError("Age must be between 18 to 50")
            .min(18, "Min age is 18")
            .max(50, "Max age is 50"),
            password: yup.string()
            .required("Password is required")
            .min(6, "password must be greater 6")
            .max(10, "password must be less then 10")
            .matches(/[!@#$%^&*(),.?":{}|<>]/, "Password must containt at least one special charecter")
            .matches(/\d/, "password must contain at least one digit")
            .test("CheckInBetweenSpace", "Password can not contain spaces", (value) => {
              //if (value.includes(" ") ) return false ; else return true;
              if (!value.includes(" ")) ;
              return true;

            }) ,
            confirmPassword: yup.string()
            .required("Confirm Password is required")
            .test("matchpassword", "Password and Confirm Password must match",  (value) => {
              return value ===  password.value;
            }),
            email: yup.string()
            .required("Email is required")

            .matches(/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i, "Please enter a valid email address"),
            // .test("email", "Email must be a valid email address", (value) => {
             
           // })
           date: yup.date()
            .required("Date is required")
            .typeError("Please Select country")
               

            .test("ValidDate", "Select date before today's date", (value) => {
              if (!value) return true
              const today = new Date()
              const selectedDate = new Date(value)
              return selectedDate < today;

            }),
            country: yup.array()
            .required("Country is required")
            .min(2, "Select at least 2 countries")
            .test ("minSelected", "Select at least 2 countries", (value) => {
              if (!value) return false;

              return value.length >=2;
            }),
            Document: yup.mixed()
            .required("Please select a file")
            .test("fileformat", "Only PDF or DOCX files are allowed"
              ,
               (value) => {
                
                if (!value || !value[0]) return false;
                  const file = value[0];
                  const allowedTypes = ["application/pdf", "application/vnd.openxmlformats-officedocument.wordprocessingml.document",];
                  return allowedTypes.includes(file.type);

              })
               .test("fileSize", "File size must be less than 5MB", (value) => {
                if (!value || !value[0]) return false;
                const file = value[0];
                return file.size <= 5 * 1024 * 1024; // 5MB limit
                 }),
                  hobby: yup.array()
    .required("Hobby is required")
    .typeError("Please select at least two hobbies")
    .min(2, "Select at least one hobby")
    .test("minSelected", "Select at least two hobby", (value) => {
      if (!value) return false;
      return value.length >= 1;
    }),
    gender: yup.string()
    .required ("Gender is required")
    .typeError("Please select a gender")
    .oneOf(["male", "female", "other"], "Please select a valid gender"),



      });
       const {formState: {errors}, register,
        handleSubmit,
        reset } =
         useForm({
        resolver: yupResolver (schema),
        defaultValues: {
          firstName: "",
          age: "",
          password: "",
          confirmPassword: "",
          date: "",
          email: "",
          country: [],
          Document: null
        }
      });
     const handleReset = () => {
  reset();
};

      
  

  return (
    <div className="d-flex align-items-center gap-2">
      <h3>RHFYup</h3>
      <button onClick={notify}>Notify!</button>
        <ToastContainer />
     
      <Form onSubmit={handleSubmit (handleRHFSubmit)}>
        <Form.Group className="mb-3" controlId="firstName">
            <Form.Label>First Name(required)</Form.Label>
            <Form.Control type="text" {...register("firstName"
              // , {required: firstName}
              )} />
           {/* {errors.firstName && ( */}
            <div className="text-danger">
              {errors?.firstName?.message}
            </div>
          {/* )} */}
             
        </Form.Group>
        <Form.Group className="mb-3" controlId="age">
                    <Form.Label>Age (min , max)</Form.Label>
        
        
                    <Form.Control type="number" {...register("age", {required: "Age is required"})} />
                    <div className="text-danger">{errors?.age?.message}</div>
                </Form.Group>
        <Form.Group className="mb-3" controlId="password">
                    <Form.Label>Password (minLenght , maxLenght,validate)</Form.Label>
        
        
                    <Form.Control type="password" {...register("password")} />
                    <div className="text-danger">{errors?.password?.message}</div>
                </Form.Group>
        <Form.Group className="mb-3" controlId="confirmPassword">
                    <Form.Label>Confirm Password</Form.Label>
        
        
                    <Form.Control type="password" {...register("confirmPassword")} />
                    <div className="text-danger">{errors?.confirmPassword?.message}</div>
                </Form.Group>
        <Form.Group className="mb-3" controlId="date">
                    <Form.Label>date</Form.Label>
        
        
                    <Form.Control type="date" {...register("date")} />
                    <div className="text-danger">{errors?.date?.message}</div>
                </Form.Group>
                 <Form.Group className="mb-3" controlId="email">
                      <Form.Label>Email</Form.Label>
                        <Form.Control type="email" 
                          {...register("email", 
                                  // { required: " email is required.",
                                  //   pattern: { 

                      //                   value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      //               message: "Please enter a valid email address",
                                  
                      //                 validate:(value) => {
                      //         if (!value) return true;
                      //         if (value.includes(" ")) return "Password should not contain spaces";
                                        
                      //         const hasSpecialLetter = /[!@#$%^&*(),.?":{}|<>]/.test(value);
                      //     const hasNumber = /\d/.test(value);
                      //     if (!hasSpecialLetter || !hasNumber) {
                      //         return "Password must contain at least one special character and one number";
                      //     }
                      //     return true;
                      // }
                      //           }

                          //  }
                          //  }
                           )
                      } />
                 <div className="text-danger">{errors?.email?.message}</div>
                 </Form.Group>
                  <Form.Group className="mb-3" controlId="country">
                             <Form.Label>Country</Form.Label>
                             <Form.Select multiple {...register("country", 
                             {required: "Country is required",
                                 
                             validate: (value) => 
                                 { return value.length >= 2 || "Select at least 2 countries" }
                              
                             })} >
                                 <option value="">Select Country</option>
                                 <option value="INDIA">INDIA</option>
                                 <option value="USA">USA</option>
                                 <option value="Canada">Canada</option>
                                 <option value="UK">UK</option>
                                 <option value="UAE">UAE</option>
                             </Form.Select>
                          <div className="text-danger">{errors?.country?.message}</div>
                 
                         </Form.Group>
                          <Form.Group className="mb-3" controlId="Document">
                        <Form.Label>File</Form.Label>
            
            
                        <Form.Control  type="file"
                            {...register("Document")} />

                        <div className="text-danger">{errors?.Document?.message}</div>
                    </Form.Group>
                    <Form.Group className="mb-3" controlId="hobby ">
                      <Form.Label>Hobby </Form.Label>
                      {["Reading", "Traveling", "Gaming", "Cooking"]
                        .map((hobby, index) =>  {
                          return (
                            <Form.Check
                              key={index}
                              type="checkbox"
                              id={ hobby }
                              value={hobby}
                              inline label={ hobby }
                              {...register("hobby")}
                            />
                          )

                        }  )}
                        <div className="text-danger">{errors?.hobby?.message}</div>
                        </Form.Group>
                    <Form.Group className="mb-3" controlId="gender ">
                      <Form.Label>Gender </Form.Label>
                      {["male", "female", "other"]
                       .map((gender, index) =>  {
                          return (
                            <Form.Check
                              key={index}
                              type="radio"
                              value={gender}
                              id={ gender }
                              inline label={ gender }
                              {...register("gender")}
                            />
                          )

                        }  )}
                        <div className="text-danger">{errors?.gender?.message}</div>
                        </Form.Group>
      
        <Button type="submit">Submit</Button>
        <Button variant="danger" type="button" onClick={handleReset} className="ms-2"> 
  Reset
</Button>
      </Form>

      
    </div>
  )
}

export default RHFYup
