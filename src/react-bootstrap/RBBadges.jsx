import React from "react";
import {Badge} from "react-bootstrap";
import "bootstrap-icons/font/bootstrap-icons.css";
import "bootstrap-icons/font/bootstrap-icons.css";

const RBBadges = () => {
  const employees = [
    {
      name: "Joseph Oden",
      dept: "Shop",
      salary: "$64,000",
      payDate: "Aug 3, 2024",
      status: "PENDING",
      employment: "Full-Time",
      profileImage: "https://randomuser.me/api/portraits/men/32.jpg"
    },
    {
      name: "Carol Brown",
      dept: "Support",
      salary: "$82,000",
      payDate: "Aug 6, 2024",
      status: "NEGOTIATING",
      employment: "Part-Time",
    },
    {
      name: "Peggy Castello",
      dept: "Design",
      salary: "$120,000",
      payDate: "Aug 13, 2024",
      status: "FAILED",
      employment: "Full-Time",
    },
    {
      name: "Katherine Grey",
      dept: "Sales",
      salary: "$75,000",
      payDate: "Aug 19, 2024",
      status: "PAID",
      employment: "Full-Time",
    },
    {
      name: "Sandra Palace",
      dept: "Design",
      salary: "$54,000",
      payDate: "Aug 22, 2024",
      status: "PENDING",
      employment: "Contractor",
    },
    {
      name: "Nelson Metz",
      dept: "Sales",
      salary: "$28,000",
      payDate: "Aug 27, 2024",
      status: "OVERDUE",
      employment: "Part-Time",
    },
    {
      name: "Roger Ryder",
      dept: "Sales",
      salary: "$93,000",
      payDate: "Aug 31, 2024",
      status: "PAID",
      employment: "Contractor",
    },
    {
      name: "Evan Walter",
      dept: "Support",
      salary: "$55,000",
      payDate: "Sep 5, 2024",
      status: "NEGOTIATING",
      employment: "Full-Time",
    },
    {
      name: "Julien Saint",
      dept: "Design",
      salary: "$87,000",
      payDate: "Sep 11, 2024",
      status: "PAID",
      employment: "Full-Time",
    },
  ];

  // Badge Color
  const statusColors = {
    PENDING: "warning",
    PAID: "success",
    FAILED: "danger",
    OVERDUE: "secondary",
    NEGOTIATING: "info",
  };

  return (
    <div className="container py-3">
      <h3 className="mb-3">Employee Payment Status</h3>

      <table className="table table-hover align-middle">
        <thead>
          <tr>
            <th>Employee</th>
            <th>Department</th>
            <th>Salary</th>
            <th>Payment Date</th>
            <th>Payment Status</th>
            <th>Employment Status</th>
          </tr>
        </thead>

        <tbody>
          {employees.map((emp, index) => (
            <tr key={index}>
              <td>
                <i className="bi bi-telephone me-2"></i>
                {emp.name}
              </td>
              <td>{emp.dept}</td>
              <td>{emp.salary}</td>
              <td>{emp.payDate}</td>
              <td>
                <Badge bg={statusColors[emp.status]}>
                  {emp.status}
                </Badge>
              </td>
              <td>{emp.employment}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default RBBadges;




// import React from 'react'
// import { Badge } from 'react-bootstrap'
// import { BrowserRouter, Routes,Route } from 'react-router-dom'

// const RBBadges = () => {
//   return (
//     <>
//     {/* <BrowserRouter>
//     <Routes>
//        */}
   
//         <Route
//          path="/"
//          element={
//             <div className="p-4">
             
         
//                 <h1>
//                   Example heading <Badge bg="secondary">New</Badge>
//                 </h1>
//                 <h2>
//                   Example heading <Badge bg="secondary">New</Badge>
//                 </h2>
//                 <h3>
//                   Example heading <Badge bg="secondary">New</Badge>
//                 </h3>
//                 <h4>
//                   Example heading <Badge bg="secondary">New</Badge>
//                 </h4>
//                 <h5>
//                   Example heading <Badge bg="secondary">New</Badge>
//                 </h5>
//                 <h6>
//                   Example heading <Badge bg="secondary">New</Badge>
//                 </h6>
//               </div>
//           }

//         />

//       {/* </Routes>
//     </BrowserRouter> */}
    
   
//     </>
//   )
// }

// export default RBBadges
