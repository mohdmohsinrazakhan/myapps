import React, { useContext } from 'react'
import { WishlistContext } from '../context/Context'
import { Button, Image, Table } from 'react-bootstrap'

const WishList = () => {
    const {wishlistState,wishlistDispatch} = useContext(WishlistContext)

  return (
    <div>
      {/* <pre>
       {JSON.stringify (wishlistState.wishlistItem,null,2)}

      </pre> */}
      <Table bordered>
        <thead>
          <th>
            Product/Item
          </th>
          <th>
            Action
          </th>
        </thead>
        <tbody>
          {wishlistState.wishlistItem.map((item, index) => {
            return(
              <tr key={index}>
                <td><Image src={item.thumbnail} width={150} />
                {item.title}
                </td>
                <td>
                  <Button variant="danger" size="sm" onClick={()=> wishlistDispatch({type:"REMOVE_FROM_WISHLIST",payload:item.id}) }>Remove</Button>
                </td>
              </tr>
            )
          })
          }
        </tbody>
      </Table>
      
    </div>
  )
}

export default WishList
