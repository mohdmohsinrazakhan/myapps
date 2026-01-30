// import { Routes } from "react-router-dom";
// import TodoList from "../Component/TodoList";
// import Profile1 from "../Component/Profile1";
// import 

// function App() {
//     return (
//         <>
//         <BrowserRouter>
//         <Routes>
//             <Route element={<RootLayout/>}/>
//             <Route index element={<Home/>}/>
//             <Route path='useState-counter' element={<Counter1/>}/>
//             <Route path='useReducercounter' element={<Counter2/>}/>
//             <Route path='todolist' element={<TodoList/>}/>
//             <Route path='Profile' element={<Profile1/>}/>

//         </Routes>
        
//         </BrowserRouter>
//         </>
//     )
// }

// import React, { useContext } from 'react'
// import { Accordion, Button,Row, Col,Nav, Badge } from 'react-bootstrap'
// import { Outlet,NavLink } from "react-router-dom"
// import { UserContext, WishlistContext } from '../Component/context/Context'
// //import App from '../App.css'
// // import React from "react";
// // import { Accordion } from "react-bootstrap";
// // import { NavLink ,Outlet} from "react-router-dom";

// const RootLayout = () => {
//     const {name} = useContext(UserContext)
//     const {wishlistState} = useContext(WishlistContext)
//     return (
//         <div className="container">
//             <div className="row min-vh-100"> 
//                    <div className="col-md-3 bg-light p-3 border-cend">
//                      REACT BOOTSTRAP
//                       (BOOTSTRAP)
//                       <Accordion defaultActiveKey="">
//                      <h5 className="text-center mb-5"></h5>
//                      <div className="nav flex-column gap-2">
//                         {/* <div className="d-flex justify-content-center gap-3">
//   */}

             

//                {/* <div className="p-4 flex-grow-1" center></div> */}
                    
//                    {/* <Nav className="nav flex-column" defaultActiveKey="/home">
//       <Nav.Link href="/home">Active</Nav.Link>
//       <Nav.Link eventKey="link-1">Link</Nav.Link>
//       <Nav.Link eventKey="link-2">Link</Nav.Link> 
//                      */}

//                       <ul className="nav flex-column gap-2">
                       
                       
                       
//                          <li>
//                             <NavLink to="*">NotFoundErr </NavLink>
                            
//                         </li>
//                          <li>
//                             <NavLink to="/bootstrap1">Bootstraps1 </NavLink>
                            
//                         </li>
//                         <li>
//                             <NavLink to="/Profile">Profile </NavLink>
                            
//                         </li>
//                         <li>
//                             <NavLink to="/todolist">todolist </NavLink>
                            
//                         </li>
//                         <li>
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
//                         <li>
//                             <NavLink to="/rbpagination">RBPagination</NavLink>
                            
//                         </li>
//                         {/* <li>
//                             <NavLink to="/rb-accordion">RBAccordion</NavLink>
                            
//                         </li> */}
//                          <li>
//                             <NavLink to="/rbprogressbar">Progressbar1</NavLink>
                            
//                         </li> 
//                         <li>
//                             <NavLink to="/rblistgroup">RBListGroup</NavLink>
                            
//                         </li>
//                          <li className="nav-item">
//                             <NavLink to="/rbgrid">RBGrid</NavLink>
                            
//                         </li>

//                         <li className="nav-item">
//                             <NavLink to="/dropdown1">Dropdown1</NavLink>
                            
//                         </li>
                        
//                         <li>
//                             <NavLink to="/rbbutton">RBButton</NavLink>
                            
//                         </li>
//                         <li>
//                             <NavLink to="/rbbadges">RBBadges</NavLink>
                            
//                         </li>
//                         <li>
//                             <NavLink to="/breadcrumb">RBBreadcrumb</NavLink>
                            
//                         </li>
//                         <li>
//                             <NavLink to="/reactbadg">ReactBadg</NavLink>
                            
//                         </li>
                       
                            
                        
