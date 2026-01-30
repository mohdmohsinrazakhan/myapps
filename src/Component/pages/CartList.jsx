 import React, { useContext } from 'react'
import { Button, Image, Table } from 'react-bootstrap';
import { CartContext } from '../context/Context';
 
 const CartList = () => {
   const {cartState, cartDispatch} = useContext(CartContext);

   return (
     <div>
        <h2>Cart Items</h2>
        <Table bordered>
        <thead>
          <th>
            Product/
          </th>
          <th>
            Action
            </th>
        </thead>
        <tbody>
          {cartState.cartItems.map((item, index) => {
            return(
              <tr key={index}>
                <td><Image src={item.thumbnail} width={150} alt={item.title} />
                {item.title}
                </td>
                <td>
                  <Button variant="danger" size="sm" onClick={()=> cartDispatch({type:"REMOVE_FROM_CART",payload:item.id}) }>Remove</Button>
                </td>
              </tr>
            )
          })
          }
        </tbody>
      </Table>
        {/* <ul>
          {cartState.cartItems.map((item) => (
            <li key={item.id}>
              <img src={item.thumbnail} alt={item.title} />
              <p>{item.title}</p>
            </li>
          ))}
        </ul> */}
     </div>
   )
 }
 
 export default CartList


 