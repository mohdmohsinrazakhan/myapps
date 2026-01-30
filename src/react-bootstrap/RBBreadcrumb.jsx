import React from 'react'
import { Breadcrumb, ButtonGroup } from 'react-bootstrap'
import { ArrowRight, ArrowRightCircle } from 'react-bootstrap-icons';
import { Link } from 'react-router-dom';

const RBBreadcrumb = () => {
  const Customlink = (props) => {
const { href, children} = props;

return(<>
   <Link to={href}>{children}</Link>
   <ArrowRightCircle className='info' />
   </> )
  }
  return (


   <>
  
   <Breadcrumb>
      <Breadcrumb.Item href=" /" linkAs={Customlink} label="breadcrumb"
      bsPrefix=' ' className="info" >   Home   </Breadcrumb.Item>
      <Breadcrumb.Item href="https://getbootstrap.com/docs/4.0/components/breadcrumb/">
        Library/MohsinRazaKhan
      </Breadcrumb.Item>
      <Breadcrumb.Item active>Data</Breadcrumb.Item>
    </Breadcrumb>
     //Breadcrumb mein last wala hi active hota hai 
    <br />
    Home / Pages / About 
     <Breadcrumb>
    <Breadcrumb.Item href='home'>Home</Breadcrumb.Item>
    <Breadcrumb.Item href='pages'>Pages</Breadcrumb.Item>
    <Breadcrumb.Item active>About</Breadcrumb.Item>
    </Breadcrumb>
    
    
    
    
   </>
  )
}
// This is array method
//   const Customlink = (props) => {
// const { href, children} = props;

// return <Link href={href}>{children}</Link>
//   }

export default RBBreadcrumb
