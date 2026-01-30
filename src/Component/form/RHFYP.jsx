// import { toast, ToastContainer } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css"

// const schema = yup.object({
//   firstName: yup.string().required("First name is required"),

//   age: yup.number()
//     .required("Age is required")
//     .typeError("Age must be between 18 to 50")
//     .min(18)
//     .max(50),

//   password: yup.string()
//     .required("Password is required")
//     .min(6)
//     .max(10)
//     .matches(/\d/, "Must contain one digit")
//     .matches(/[!@#$%^&*(),.?":{}|<>]/, "Must contain one special character")
//     .test("noSpace", "Password cannot contain spaces", v => !v?.includes(" ")),

//   confirmPassword: yup.string()
//     .required("Confirm Password is required")
//     .oneOf([yup.ref("password")], "Passwords must match"),

//   email: yup.string()
//     .required("Email is required")
//     .email("Invalid email"),

//   gender: yup.string().required("Gender is required"),

//   hobby: yup.array().min(2, "Select at least two hobbies"),

//   country: yup.array().min(2, "Select at least two countries"),

//   Document: yup.mixed().required("File is required"),
// });
// const RHFYup = () => {

//   const { register, handleSubmit, reset, formState:{ errors } } = useForm({
//     resolver: yupResolver(schema)
//   });

//   const onSubmit = (data) => {
//     console.log(data);

//     toast.success("Form submitted successfully 🎉", {
//       position: "top-right",
//       autoClose: 3000,
//       theme: "colored"
//     });

//     reset();
//   };
//     <h1>hook</h1>

//   const onError = () => {
//     toast.error("Please fix form errors ❌");
//   };

//   return (
//     <Form onSubmit={handleSubmit(onSubmit, onError)}>
      
//       {/* form fields here */}

//       <Button type="submit">Submit</Button>

//       <ToastContainer />
//     </Form>
//   );
// };

// export default RHFYup;
