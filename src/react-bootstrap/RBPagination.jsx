import React, { useState } from 'react'
import { Button, Pagination, ProgressBar } from 'react-bootstrap'

const RBPagination = () => {
//   const Customlink = (props) => {
// const { href, children} = props;
//   }

//   const [value, setValue] = useState(10)
//   const handleChange = (val) => setValue(val+5)

  return (
    <>
     <Pagination onClick={3}>
      <Pagination.First />
      <Pagination.Prev />
      <Pagination.Item>{1}</Pagination.Item>
      <Pagination.Ellipsis />

      <Pagination.Item>{10}</Pagination.Item>
      <Pagination.Item>{11}</Pagination.Item>
      <Pagination.Item active>{12}</Pagination.Item>
      <Pagination.Item>{13}</Pagination.Item>
      <Pagination.Item disabled>{14}</Pagination.Item>

      <Pagination.Ellipsis />
      <Pagination.Item>{20}</Pagination.Item>
      <Pagination.Next />
      <Pagination.Last />
    </Pagination>

    {/* <br />
   <h3>PROGRESS BAR</h3>
    <br />
      
      <Button onClick={handleChange}  > 5% +</Button>
       <ProgressBar variant="info" label='progressbar' now={40} striped animated />
       <br />
       <ProgressBar variant="info" label='progressbar' now={40} striped min={10} max={99} animated />
     
      
 */}

    </>
    
    
  )
}

export default RBPagination
