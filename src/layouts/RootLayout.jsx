
import React, { useContext, useEffect, useState } from 'react'
import { Accordion, Button,Row, Col,Nav, Badge } from 'react-bootstrap'
import { Outlet,NavLink, useNavigate } from "react-router-dom"
import { UserContext, WishlistContext } from '../Component/context/Context'
import { Moon, Sun } from 'react-bootstrap-icons'

const RootLayout = () => {
    const [darkMode  , setDarkMode] = useState("light");
    useEffect(() => {
        const htmlElement = document.querySelector("html");
       htmlElement.setAttribute(
  "data-bs-theme",
  darkMode ? "dark" : "light"
);
localStorage.setItem("dark" , darkMode)


        console.log("dark mode is enabled")
    } , [darkMode])

    const {name} = useContext(UserContext)
    const {wishlistState} = useContext(WishlistContext)
    const navigate = useNavigate();
    const handleLogout = () => {
        localStorage.setItem("login", false);
        // localStorage.removeItem("login"); isse login key remove ho jayega
        navigate("/login");
            const login = localStorage.getItem("login");
            useEffect(() => {
                login === "false" && navigate("/login");
            } , [login ,navigate])

        
    }
    return (
        <div className="container">
            <div className="row min-vh-100"> 
                   <div className="col-md-3 bg-light p-3 border-cend">
                     REACT BOOTSTRAP
                      (BOOTSTRAP)
                     <h5 className="text-center mb-5"></h5>
                     <div className="nav flex-column gap-2">

                        {/* <div className="d-flex justify-content-center gap-3">
  */}

             

               {/* <div className="p-4 flex-grow-1" center></div> */}
                    
                   {/* <Nav className="nav flex-column" defaultActiveKey="/home">
      <Nav.Link href="/home">Active</Nav.Link>
      <Nav.Link eventKey="link-1">Link</Nav.Link>
      <Nav.Link eventKey="link-2">Link</Nav.Link> 

                     */}
                     <Accordion defaultActiveKey="" className="pb-3">
    <Accordion.Item eventKey="0">
        <Accordion.Header>Non Interactive Components</Accordion.Header>
        <Accordion.Body className="m-0 p-0">
            <ul className="nav flex-column">
                <li className="list-group-item">
                    <NavLink to="/rbbadges"> <i className='bi bi-arrow-right-circle'></i> RBBadges</NavLink>
                </li>
            </ul>
        </Accordion.Body>
    </Accordion.Item>
                     </Accordion>
                      <Accordion defaultActiveKey="" className="pb-3">
    <Accordion.Item eventKey="0">
        <Accordion.Header>Use_Hooks</Accordion.Header>
        <Accordion.Body className="m-0 p-0">
            <ul className="nav flex-column">
                <li className="list-group-item">
                    <NavLink to="/use-memo-hook"> <i className='bi bi-arrow-right-circle'></i> UseMemoHook</NavLink><br />
                    <NavLink to="/use-ref-hook"> <i className='bi bi-arrow-right-circle'></i> UseRefHook</NavLink><br />
                    <NavLink to="/use-effect-hook"> <i className='bi bi-arrow-right-circle'></i> UseEffectHook</NavLink><br />
                </li>
            </ul>
        </Accordion.Body>
    </Accordion.Item>
                     </Accordion>


                      <ul className="nav flex-column gap-2">
                       
                       
                       
                         <li>
                            <NavLink to="*">NotFound404 </NavLink>
                            
                        </li>
                         <li>
                            <NavLink to="/bootstrap1">Bootstraps1 </NavLink>
                            
                        </li>
                        <li className="nav-item">
                            <NavLink to="/Profile">Profile </NavLink>
                            
                        </li>
                        <li>
                            <NavLink to="/todolist">todolist </NavLink>
                            
                        </li>
                        <li>
                            <NavLink to="/todoapp">TodoApp </NavLink>
                            
                        </li> 
                        <li>
                            <NavLink to="/useState-Counter1">Counter1 </NavLink>
                            
                        </li>
                        <li>
                            <NavLink to="/useReducer-counter2">Counter2 </NavLink>
                            
                        </li>
                       
                        <li>
                            <NavLink to="/home">Home </NavLink>
                            
                        </li>
                        <li>
                            <NavLink to="/rbpagination">RBPagination</NavLink>
                            
                        </li>
                        {/* <li>
                            <NavLink to="/rb-accordion">RBAccordion</NavLink>
                            
                        </li> */}
                         <li>
                            <NavLink to="/rbprogressbar">Progressbar1</NavLink>
                            
                        </li> 
                        <li>
                            <NavLink to="/rblistgroup">RBListGroup</NavLink>
                            
                        </li>
                         <li className="nav-item">
                            <NavLink to="/rbgrid">RBGrid</NavLink>
                            
                        </li>

                        <li className="nav-item">
                            <NavLink to="/dropdown1">Dropdown1</NavLink>
                            
                        </li>
                        
                        <li>
                            <NavLink to="/rbbutton">RBButton</NavLink>
                            
                        </li>
                        <li>
                            <NavLink to="/rbbadges">RBBadges</NavLink>
                            
                        </li>
                        <li>
                            <NavLink to="/breadcrumb">RBBreadcrumb</NavLink>
                            
                        </li>
                        <li>
                            <NavLink to="/reactbadg">ReactBadg</NavLink>
                            
                        </li>
                       
                            
                        
                        <li>
                            <NavLink to="/model">Model1 </NavLink>
                            
                        </li>
                        <h3>Form Validations</h3>
                         <li>
                            <NavLink to="/formikform">FormikForm </NavLink>
                            
                        </li>
                         {/* <li>
                            <NavLink to="/basicform">RHBasicForm </NavLink>
                            
                        </li> */}
                         <li>
                            <NavLink to="/rhbasicform">RHBasicForm </NavLink>
                            
                        </li>
                         <li className="nav-item">
                            <NavLink to="/rbformcont">RBFormContr</NavLink>
                            
                        </li>
                        <li>
                            <NavLink to="/formcontrol">FormControl</NavLink>
                            
                        </li>
                        <li>
                            <NavLink to="/rhfyup">RHFYup</NavLink>
                            
                        </li>
                       
                       
                      
                    </ul>
                    <ul className="nav flex-column gap-2">
                       
                        <h3>This is for State Management</h3>

                         <li>
                            <NavLink to="/state">StateManagement</NavLink>
                            
                        </li>
                         <li>
                            <NavLink to="/product">Product</NavLink>
                            
                        </li>
                         <li>
                            <NavLink to="/wishlist">WishList</NavLink>
                            
                        </li>
                         <li>
                            <NavLink to="/cartlist">CartList</NavLink>
                            
                        </li>
                        {/* <li>
                            <NavLink to="/wishlist">WishList</NavLink>

                        </li> */}
                    </ul>

                    <ul className="nav flex-column gap-2 Col-1" >
                       
                        <h3>Dynamic routing</h3>

                        <li>
                            <NavLink to="/blogs">Blogs</NavLink>
                        </li>
                        <li>
                            <NavLink to="/blogsd/:id">BlogDetails</NavLink>
                        </li>
                        <li>
                            <NavLink to="/navigatehook">NavigateHook</NavLink>
                        </li>
                        <li>
                            <NavLink to="/navigatepage">NavigatePage</NavLink>
                        </li>
                        </ul>
                        <ul>
                        <h3>Authentication</h3>
                        <li>
                            <NavLink to="/auth">AuthLayout</NavLink>
                        </li>
                        <li>
                            <NavLink to="/login">LoginDetail</NavLink>
                        </li>
                        </ul>
                        <ul>
                            
                        </ul>


                     {/* </Nav> */}
                     </div>
                      

                </div>
                <div className="col-md-9 border border-1 p-4">
          {/* <div className="border rounded p-3 bg-white"></div> */}
                <div className="col-md-9"> 
                    <Row>
                        <Col>
                     <br />
                     <hr />
              

                      Welcome to {name}
                      <NavLink variant='outline-primary' className="btn ms-2" to="/wishlist">
                        WishList<Badge>{wishlistState.wishlistItem.length}</Badge>
                      </NavLink>
                      <Button onClick={handleLogout}>Logout</Button>
                      {/* <Badge onClick={() => setDarkMode(!darkMode)} className="ms-2 rounded-5 p-2 " 
                        bg={darkMode ? "dark" : "light"}
                           style={{ cursor: "pointer" }}
                         role="button">
                            {darkMode}  <Sun size={20} style={{ color: "#6f42c1" }} /> : <Moon size={20} style={{color:"#6f42c1"}} />
                        </Badge> */}
                        <Badge
  onClick={() => setDarkMode(prev => !prev)}
  className="ms-2 rounded-circle p-2"
  bg={darkMode ? "dark" : "light"}
  style={{ cursor: "pointer" }}
  role="button"
>
  {darkMode ? (
    <Sun size={20} style={{ color: "#6f42c1" }} />
  ) : (
    <Moon size={20} style={{ color: "#6f42c1" }} />
  )}
</Badge>
<hr />

                      
                       </Col>
                      </Row>
                      {/* <pre>
                        {JSON.stringify (wishlistState.wishlistItem,null,2)}

                        </pre>
       */}
                             {/* <pre>
                      </pre>
                     <hr /> */}
                    <Outlet/>
                    
                </div>
                </div>

                


            </div>

         </div>
    )
}
export default RootLayout
// // const RootLayout = () => {
// //   return (
// //     <div className="container-fluid">
// //       <div className="row min-vh-100">

