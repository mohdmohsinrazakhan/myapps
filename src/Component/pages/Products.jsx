// import React from "react";
// import { Card, Col, Row } from "react-bootstrap";
// import { ProductData } from "../data/ProductData";

// const Products = () => {
//   return (
//     <>
//       <h3>List of Products</h3>
//       <hr />

//       <Row>
//         {ProductData.map((product) => (
//           <Col md={4} className="mb-4" key={product.id}>
//             <Card style={{ height: "100%" }}>
//               <Card.Img
//                 variant="top"
//                 src={product.thumbnail}
//                 style={{ height: "200px", objectFit: "cover" }}
//               />

//               <Card.Body>
//                 <Card.Title>{product.title}</Card.Title>

//                 <Card.Text>
//                   {product.description.substring(0, 60)}...
//                 </Card.Text>

//                 <h6>₹ {product.price}</h6>
//                 <small className="text-muted">
//                   Category: {product.category}
//                 </small>
//               </Card.Body>
//             </Card>
//           </Col>
//         ))}
//       </Row>
//     </>
//   );
// };

// export default Products;
