
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Counter1 from '../Component/Counter1';
import Profile1 from '../Component/Profile1';
import RootLayout from '../layouts/RootLayout';


export  const router = createBrowserRouter([
        {
            path:'/',
            element:<RootLayout/>,
            children: [
                {path:'profile',element:<Profile1/>},
                {path:'counter',element:<Counter1/>},
            ]
        },
       
        
    ]);

function DataModeRoutes() {
    return <RouterProvider router={router}/>;

    
}  
    
    



export default DataModeRoutes