// //         {/* SIDEBAR */}
// //         <div className="col-md-3 bg-light border-end p-2">
// //           <h5 className="text-center mb-3">REACT BOOTSTRAP</h5>

// //           <Accordion alwaysOpen>

// //             {/* NON INTERACTIVE */}
// //             <Accordion.Item eventKey="0">
// //               <Accordion.Header>
// //                 Non Interactive Components
// //               </Accordion.Header>

// //               <Accordion.Body className="p-0">
// //                 <ul className="nav flex-column">
// //                   <li className="nav-item">
// //                     <NavLink className="nav-link" to="/badges">Badges</NavLink>
// //                   </li>
// //                   <li className="nav-item">
// //                     <NavLink className="nav-link" to="/button">Button</NavLink>
// //                   </li>
// //                   <li className="nav-item">
// //                     <NavLink className="nav-link" to="/breadcrumb">Breadcrumb</NavLink>
// //                   </li>
// //                   <li className="nav-item">
// //                     <NavLink className="nav-link" to="/buttongroup">Button Group</NavLink>
// //                   </li>
// //                   <li className="nav-item">
// //                     <NavLink className="nav-link" to="/cards">Cards</NavLink>
// //                   </li>
// //                   <li className="nav-item">
// //                     <NavLink className="nav-link" to="/images">Images</NavLink>
// //                   </li>
// //                   <li className="nav-item">
// //                     <NavLink className="nav-link" to="/listgroup">ListGroup</NavLink>
// //                   </li>
// //                   <li className="nav-item">
// //                     <NavLink className="nav-link" to="/figure">Figure</NavLink>
// //                   </li>
// //                 </ul>
// //               </Accordion.Body>
// //             </Accordion.Item>

