import React, { Fragment, useContext } from 'react'
import {  Card, Col, Row,Button } from 'react-bootstrap'
import ProductData from '../data/ProductData'
import { WishlistContext } from '../context/Context'
import { toast , ToastContainer } from 'react-toastify';
import { Check } from 'react-bootstrap-icons';

const Product = () => {
  const {wishlistState,wishlistDispatch} = useContext(WishlistContext)
  const {cartState,cartDispatch} = useContext(WishlistContext)
const AddToCart = ({product}) => {
  const found = cartState.cartItem.filter((item) => item.id === product.id).length > 0 ? true : false;
    const handleAddToCart = () => {
      if(found) {
        toast.error("Item already in cart")
      }
      else{
        cartDispatch({type:"ADD_TO_CART",payload:product})
        toast.success("Item added to cart")
      }
    }
    return (
      <Button variant="outline-success" onClick={handleAddToCart}>Add To Cart</Button>
    )

  }
  const AddToWishlist = ({product}) => {

  const found = wishlistState.wishlistItem.filter((item) => item.id === product.id).length > 0 ? true : false;
    const handleAddToWishlist = () => {
      if(found) {
        toast.error("Item already in wishlist")
      }
      else{
        wishlistDispatch({type:"ADD_TO_WISHLIST",payload:product})
        toast.success("Item added to wishlist")
      }
    }

    return (
      <Button variant="outline-primary" onClick={handleAddToWishlist}>Add To Wishlist 
      {found && <Check size={20} className="text-success"/> }
      </Button>
      
    )
  }

  return (
   <Fragment>
    <h3>List of Products</h3>
    <hr/>
    <Row>
        {ProductData.map((product, index) =>{
            return(
                <Col key={index} md={4} className="p-2">
         <Card style={{ width: '18rem' }}>
      <Card.Img variant="top" src={product.thumbnail} />
      <Card.Body>
        <Card.Title>{product.title}</Card.Title>
        <Card.Text>
         {product.description}
        </Card.Text>
      </Card.Body>
      <Card.Footer className="d-flex justify-content-between">
        <Button variant="primary" onClick={()=>console.log("Add to cart clicked")}>Add To Cart</Button>
              <AddToWishlist product={product}/>
      </Card.Footer>
      
    </Card>
        </Col>
            )
        })}
        
    </Row>
     <ToastContainer />

   </Fragment>
  )
}

export default Product
