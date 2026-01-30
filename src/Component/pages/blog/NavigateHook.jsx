import React from 'react'
import { Button } from 'react-bootstrap';
import { Link, NavLink, useNavigate } from 'react-router-dom'

const NavigateHook = () => {
    const navigate = useNavigate();
      const navigateToBlogPost = () => {
                   navigate("navigatepage/1?search=react#detailsection");
         };
       return(
       <div>
       
       <Button onClick={navigateToBlogPost}>Redirect to A Blog post</Button><br />
       <Link to="/navigatepage">Go to Navigate Page</Link><hr />
       <NavLink to="/navigatepage">Go to Navigate Page using NavLink</NavLink>
        
         </div>
//   return (
//     <div>
//         <Button onClick={() => navigate(-1)}>Go Back</Button>
      
//     </div>
//   )
 );
}

export default NavigateHook
