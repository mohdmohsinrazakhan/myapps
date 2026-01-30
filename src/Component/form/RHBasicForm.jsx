import React from 'react'
import { Button, Form } from 'react-bootstrap';
import { useForm } from 'react-hook-form';

const RHBasicForm = () => {
    const {formState: {errors}, register, handleSubmit } = useForm(); 
  return (

    <div> React Hook Form
        <Form onSubmit={handleSubmit((data) => console.log(data))}>
        <Form.Group className="mb-3" controlId="firstName">
            <Form.Label>First Name</Form.Label>
            <Form.Control type="text"  {...register("firstName", {required: "First Name is required"})} />
            {errors.firstName && <p className="text-danger">{errors.firstName.message}</p>}

             
        </Form.Group>
        <Form.Group className="mb-3" controlId="age">
            <Form.Label>Age (min , max)</Form.Label>


            <Form.Control type="number" {...register("age", {required: "Age is required", min:{value:18, message:"Min age is 18"}, max:{value:65, message:"Max age is 65"}})} />
            <div className="text-danger">{errors?.age?.message}</div>
        </Form.Group>
       
        <Form.Group className="mb-3" controlId="password">
            <Form.Label>password (minLength , maxLength)</Form.Label>


            <Form.Control type="password" {...register("password", {required: "password is required", 
                minLength:{
                    value:8,
                     message:"Minimum length is 8"},
                maxLength:
                {value:12, message:"Maximum length is 12"},
                validate:(value) => {
                    if (!value) return true;
                    if (value.includes(" ")) return "Password should not contain spaces";

                    const hasSpecialLetter = /[!@#$%^&*(),.?":{}|<>]/.test(value);
                    const hasNumber = /\d/.test(value);
                    if (!hasSpecialLetter || !hasNumber) {
                        return "Password must contain at least one special character and one number";
                    }
                    return true;
                }
                })} />
            <div className="text-danger">{errors?.password?.message}</div>
        </Form.Group>

        <Form.Group className="mb-3" controlId="email">
            <Form.Label>Email</Form.Label>
             <Form.Control type="email" 
                {...register("email", 
                         { required: " email is required.",
                           pattern: { 
                               value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                              message: "Please enter a valid email address",

                              validate:(value) => {
                    if (!value) return true;
                    if (value.includes(" ")) return "Password should not contain spaces";

                    const hasSpecialLetter = /[!@#$%^&*(),.?":{}|<>]/.test(value);
                    const hasNumber = /\d/.test(value);
                    if (!hasSpecialLetter || !hasNumber) {
                        return "Password must contain at least one special character and one number";
                    }
                    return true;
                }
                          } } )
                } />
 <div className="text-danger">{errors?.email?.message}</div>
 </Form.Group>
      
        
        <Form.Group className="mb-3" controlId="startingDate">
            <Form.Label>Starting Date </Form.Label>


            <Form.Control type="date" {...register("startingDate",
            {required: "Starting Date is required",

                validate:(value) => 
                    {
                    const today = new Date();
                    const selectedDate = new Date(value);
                    return(selectedDate < today || "Starting date cannot be in the future")
                }
                 })} />
            <div className="text-danger">{errors?.startingDate?.message}</div>
                {/* ////////  min:{value:18, message:"Min age is 18"}, max:{value:65, message:"Max age is 65"} */}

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
         <div className="text-danger">{errors?.startingDate?.message}</div>

        </Form.Group>
        <Form.Group className="mb-3" controlId="Document">
            <Form.Label>File</Form.Label>


            <Form.Control  type="file"
                {...register("profilePicture",  { required: "Profile picture is required.",
                    validate: {
                         acceptedFormats: (value) => {
                              if (!value || value.length === 0) return true; // Skip validation if no file is selected
                              const file = value[0]; // Assuming single file upload
                             const acceptedFormatList = [ "image/jpeg", "image/png","image/gif" ];
                             return ( acceptedFormatList.includes(file.type) || "Only JPEG, PNG, and GIF images are allowed." );
                       },
                            fileSize: (value) => {
                            if (!value || value.length === 0) return true;
                            const file = value[0];
                            const maxSize = 5 * 1024 * 1024; // 5MB in bytes
                            return ( file.size <= maxSize || "File size must be less than 5MB.");
                      }

                 }
                }


                    )
                    } 
                    />

            <div className="text-danger">{errors?.file?.message}</div>
        </Form.Group>
        <Button type="submit">Submit</Button>

        </Form>
    </div>
  )
}

export default RHBasicForm
