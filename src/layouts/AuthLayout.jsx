// import React from 'react'
// import { Outlet,NavLink } from "react-router-dom"

// const AuthLayout = () => {
//     return (
//         <div className="container">
//             <div className="row">
//                 <div className="col-md-3">
//                     Static Navbar (Static)

//                     <ul>
//                         <li>
//                             <NavLink to="/Profile">Profile </NavLink>
                            
//                         </li>
//                         <li>
//                             <NavLink to="/todolist">todolist </NavLink>
                            
//                         </li>
//                          <li>
//                             <NavLink to="/todoapp">TodoApp </NavLink>
                            
//                         </li> 
//                         <li>
//                             <NavLink to="/useState-Counter1">Counter1 </NavLink>
                            
//                         </li>
//                         <li>
//                             <NavLink to="/useReducer-counter2">Counter2 </NavLink>
                            
//                         </li>
//                         <li>
//                             <NavLink to="/home">Home </NavLink>
                            
//                         </li>

//                     </ul>
//                 </div>
//                 <div className="col-md-9 border-1"> 
//                     This is AuthLayout
//                     Component (Dynamic - Component)
//                     <Outlet/>
//                 </div>

//             </div>

//         </div>
//     )
// }
// export default AuthLayout
import React from 'react'
import { Outlet } from 'react-router-dom'

const AuthLayout = () => {
  return (
    <div className='container'>
        <div className='row'>
            <div className='col-12'>
                <Outlet />

            </div>

        </div>

    </div>
     )
}

export default AuthLayout
    // <div style={{ minHeight: '100vh', display: 'flex' }}>
      
    //   {/* Left Side (optional info) */}
    //   <div style={{
    //     flex: 1,
    //     background: '#f5f5f5',
    //     display: 'flex',
    //     alignItems: 'center',
    //     justifyContent: 'center'
    //   }}>
    //     <h2>Welcome Back 👋</h2>
    //   </div>

    //   {/* Right Side (Auth Pages) */}
    //   <div style={{
    //     flex: 1,
    //     display: 'flex',
    //     alignItems: 'center',
    //     justifyContent: 'center'
    //   }}>
    //     <Outlet />
    //   </div>

    // </div>
 