//                         <li>
//                             <NavLink to="/model">Model1 </NavLink>
                            
//                         </li>
//                         <h3>Form Validations</h3>
//                          <li>
//                             <NavLink to="/formikform">FormikForm </NavLink>
                            
//                         </li>
//                          {/* <li>
//                             <NavLink to="/basicform">RHBasicForm </NavLink>
                            
//                         </li> */}
//                          <li>
//                             <NavLink to="/rhbasicform">RHBasicForm </NavLink>
                            
//                         </li>
//                          <li className="nav-item">
//                             <NavLink to="/rbformcont">RBFormContr</NavLink>
                            
//                         </li>
//                         <li>
//                             <NavLink to="/formcontrol">FormControl</NavLink>
                            
//                         </li>
//                         <li>
//                             <NavLink to="/rhfyup">RHFYup</NavLink>
                            
//                         </li>
                       
                       
                      

//                     </ul>
//                     <ul className="nav flex-column gap-2">
                       
//                         <h3>This is for State Management</h3>

//                          <li>
//                             <NavLink to="/state">StateManagement</NavLink>
                            
//                         </li>
//                          <li>
//                             <NavLink to="/product">Product</NavLink>
                            
//                         </li>
//                          <li>
//                             <NavLink to="/wishlist">WishList</NavLink>
                            
//                         </li>
//                         {/* <li>
//                             <NavLink to="/wishlist">WishList</NavLink>

//                         </li> */}
//                     </ul>

//                     <ul className="nav flex-column gap-2 Col-1" >
                       
//                         <h3>Dynamic routing</h3>

//                         <li>
//                             <NavLink to="/blogs">Blogs</NavLink>
//                         </li>
//                         <li>
//                             <NavLink to="/blog/:id">BlogDetails</NavLink>
//                         </li>
//                         </ul>
//                      {/* </Nav> */}
//                      </div>
//                         </Accordion>

//                 </div>
//                 <div className="col-md-9 border border-1 p-4">
//           {/* <div className="border rounded p-3 bg-white"></div> */}
//                 <div className="col-md-9"> 
//                     <Row>
//                         <Col>
//                      <br />
              

//                       Welcome to {name}
//                       <NavLink variant='outline-primary' className="btn ms-2" to="/wishlist">
//                         WishList<Badge>{wishlistState.wishlistItem.length}</Badge>
//                       </NavLink>
                      
//                        </Col>
//                       </Row>
//                       {/* <pre>
//                         {JSON.stringify (wishlistState.wishlistItem,null,2)}

//                         </pre>
//        */}
//                              {/* <pre>
//                       </pre>
//                      <hr /> */}
//                     <Outlet/>
                    
//                 </div>
//                 </div>

                


//             </div>

//          </div>
//     )
// }
// export default RootLayout
// import React from 'react'
// import {Routes,Route} from "react-router-dom";

// import RootLayout from "../layouts/RootLayout";
// import TodoList from "../Component/TodoList";
// import Profile1 from "../Component/Profile1";
// import Counter1 from "../Component/Counter1";
// import Counter2 from "../Component/Counter2";
// import TodoApp from "../Component/TodoApp";
// import Home from "../Component/Home";
// import Bootstraps1 from '../react-bootstrap/Bootstraps1';
// import RBGrid from '../react-bootstrap/RBGrid';
// import RBBadges from '../react-bootstrap/RBBadges';
// import ReactBadg from '../react-bootstrap/ReactBadg';
// import RBBreadcrumb from '../react-bootstrap/RBBreadcrumb';
// import RBButton from '../react-bootstrap/RBButton';
// import RBListGroup from '../react-bootstrap/RBListGroup';
// import RBPagination from '../react-bootstrap/RBPagination';
// import Dropdown1 from '../react-bootstrap/interective/Dropdown1';
// import Modal1 from '../react-bootstrap/interective/Modal1';
// import FormControl from '../Component/form/FormControl';
// import RBFormContr from '../Component/form/RBFormContr';
// import FormikForm from '../Component/form/FormikForm';
//  import RHBasicForm from '../Component/form/RHBasicForm';

