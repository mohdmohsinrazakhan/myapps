const Button = () => {
  return<button className={props.type}>This is {props.type}Button</button>
}
export  const Button2 = () => {
  return<button>Named export Button</button>
}
export const Button3 = () => {
  return<button>Named export Button3</button>
}
export const Button4 = () => {
  return<button>Named export Button4</button>
}

//----------------------------------
//_______________
// const Button = () => {
//   return (
//     <button>Submit</button>
//   )
// }

// export default Button

// export default Button = () => {
//     return <button>Submitted</button>
// }
// function Button() {
// return button>Submit</button>
// }