// //             {/* INTERACTIVE */}
// //             <Accordion.Item eventKey="1">
// //               <Accordion.Header>
// //                 Interactive Components
// //               </Accordion.Header>

// //               <Accordion.Body className="p-0">
// //                 <ul className="nav flex-column">
// //                   <li className="nav-item">
// //                     <NavLink className="nav-link" to="/dropdown">Dropdown</NavLink>
// //                   </li>
// //                   <li className="nav-item">
// //                     <NavLink className="nav-link" to="/modal">Modal</NavLink>
// //                   </li>
// //                   <li className="nav-item">
// //                     <NavLink className="nav-link" to="/carousel">Carousel</NavLink>
// //                   </li>
// //                 </ul>
// //               </Accordion.Body>
// //             </Accordion.Item>

// //           </Accordion>
// //         </div>

// //         {/* CONTENT */}
// //         <div className="col-md-9 p-4">
// //           <Outlet />
// //         </div>

// //       </div>
// //     </div>
// //   );
// // };

// // export default RootLayout;
// import React from 'react'
// import { NavLink, Outlet } from 'react-router-dom'

// const RootLayout = () => {
//   return (
//     <div className="container-fluid">
//       <div className="row min-vh-100">

//         {/* SIDEBAR */}
//         <div className="col-md-3 bg-light p-3 border-end">
//           <h5 className="text-center mb-3">
//             REACT BOOTSTRAP
//           </h5>

//           <ul  variant="primary" className="nav flex-column gap-02">

//             {[
//               ["RBGrid", "/rbgrid"],
//               ["Dropdown1", "/dropdown1"],
//               ["RBFormContr", "/rbformcont"],
//               ["RBPagination", "/rbpagination"],
//               ["RBListGroup", "/rblistgroup"],
//               ["FormControl", "/formcontrol"],
//               ["RBButton", "/rbbutton"],
//               ["RBBadges", "/rbbadges"],
//               ["Breadcrumb", "/breadcrumb"],
//               ["Profile", "/profile"],
//               ["TodoList", "/todolist"],
//               ["TodoApp", "/todoapp"],
//               ["Counter1", "/useState-Counter1"],
//               ["Counter2", "/useReducer-counter2"],
//               ["Home", "/home"],
//               ["Modal", "/model"],
//             ].map(([label, path]) => (
//               <li className="nav-item" key={path}>
//                 <NavLink
//                   to={path}
//                   className={({ isActive }) =>
//                     `nav-link ${isActive ? "active fw-bold text-primary" : ""}`
//                   }
//                 >
//                   {label}
//                 </NavLink>
//               </li>
//             ))}

//             <hr />
//             <h6>Form Validations</h6>

//             <li className="nav-item">
//               <NavLink
//                 to="/formikform"
//                 className={({ isActive }) =>
//                   `nav-link ${isActive ? "active fw-bold" : ""}`
//                 }
//               >
//                 FormikForm
//               </NavLink>
//             </li>

//             <li className="nav-item">
//               <NavLink
//                 to="/rhbasicform"
//                 className={({ isActive }) =>
//                   `nav-link ${isActive ? "active fw-bold" : ""}`
//                 }
//               >
//                 RHBasicForm
//               </NavLink>
//             </li>

//           </ul>
//         </div>

//         {/* CONTENT */}
//         <div className="col-md-9 p-4 border-1">
//           <Outlet />
//         </div>

//       </div>
//     </div>
//   )
// }

//export default RootLayout


//import App from '../App.css'
// import React from "react";
// import { Accordion } from "react-bootstrap";
// import { NavLink ,Outlet} from "react-router-dom";