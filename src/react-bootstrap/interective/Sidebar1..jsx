// import React, { useState } from "react";
// import { Link } from "react-router-dom";
// import { ListGroup, Collapse } from "react-bootstrap";
// import {
//   Box,
//   ClipboardCheck,
//   RBBadges,
//   Bootstrap,
//   CardList,
//   ArrowRepeat,
//   CardChecklist
// } from "react-bootstrap-icons";

// const Sidebar = () => {
//   const [open, setOpen] = useState(false);

//   return (
//     <div className="p-3 bg-light rounded shadow-sm" style={{ width: "250px" }}>
//       <h5 className="fw-bold mb-3">React Components</h5>
//       <ListGroup variant="flush">
//         <ListGroup.Item>
//           <ClipboardCheck className="me-2" />
//           <Link to="/todo-list" className="text-decoration-none fw-semibold">
//             Todo List
//           </Link>
//         </ListGroup.Item>

//         <ListGroup.Item
//           action
//           onClick={() => setOpen(!open)}
//           aria-controls="bootstrap-collapse"
//           aria-expanded={open}
//         >
//           <Box className="me-2" />
//           Bootstrap
//         </ListGroup.Item>

//         <Collapse in={open}>
//           <div id="bootstrap-collapse" className="ms-4">
//             <ListGroup variant="flush">
//               <ListGroup.Item>
//                 <Badge className="me-2" /> RBBadges
//               </ListGroup.Item>
//               <ListGroup.Item>
//                 <Bootstrap className="me-2" /> RBBreadcrumb
//               </ListGroup.Item>
//               <ListGroup.Item>
//                 <CardList className="me-2" /> RBButtons
//               </ListGroup.Item>
//               <ListGroup.Item>
//                 <ArrowRepeat className="me-2" /> RBSpinner
//               </ListGroup.Item>
//               <ListGroup.Item>
//                 <CardChecklist className="me-2" /> Cards
//               </ListGroup.Item>
//             </ListGroup>
//           </div>
//         </Collapse>
//       </ListGroup>
//     </div>
//   );
// };

// export default Sidebar;