// import Progressbar from '../react-bootstrap/Progressbar1';
// import NotFoundErr from '../Component/NotFoundErr';
// import RHFYup from '../Component/form/RHFYup';
// import StateManagement from '../Component/StateManagement';
// import Product from '../Component/pages/Product';
// import WishList from '../Component/pages/WishList';
// import BlogDetails from '../Component/pages/blog/BlogDetails';
// import Blogs from '../Component/pages/blog/Blogs';
// // import WishList from '../Component/pages/WishList';
// //import RBAccordion from '../react-bootstrap/interective/RBAccordion';
// //import Progressbar from '../react-bootstrap/Progressbar';
// //import NonInteractiveComponent from '../react-bootstrap/interective/NonInteractiveComponent';
// //import { ArrowRight } from 'react-bootstrap-icons';
// //import Sidebar from '../react-bootstrap/interective/Sidebar.';
// //import ReactBadg from '../react-bootstrap/ReactBadg';
// // import RBBadges from '../react-bootstrap/RBBadges';

// const DeclarativeMode = () => {
//   return (
//     <>
//     <div className="container">
//       <sidebar />

//     <div className="row min-vh-100">

    
//   {/* <ArrowRight/> */}
//     <Routes >
//        <Route path="/" element={<RootLayout />}>

            
//             {/* <Route index element={<Home/>}/> */}

//             {/* <Route path="noninteractivecomponent" element={< NonInteractiveComponent/>} /> */}
//             <Route path="*" element={<NotFoundErr  />} />
//             <Route path="rbgrid" element={<RBGrid/>} />
//             <Route path="dropdown1" element={<Dropdown1/>} />
//             {/* <Route path="sidebar" element={<Sidebar/>} /> */}
//             {/* <Route path="rbbadges" element={<RBBadges/>} /> */}
//             <Route path="useState-counter1" element={<Counter1 />} />
//             <Route path="useReducer-counter2" element={<Counter2 />} />
//             <Route path="todolist" element={<TodoList />} />
//             <Route path="profile" element={<Profile1 />} />
//             <Route path="todoapp" element={<TodoApp/>}/>
//             <Route path="home" element={<Home/>}/>
//             <Route path="rbbadges" element={<RBBadges/>}/>
//             <Route path="rbprogressbar" element={<Progressbar/>}/>
//             <Route path="reactbadg" element={<ReactBadg/>}/>
//             <Route path="breadcrumb" element={<RBBreadcrumb/>}/>

//             <Route path="bootstrap" element={<Bootstraps1/>}/>
//             <Route path="rbbutton" element={<RBButton/>}/>
//             <Route path="rblistgroup" element={<RBListGroup/>}/>
//             <Route path="rbpagination" element={<RBPagination/>}/>
//             <Route path="model" element={<Modal1/>}/>

//             <Route path="formcontrol" element={<FormControl/>}/>
//             <Route path="rbformcont" element={<RBFormContr/>}/>
//             <Route path="formikform" element={<FormikForm/>}/>
//             <Route path="rhbasicform" element={<RHBasicForm/>}/>
//             <Route path="rhfyup" element={<RHFYup/>}/>
//             <Route path="state" element={<StateManagement/>}/>
//             <Route path="product" element={<Product/>}/>
//             <Route path="wishlist" element={<WishList/>}/>
//             <Route path="blogs" element={<Blogs/>}/>
//             <Route path="blogs/:id" element={<BlogDetails/>}/>

//             {/* <Route path="rb-accordion" element={<RBAccordion/>}/> */}
//             {/* <Route path="rbprogressbar" element={<Progressbar/>}/> */}

//             {/* <Route path="reactbadg" element={<ReactBadg/>}/> */}
//             {/* <Route path="badges" element={<RBBadges/>}/> */}

//           </Route>


//     </Routes>
//     </div>
//     </div>
//     </>
//   )
// }

// export default DeclarativeMode
